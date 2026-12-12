export type SubmissionMode = 'backend' | 'static-email';

export interface SubmissionResult {
  mode: SubmissionMode;
  status: 'confirmed' | 'prepared-for-email' | 'error';
  message: string;
  formattedSummary: string;
  mailtoHref?: string;
}

/**
 * Paste your deployed Google Apps Script Web App URL here (or set VITE_CANDIDATE_FORM_ENDPOINT in .env)
 * once deployed from google-apps-script/Code.gs to automatically save candidate profiles to Google Sheets,
 * store CV attachments in Google Drive, and email talent@halopay.in.
 */
const DEFAULT_CANDIDATE_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxddmHhYOMr9EkawsKaEJSlaZAohb_AHMcGIun03szDJqsMDvPOxM6bfdJX0fCVZjfDBA/exec';

const ENDPOINTS = {
  employer: (import.meta.env.VITE_EMPLOYER_FORM_ENDPOINT as string | undefined) || '',
  candidate:
    (import.meta.env.VITE_CANDIDATE_FORM_ENDPOINT as string | undefined) ||
    DEFAULT_CANDIDATE_APPS_SCRIPT_URL,
  partnership: (import.meta.env.VITE_PARTNERSHIP_FORM_ENDPOINT as string | undefined) || '',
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
 * Converts a File object to a Base64 string (without the data URL prefix)
 * for direct upload to Google Apps Script -> Google Drive.
 */
export function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIndex = result.indexOf(',');
      resolve(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
    };
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Backend-ready submission dispatcher.
 * - If an endpoint (e.g., Google Apps Script Web App URL) is configured, posts JSON using
 *   text/plain (CORS-safe for Apps Script) and confirms ONLY on verified HTTP 2xx + ok !== false.
 * - If no endpoint is configured yet, prepares the formatted summary + mailto link transparently
 *   without claiming server storage.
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
  const emailBody = params.extraEmailNote
    ? `${formattedSummary}\n\nNote: ${params.extraEmailNote}`
    : formattedSummary;
  const mailtoHref = buildMailtoHref(params.recipientEmail, params.emailSubject, emailBody);
  const endpoint = ENDPOINTS[params.formType]?.trim();

  if (endpoint) {
    try {
      const isAppsScript = endpoint.includes('script.google.com');
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          // text/plain avoids CORS preflight failures on Google Apps Script Web Apps
          'Content-Type': isAppsScript ? 'text/plain;charset=utf-8' : 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(params.payload),
      });

      if (!response.ok) {
        return {
          mode: 'backend',
          status: 'error',
          message: `Submission endpoint returned HTTP ${response.status}. Your data was not confirmed as stored. You can send the formatted summary below directly to ${params.recipientEmail}.`,
          formattedSummary: emailBody,
          mailtoHref,
        };
      }

      let serverMsg = 'Confirmed: Your registration was received and saved successfully.';
      try {
        const json = (await response.json()) as { ok?: boolean; message?: string; error?: string };
        if (json.ok === false) {
          return {
            mode: 'backend',
            status: 'error',
            message: `Submission could not be saved (${json.error || 'unknown error'}). Use the email option below to send directly to ${params.recipientEmail}.`,
            formattedSummary: emailBody,
            mailtoHref,
          };
        }
        if (json.message) {
          serverMsg = json.message;
        }
      } catch {
        // Non-JSON 2xx response
      }

      return {
        mode: 'backend',
        status: 'confirmed',
        message: serverMsg,
        formattedSummary: emailBody,
      };
    } catch {
      return {
        mode: 'backend',
        status: 'error',
        message: `Unable to reach the configured submission endpoint. Your data was not stored. Use the email option below to send directly to ${params.recipientEmail}.`,
        formattedSummary: emailBody,
        mailtoHref,
      };
    }
  }

  return {
    mode: 'static-email',
    status: 'prepared-for-email',
    message: `Your email client has been prompted with your pre-filled profile addressed to ${params.recipientEmail}. (Because no Google Sheets / server endpoint is linked yet, this static page does not store data on a server — if your email app didn't open automatically, click "Open in Email Client" or copy the summary below.)`,
    formattedSummary: emailBody,
    mailtoHref,
  };
}
