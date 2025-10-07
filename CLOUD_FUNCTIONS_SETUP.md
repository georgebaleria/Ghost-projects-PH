# Firebase Cloud Functions Setup Guide

This guide covers setting up Firebase Cloud Functions with SendGrid email notifications for new corruption reports.

## 🚀 Cloud Functions Features

### ✅ **Automatic Email Notifications**
- **Trigger**: Fires when a new report is created in Firestore
- **Recipients**: All users with "admin" role
- **Content**: Rich HTML email with complete report details
- **SendGrid Integration**: Professional email delivery service

### ✅ **Email Content**
- **Report Details**: All form fields and metadata
- **Urgency Badges**: Color-coded urgency levels
- **Admin Actions**: Direct link to admin dashboard
- **Responsive Design**: Mobile-friendly email template

### ✅ **Security & Performance**
- **Error Handling**: Comprehensive error logging
- **Batch Processing**: Efficient email sending
- **Admin Filtering**: Only sends to actual admin users
- **Rate Limiting**: SendGrid built-in rate limiting

## 🔧 Setup Instructions

### 1. **Install Firebase CLI**
```bash
npm install -g firebase-tools
firebase login
```

### 2. **Initialize Firebase Project**
```bash
# In your project root
firebase init functions
# Select your existing Firebase project
# Choose JavaScript as language
# Install dependencies: Yes
```

### 3. **Install Dependencies**
```bash
cd functions
npm install @sendgrid/mail
```

### 4. **Configure SendGrid**

#### **Get SendGrid API Key:**
1. Sign up at [SendGrid](https://sendgrid.com/)
2. Go to Settings → API Keys
3. Create a new API key with "Full Access"
4. Copy the API key

#### **Set up Sender Authentication:**
1. Go to Settings → Sender Authentication
2. Verify a single sender email (e.g., noreply@yourdomain.com)
3. Or set up domain authentication for better deliverability

### 5. **Configure Environment Variables**

#### **Option A: Firebase Functions Config (Recommended)**
```bash
firebase functions:config:set sendgrid.key="your_sendgrid_api_key_here"
firebase functions:config:set sendgrid.from_email="noreply@yourdomain.com"
firebase functions:config:set app.base_url="https://your-app-domain.com"
```

#### **Option B: Environment Variables (Local Development)**
Create `functions/.env`:
```env
SENDGRID_API_KEY=your_sendgrid_api_key_here
SENDGRID_FROM_EMAIL=noreply@yourdomain.com
APP_BASE_URL=https://your-app-domain.com
```

### 6. **Deploy Cloud Functions**
```bash
# Deploy all functions
firebase deploy --only functions

# Deploy specific function
firebase deploy --only functions:notifyAdminsOnNewReport
```

### 7. **Test the Function**

#### **Manual Testing:**
1. Submit a new report through the app
2. Check Firebase Functions logs:
   ```bash
   firebase functions:log
   ```
3. Verify emails are sent to admin users

#### **Local Testing:**
```bash
# Start Firebase emulator
firebase emulators:start --only functions,firestore

# Test with Firebase Functions shell
firebase functions:shell
```

## 📧 Email Template Features

### **HTML Email Design**
- **Responsive Layout**: Works on desktop and mobile
- **Brand Colors**: Ghost Projects PH red theme
- **Urgency Badges**: Color-coded urgency levels
- **Professional Layout**: Clean, organized information display

### **Email Content Includes:**
- **Report ID**: Unique identifier
- **Title**: Report title or "Untitled Report"
- **Location**: Geographic location
- **Urgency Level**: Color-coded badge
- **Politician Sponsors**: Names of involved politicians
- **Project Budget**: Budget information
- **Contact Information**: Reporter contact details
- **Reported By**: User who submitted the report
- **Submission Date**: When the report was created
- **Notes**: Additional report details
- **Admin Dashboard Link**: Direct link to review the report

### **Urgency Badge Colors:**
- **Phantom/Fictional**: Red background with red text
- **Abandoned/Dormant**: Orange background with orange text
- **Substandard/Unsafe**: Purple background with purple text

## 🔧 Technical Implementation

### **Cloud Function Trigger**
```javascript
exports.notifyAdminsOnNewReport = functions.firestore
    .document("reports/{reportId}")
    .onCreate(async (snap, context) => {
      // Function logic here
    });
```

### **Admin User Query**
```javascript
async function getAdminUsers() {
  const usersSnapshot = await admin.firestore()
      .collection("users")
      .where("role", "==", "admin")
      .get();
  
  // Process admin users
}
```

### **SendGrid Email Sending**
```javascript
const msg = {
  to: adminUser.email,
  from: {
    email: functions.config().sendgrid?.from_email,
    name: "Ghost Projects PH",
  },
  subject: emailContent.subject,
  html: emailContent.html,
  text: emailContent.text,
};

await sgMail.send(msg);
```

## 📊 Monitoring & Logging

### **Function Logs**
```bash
# View all function logs
firebase functions:log

# View specific function logs
firebase functions:log --only notifyAdminsOnNewReport

# Follow logs in real-time
firebase functions:log --follow
```

### **Error Handling**
- **Try-catch blocks**: Comprehensive error handling
- **Console logging**: Detailed error messages
- **Admin user validation**: Ensures emails are sent to valid admins
- **SendGrid error handling**: Handles API errors gracefully

### **Performance Monitoring**
- **Execution time**: Monitor function performance
- **Memory usage**: Track resource consumption
- **Error rates**: Monitor success/failure rates
- **Email delivery**: Track email delivery success

## 🔒 Security Considerations

### **API Key Security**
- **Environment variables**: Store keys securely
- **Firebase config**: Use Firebase Functions config for production
- **Access control**: Limit API key permissions

### **Email Security**
- **Sender verification**: Verify sender email addresses
- **Content validation**: Sanitize user input in emails
- **Rate limiting**: SendGrid built-in rate limiting
- **Spam prevention**: Follow email best practices

### **Firestore Security**
- **Admin role verification**: Only send to verified admin users
- **Data validation**: Validate report data before processing
- **Access control**: Secure Firestore rules

## 🐛 Troubleshooting

### **Common Issues**

1. **Function not triggering**
   - Check Firestore rules
   - Verify function deployment
   - Check function logs for errors

2. **Emails not sending**
   - Verify SendGrid API key
   - Check sender email verification
   - Review SendGrid account status

3. **Admin users not found**
   - Verify admin users exist in Firestore
   - Check user role field
   - Ensure users have email addresses

4. **Function timeout**
   - Check function timeout settings
   - Optimize email sending logic
   - Monitor function performance

### **Debug Steps**
```bash
# Check function status
firebase functions:list

# View detailed logs
firebase functions:log --only notifyAdminsOnNewReport

# Test locally
firebase emulators:start --only functions,firestore
```

## 📚 Advanced Configuration

### **Custom Email Templates**
- **HTML templates**: Customize email appearance
- **Dynamic content**: Personalize emails per admin
- **Branding**: Add company logos and colors
- **Localization**: Multi-language support

### **Email Scheduling**
- **Batch processing**: Send emails in batches
- **Rate limiting**: Control email sending rate
- **Retry logic**: Retry failed email sends
- **Delivery tracking**: Monitor email delivery

### **Analytics Integration**
- **Email open tracking**: Track email opens
- **Click tracking**: Monitor link clicks
- **Delivery reports**: Email delivery statistics
- **Admin engagement**: Track admin response rates

## 🔗 Integration Points

### **Firestore Integration**
- **Real-time triggers**: Automatic function execution
- **Data validation**: Ensure report data integrity
- **Admin queries**: Efficient admin user retrieval

### **SendGrid Integration**
- **API integration**: Direct SendGrid API calls
- **Template management**: Email template handling
- **Delivery tracking**: Email delivery monitoring

### **App Integration**
- **Seamless workflow**: Automatic email notifications
- **Admin dashboard**: Direct links to report management
- **User experience**: Transparent notification system

---

**Note**: The Cloud Functions provide automatic email notifications to all admin users whenever a new corruption report is submitted, ensuring timely response to corruption incidents!
