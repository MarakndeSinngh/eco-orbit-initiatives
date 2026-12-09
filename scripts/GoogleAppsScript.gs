/*
 * ECO-ORBIT INITIATIVES — PICKUP REQUEST INTAKE
 * 1) Paste this file into script.google.com as a standalone Apps Script.
 * 2) Run setup() once and authorize Sheets + Mail permissions.
 * 3) Project Settings > Script Properties:
 *      API_TOKEN = the same value as Vercel GOOGLE_APPS_SCRIPT_TOKEN
 * 4) Deploy > New deployment > Web app:
 *      Execute as: Me
 *      Who has access: Anyone
 * 5) Copy the Web app URL into Vercel as GOOGLE_APPS_SCRIPT_URL.
 */
const NOTIFY_EMAIL = "ecoorbitinitiatives@gmail.com";
const SPREADSHEET_NAME = "Eco-Orbit Pickup Requests";

function setup() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty("SPREADSHEET_ID");
  let ss;
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create(SPREADSHEET_NAME);
    id = ss.getId();
    props.setProperty("SPREADSHEET_ID", id);
  }
  let sheet = ss.getSheetByName("Pickup Requests");
  if (!sheet) sheet = ss.insertSheet("Pickup Requests");
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Submitted At", "Contact Name", "Company / Organisation", "Phone",
      "Email", "Pickup Address", "Waste Type", "Quantity", "Unit",
      "Preferred Pickup Date", "Additional Notes"
    ]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, 11).setFontWeight("bold");
  }
  Logger.log("Eco-Orbit Pickup Sheet: " + ss.getUrl());
  return ss.getUrl();
}

function doGet() {
  return json_({ ok: true, service: "Eco-Orbit pickup intake" });
}

function doPost(e) {
  try {
    const expected = PropertiesService.getScriptProperties().getProperty("API_TOKEN");
    const supplied = e && e.parameter ? e.parameter.token : "";
    if (!expected || !supplied || supplied !== expected) {
      return json_({ ok: false, error: "Unauthorized" });
    }

    const data = JSON.parse(e.postData.contents || "{}");
    const required = ["name", "company", "phone", "address", "wasteType", "quantity", "unit"];
    required.forEach(function (key) {
      if (!String(data[key] || "").trim()) throw new Error("Missing required field");
    });

    const id = PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
    if (!id) throw new Error("Run setup() before accepting requests.");
    const ss = SpreadsheetApp.openById(id);
    const sheet = ss.getSheetByName("Pickup Requests");
    sheet.appendRow([
      new Date(), data.name, data.company, data.phone, data.email || "",
      data.address, data.wasteType, data.quantity, data.unit,
      data.preferredDate || "", data.notes || ""
    ]);

    const subject = "New Eco-Orbit Pickup Request — " + data.wasteType;
    const body = [
      "A new pickup request has been submitted on the Eco-Orbit website.",
      "",
      "Contact: " + data.name,
      "Company / Organisation: " + data.company,
      "Phone: " + data.phone,
      "Email: " + (data.email || "Not provided"),
      "Pickup Address: " + data.address,
      "Waste Type: " + data.wasteType,
      "Approximate Quantity: " + data.quantity + " " + data.unit,
      "Preferred Pickup Date: " + (data.preferredDate || "Not specified"),
      "Additional Notes: " + (data.notes || "None"),
      "",
      "Open the Eco-Orbit Pickup Requests Google Sheet for the submission record."
    ].join("\n");

    let emailSent = true;
    try {
      MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
    } catch (mailError) {
      emailSent = false;
    }
    return json_({ ok: true, saved: true, emailSent: emailSent });
  } catch (error) {
    return json_({ ok: false, error: "Unable to process request." });
  }
}

function json_(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
