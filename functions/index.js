const functions = require("firebase-functions");
const admin = require("firebase-admin");
const sgMail = require("@sendgrid/mail");

// Initialize Firebase Admin
admin.initializeApp();

// Initialize SendGrid
sgMail.setApiKey(functions.config().sendgrid?.key || process.env.SENDGRID_API_KEY);

/**
 * Cloud Function that triggers when a new report is created
 * Sends email notification to all admin users
 */
exports.notifyAdminsOnNewReport = functions.firestore
    .document("reports/{reportId}")
    .onCreate(async (snap, context) => {
      try {
        const reportData = snap.data();
        const reportId = context.params.reportId;

        console.log(`New report created: ${reportId}`);

        // Get all admin users
        const adminUsers = await getAdminUsers();
        
        if (adminUsers.length === 0) {
          console.log("No admin users found");
          return null;
        }

        // Prepare email content
        const emailContent = prepareEmailContent(reportData, reportId);

        // Send emails to all admins
        const emailPromises = adminUsers.map((adminUser) => {
          return sendEmailToAdmin(adminUser, emailContent);
        });

        await Promise.all(emailPromises);

        console.log(`Email notifications sent to ${adminUsers.length} admin(s)`);
        return null;
      } catch (error) {
        console.error("Error sending admin notifications:", error);
        throw error;
      }
    });

/**
 * Get all users with admin role
 */
async function getAdminUsers() {
  try {
    const usersSnapshot = await admin.firestore()
        .collection("users")
        .where("role", "==", "admin")
        .get();

    const adminUsers = [];
    usersSnapshot.forEach((doc) => {
      const userData = doc.data();
      if (userData.email) {
        adminUsers.push({
          id: doc.id,
          email: userData.email,
          name: userData.name || "Admin",
        });
      }
    });

    return adminUsers;
  } catch (error) {
    console.error("Error fetching admin users:", error);
    return [];
  }
}

/**
 * Prepare email content for admin notification
 */
function prepareEmailContent(reportData, reportId) {
  const {
    title,
    location,
    urgency,
    politicianSponsors,
    projectBudget,
    contact,
    notes,
    createdAt,
    reportedBy,
  } = reportData;

  // Format urgency for display
  const urgencyLabels = {
    phantom: "Phantom/Fictional",
    abandoned: "Abandoned/Dormant",
    substandard: "Substandard/Unsafe",
  };

  const urgencyLabel = urgencyLabels[urgency] || urgency;

  // Format date
  const reportDate = createdAt ? 
    new Date(createdAt.seconds * 1000).toLocaleString() : 
    "Unknown";

  return {
    subject: `🚨 New Corruption Report: ${title || "Untitled Report"}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Corruption Report</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background: #dc2626;
              color: white;
              padding: 20px;
              text-align: center;
              border-radius: 8px 8px 0 0;
            }
            .content {
              background: #f9fafb;
              padding: 20px;
              border: 1px solid #e5e7eb;
            }
            .field {
              margin-bottom: 15px;
            }
            .field-label {
              font-weight: bold;
              color: #374151;
              margin-bottom: 5px;
            }
            .field-value {
              color: #6b7280;
            }
            .urgency-badge {
              display: inline-block;
              padding: 4px 8px;
              border-radius: 4px;
              font-size: 12px;
              font-weight: bold;
              text-transform: uppercase;
            }
            .urgency-phantom {
              background: #fef2f2;
              color: #dc2626;
            }
            .urgency-abandoned {
              background: #fff7ed;
              color: #ea580c;
            }
            .urgency-substandard {
              background: #faf5ff;
              color: #9333ea;
            }
            .footer {
              background: #f3f4f6;
              padding: 15px;
              text-align: center;
              border-radius: 0 0 8px 8px;
              font-size: 14px;
              color: #6b7280;
            }
            .button {
              display: inline-block;
              background: #dc2626;
              color: white;
              padding: 12px 24px;
              text-decoration: none;
              border-radius: 6px;
              margin-top: 20px;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>🚨 New Corruption Report</h1>
            <p>A new corruption report has been submitted and requires your attention.</p>
          </div>
          
          <div class="content">
            <div class="field">
              <div class="field-label">Report ID:</div>
              <div class="field-value">${reportId}</div>
            </div>
            
            <div class="field">
              <div class="field-label">Title:</div>
              <div class="field-value">${title || "No title provided"}</div>
            </div>
            
            <div class="field">
              <div class="field-label">Location:</div>
              <div class="field-value">${location || "No location provided"}</div>
            </div>
            
            <div class="field">
              <div class="field-label">Urgency Level:</div>
              <div class="field-value">
                <span class="urgency-badge urgency-${urgency}">${urgencyLabel}</span>
              </div>
            </div>
            
            <div class="field">
              <div class="field-label">Politician Sponsors:</div>
              <div class="field-value">${politicianSponsors || "Not specified"}</div>
            </div>
            
            <div class="field">
              <div class="field-label">Project Budget:</div>
              <div class="field-value">${projectBudget || "Not specified"}</div>
            </div>
            
            <div class="field">
              <div class="field-label">Contact Information:</div>
              <div class="field-value">${contact || "Not provided"}</div>
            </div>
            
            <div class="field">
              <div class="field-label">Reported By:</div>
              <div class="field-value">${reportedBy || "Anonymous"}</div>
            </div>
            
            <div class="field">
              <div class="field-label">Submitted At:</div>
              <div class="field-value">${reportDate}</div>
            </div>
            
            ${notes ? `
            <div class="field">
              <div class="field-label">Notes:</div>
              <div class="field-value">${notes}</div>
            </div>
            ` : ""}
            
            <div style="text-align: center; margin-top: 30px;">
              <a href="${getAdminDashboardUrl()}" class="button">
                View Report in Admin Dashboard
              </a>
            </div>
          </div>
          
          <div class="footer">
            <p>This is an automated notification from Ghost Projects PH.</p>
            <p>Please log in to the admin dashboard to review and take action on this report.</p>
          </div>
        </body>
      </html>
    `,
    text: `
New Corruption Report Submitted

Report ID: ${reportId}
Title: ${title || "No title provided"}
Location: ${location || "No location provided"}
Urgency: ${urgencyLabel}
Politician Sponsors: ${politicianSponsors || "Not specified"}
Project Budget: ${projectBudget || "Not specified"}
Contact: ${contact || "Not provided"}
Reported By: ${reportedBy || "Anonymous"}
Submitted At: ${reportDate}
${notes ? `Notes: ${notes}` : ""}

Please log in to the admin dashboard to review and take action on this report.
${getAdminDashboardUrl()}
    `,
  };
}

/**
 * Send email to a specific admin user
 */
async function sendEmailToAdmin(adminUser, emailContent) {
  try {
    const msg = {
      to: adminUser.email,
      from: {
        email: functions.config().sendgrid?.from_email || process.env.SENDGRID_FROM_EMAIL,
        name: "Ghost Projects PH",
      },
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text,
    };

    await sgMail.send(msg);
    console.log(`Email sent to admin: ${adminUser.email}`);
  } catch (error) {
    console.error(`Error sending email to ${adminUser.email}:`, error);
    throw error;
  }
}

/**
 * Get admin dashboard URL
 */
function getAdminDashboardUrl() {
  const baseUrl = functions.config().app?.base_url || process.env.APP_BASE_URL || "https://your-app-domain.com";
  return `${baseUrl}/admin`;
}
