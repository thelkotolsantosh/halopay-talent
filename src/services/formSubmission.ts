export type SubmissionMode = 'backend' | 'static-email';

export interface SubmissionResult {
  mode: SubmissionMode;
  status: 'confirmed' | 'prepared-for-email' | 'error';
  message: string;
  formattedSummary: string;
  mailtoHref?: string;
}

const ENDPOINTS = {
  employer: import.meta.env.VITE_EMPLOYER_FORM_ENDPOINT as string | undefined,
  candidate: import.meta.env.VITE_CANDIDATE_FORM_ENDPOINT as string | undefined,
  partnership: import.meta.env.VITE_PARTNERSHIP_FORM_ENDPOINT as string | undefined,
};

export function hasConfiguredEndpoint(formType: keyof typeof ENDPOINTS): boolean {
  const url = ENDPOINTS[formType];
  return Boolean(url && url.trim().length > 0);
}

export function buildFormattedSummary(
  title: string,
  entries: Array<[string, string]>
): string {
  const lines = [
    title,
    '='.repeat(title.length),
    ...entries.map(([label, value]) => `${label}: ${value || 'Not provided'}`),
    '',
    'Submitted via: https://talent.halopay.in',
  ];
  return lines.join('\n');
}

export function buildMailtoHref(to: string, subject: string, body: string): string {
  return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Backend-ready submission dispatcher.
 * - If a backend endpoint env var is configured, posts JSON and only reports confirmed submission upon an HTTP 2xx response.
 * - In the static release (no endpoint configured), honestly prepares a structured summary for direct email dispatch or clipboard copy without claiming data was stored.
 */
export async function submitFormPayload(params: {
  formType: keyof typeof ENDPOINTS;
  recipientEmail: string;
  emailSubject: string;
  summaryTitle: string;
  fields: Array<[string, string]>;
  payload: Record<string, unknown>;
  extraEmailNote?: string;
}): Promise<SubmissionResult> {
  const formattedSummary = buildFormattedSummary(params.summaryTitle, params.fields);
  const endpoint = ENDPOINTS[params.formType]?.trim();

  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(params.payload),
      });

      if (!response.ok) {
        return {
          mode: 'backend',
          status: 'error',
          message: `Submission endpoint returned HTTP ${response.status}. Your data was not confirmed as stored. You can copy or email the formatted summary below directly to ${params.recipientEmail}.`,
          formattedSummary,
          mailtoHref: buildMailtoHref(params.recipientEmail, params.emailSubject, formattedSummary),
        };
      }

      return {
        mode: 'backend',
        status: 'confirmed',
        message: 'Confirmed: Your submission was received by the configured recruitment endpoint.',
        formattedSummary,
      };
    } catch {
      return {
        mode: 'backend',
        status: 'error',
        message: `Unable to reach the configured submission endpoint. Your data was not stored. Use the email option below to send directly to ${params.recipientEmail}.`,
        formattedSummary,
        mailtoHref: buildMailtoHref(params.recipientEmail, params.emailSubject, formattedSummary),
      };
    }
  }

  const emailBody = params.extraEmailNote
    ? `${formattedSummary}\n\nNote: ${params.extraEmailNote}`
    : formattedSummary;

  return {
    mode: 'static-email',
    status: 'prepared-for-email',
    message: `Static website notice: No backend storage is connected yet, so this form has NOT been stored on a server. Your enquiry has been validated and formatted below — click "Open in Email Client" or copy the summary and send it directly to ${params.recipientEmail}.`,
    formattedSummary: emailBody,
    mailtoHref: buildMailtoHref(params.recipientEmail, params.emailSubject, emailBody),
  };
}
