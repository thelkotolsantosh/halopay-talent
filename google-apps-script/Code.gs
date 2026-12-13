/**
 * HaloPay Talent Resource — Candidate Registration Handler
 * Target Spreadsheet: https://docs.google.com/spreadsheets/d/19WtRfMobp5ojbN5rmwGLAB0rwoJ6OyMe5zbzkjT3Slk/edit
 *
 * Actions on each submission from https://talent.halopay.in:
 * 1. Saves the uploaded Resume/CV PDF/DOCX to Google Drive inside "HaloPay Talent Resource - Candidate Resumes".
 * 2. Appends a structured row (including the Google Drive PDF link) to this Google Sheet.
 * 3. Sends an email to talent@halopay.in with all candidate details AND the uploaded PDF/DOCX attached.
 */

var SPREADSHEET_ID = '19WtRfMobp5ojbN5rmwGLAB0rwoJ6OyMe5zbzkjT3Slk';
var DRIVE_FOLDER_ID = '1ka1lyxsEbiGz7D7U8q3wzXS4Fgi7K1uI';
var DRIVE_FOLDER_NAME = 'Candiates Resumes';
var NOTIFICATION_EMAIL = 'talent@halopay.in';

var HEADERS = [
  'Timestamp (IST)',
  'Full Name',
  'Email Address',
  'Mobile Number',
  'Current Location',
  'Preferred Destination Country',
  'Preferred Job Category',
  'Educational Qualification',
  'Work Experience',
  'Current Occupation',
  'Passport Availability',
  'English Communication Level',
  'German Level',
  'Other Languages',
  'Resume File Name',
  'Resume Drive Link',
  'Additional Information',
  'Privacy Consent Confirmed'
];

function getTargetFolder_() {
  if (DRIVE_FOLDER_ID) {
    try {
      return DriveApp.getFolderById(DRIVE_FOLDER_ID);
    } catch (e) {
      // Fallback to creating/finding by name if folder ID is inaccessible
    }
  }
  var folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(DRIVE_FOLDER_NAME);
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonResponse_({
    ok: true,
    service: 'HaloPay Talent Resource Candidate Registration API',
    status: 'ready'
  });
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: 'Missing request payload.' });
    }

    var data = JSON.parse(e.postData.contents);
    var timestamp = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');

    // 1. Save Resume/CV attachment to Google Drive (if provided)
    var driveUrl = '';
    var savedFileName = data.resumeFileName || '';
    var emailAttachments = [];

    if (data.resumeBase64 && data.resumeFileName) {
      var bytes = Utilities.base64Decode(data.resumeBase64);
      var lowerName = String(data.resumeFileName).toLowerCase();
      var mimeType = data.resumeMimeType || (lowerName.endsWith('.pdf') ? 'application/pdf' : 'application/octet-stream');
      var safeName = (data.fullName || 'Candidate').replace(/[^a-zA-Z0-9_-]/g, '_');
      var filePrefix = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyyMMdd_HHmmss');
      var finalFileName = filePrefix + '_' + safeName + '_' + data.resumeFileName;

      var blob = Utilities.newBlob(bytes, mimeType, finalFileName);
      var folder = getTargetFolder_();
      var file = folder.createFile(blob);
      driveUrl = file.getUrl();
      savedFileName = finalFileName;
      emailAttachments.push(blob);
    }

    // 2. Append row to Google Sheet
    var ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SPREADSHEET_ID);
    var sheet = ss.getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    var row = [
      timestamp,
      data.fullName || '',
      data.email || '',
      data.mobile || '',
      data.currentLocation || '',
      data.preferredCountry || '',
      data.preferredJobCategory || '',
      data.qualification || '',
      data.workExperience || '',
      data.currentOccupation || '',
      data.passportAvailability || '',
      data.englishLevel || '',
      data.germanLevel || 'None',
      data.otherLanguages || '',
      savedFileName || 'Not attached',
      driveUrl || 'Not attached',
      data.additionalInfo || '',
      data.privacyConsent ? 'Yes' : 'No'
    ];

    sheet.appendRow(row);

    // 3. Send notification email to talent@halopay.in
    var subject = 'New Candidate Registration — ' + (data.fullName || 'Applicant') + ' (' + (data.preferredCountry || 'Europe') + ')';
    var bodyLines = [
      'New Candidate Profile Registration received from https://talent.halopay.in',
      '========================================================================',
      'Timestamp (IST): ' + timestamp,
      'Full Name: ' + (data.fullName || ''),
      'Email Address: ' + (data.email || ''),
      'Mobile Number: ' + (data.mobile || ''),
      'Current Location: ' + (data.currentLocation || ''),
      'Preferred Destination Country: ' + (data.preferredCountry || ''),
      'Preferred Job Category: ' + (data.preferredJobCategory || ''),
      'Educational Qualification: ' + (data.qualification || ''),
      'Work Experience: ' + (data.workExperience || ''),
      'Current Occupation: ' + (data.currentOccupation || ''),
      'Passport Availability: ' + (data.passportAvailability || ''),
      'English Level: ' + (data.englishLevel || ''),
      'German Level: ' + (data.germanLevel || 'None'),
      'Other Languages: ' + (data.otherLanguages || 'None'),
      'Additional Information: ' + (data.additionalInfo || 'None'),
      'Privacy Consent Confirmed: ' + (data.privacyConsent ? 'Yes' : 'No'),
      '',
      'Resume / CV in Google Drive: ' + (driveUrl || 'No file attached'),
      'Google Sheet Row: #' + sheet.getLastRow()
    ];

    MailApp.sendEmail({
      to: NOTIFICATION_EMAIL,
      replyTo: data.email || NOTIFICATION_EMAIL,
      subject: subject,
      body: bodyLines.join('\n'),
      attachments: emailAttachments
    });

    return jsonResponse_({
      ok: true,
      message: 'Candidate profile recorded in Google Sheets, resume saved to Google Drive, and notification emailed to ' + NOTIFICATION_EMAIL + '.',
      rowNumber: sheet.getLastRow(),
      hasResume: Boolean(driveUrl)
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: String(err && err.message ? err.message : err)
    });
  }
}
