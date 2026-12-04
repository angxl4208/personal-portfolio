
const SPREADSHEET_ID = "YOUR_SPREADSHEET_ID";
const SHEET_NAME = "Sheet1";

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error("No request data received.");
    }

    const data = JSON.parse(e.postData.contents);

    // Admin login
    if (data.action === "login") {
      const properties = PropertiesService.getScriptProperties();

      const username = properties.getProperty("ADMIN_USERNAME");
      const password = properties.getProperty("ADMIN_PASSWORD");

      if (!username || !password) {
        throw new Error("Admin credentials are not configured.");
      }

      if (data.username !== username || data.password !== password) {
        return output({
          success: false,
          message: "Invalid username or password."
        });
      }

      const token = Utilities.getUuid();

      CacheService.getScriptCache().put(
        token,
        "admin",
        21600
      );

      return output({
        success: true,
        token: token
      });
    }

    // Connect to Google Sheet
    const sheet = SpreadsheetApp
      .openById(SPREADSHEET_ID)
      .getSheetByName(SHEET_NAME);

    if (!sheet) {
      throw new Error("Sheet not found. Check the sheet tab name.");
    }

    // Save contact form response
    if (data.action === "submit") {
      const name = String(data.name || "").trim();
      const email = String(data.email || "").trim();
      const subject = String(data.subject || "").trim();
      const message = String(data.message || "").trim();

      if (!name || !email || !subject || !message) {
        throw new Error("Please fill in all fields.");
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error("Invalid email address.");
      }

      sheet.appendRow([
        name,
        email,
        subject,
        message,
        new Date(),
        Utilities.getUuid()
      ]);

      return output({
        success: true,
        message: "Response saved successfully."
      });
    }

    // Retrieve responses for Admin
    if (data.action === "getResponses") {
      const token = data.token;

      const validToken = token &&
        CacheService.getScriptCache().get(token) === "admin";

      if (!validToken) {
        return output({
          success: false,
          message: "Session expired. Please log in again."
        });
      }

      const rows = sheet.getDataRange().getDisplayValues();

      const responses = rows.slice(1)
        .filter(row => row.some(cell => cell !== ""))
        .map(row => ({
          name: row[0],
          email: row[1],
          subject: row[2],
          message: row[3],
          timestamp: row[4]
        }));

      return output({
        success: true,
        responses: responses
      });
    }

    return output({
      success: false,
      message: "Unknown action."
    });

  } catch (error) {
    return output({
      success: false,
      message: error.message
    });
  }
}

function output(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
