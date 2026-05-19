import { Email } from '../types';

export const emails: Email[] = [
  {
    id: 1,
    senderName: "PayPal Security Team",
    senderEmail: "security@paypal-alerts.com",
    subject: "Urgent: Verify Your Account Now",
    content: `Dear PayPal Customer,

We have detected unusual activity on your account. Your account has been temporarily suspended for your protection.

To reactivate your account immediately, please click the link below and verify your information:

Click here to verify your account

If you don't verify within 24 hours, your account will be permanently closed.

Thank you,
PayPal Security Team`,
    timestamp: "2 hours ago",
    isPhishing: true,
    phishingIndicators: [
      "Suspicious sender domain (paypal-alerts.com instead of paypal.com)",
      "Creates urgency with account suspension threat",
      "Requests immediate action",
      "Generic greeting instead of personal name"
    ],
    links: [
      { text: "Click here to verify your account", url: "https://paypal-verification-secure.malicious-site.com/verify" }
    ]
  },
  {
    id: 2,
    senderName: "Microsoft Office Team",
    senderEmail: "no-reply@microsoft.com",
    subject: "Your Office 365 subscription receipt",
    content: `Hello,

Thank you for renewing your Office 365 subscription. Your subscription will continue uninterrupted.

Subscription Details:
- Plan: Microsoft 365 Family
- Renewal Date: March 15, 2024
- Amount: $99.99
- Payment Method: **** 1234

You can manage your subscription anytime by signing in to your Microsoft account.

Best regards,
Microsoft Office Team`,
    timestamp: "1 day ago",
    isPhishing: false,
    phishingIndicators: [],
    links: []
  },
  {
    id: 3,
    senderName: "Amazon Customer Service",
    senderEmail: "customer-service@amazon-security.net",
    subject: "Your order has been cancelled - Refund Required",
    content: `Dear Customer,

Your recent order #AMZ-7834562 has been cancelled due to payment verification issues.

Order Details:
- iPhone 15 Pro Max - $1,199.99
- Status: Cancelled

To process your refund of $1,199.99, we need to verify your payment information. Please click below to complete the refund process:

Process My Refund Now

This link will expire in 6 hours for security reasons.

Amazon Customer Service`,
    timestamp: "3 hours ago",
    isPhishing: true,
    phishingIndicators: [
      "Suspicious domain (amazon-security.net instead of amazon.com)",
      "Creates urgency with expiring link",
      "Requests payment information for 'refund'",
      "High-value item to create concern"
    ],
    links: [
      { text: "Process My Refund Now", url: "https://amazon-refund-portal.scam-site.ru/refund?order=AMZ-7834562" }
    ]
  },
  {
    id: 4,
    senderName: "Sarah Johnson",
    senderEmail: "sarah.johnson@techcorp.com",
    subject: "Meeting tomorrow - Project review",
    content: `Hi there,

Just wanted to confirm our meeting tomorrow at 2:00 PM for the project review. I'll be sharing the latest updates on the quarterly progress.

Please bring:
- Your project status report
- Budget estimates for next quarter
- Any blockers or concerns

The meeting will be in Conference Room B. Looking forward to seeing everyone there.

Best,
Sarah Johnson
Project Manager, TechCorp`,
    timestamp: "4 hours ago",
    isPhishing: false,
    phishingIndicators: [],
    links: []
  },
  {
    id: 5,
    senderName: "IRS Tax Resolution",
    senderEmail: "irs@tax-resolution-center.org",
    subject: "FINAL NOTICE: Tax Liability Settlement Required",
    content: `NOTICE OF TAX DEFICIENCY

This is your FINAL NOTICE regarding unpaid taxes from 2022.

Amount Owed: $3,847.92
Penalty Fees: $1,205.33
Total Due: $5,053.25

IMMEDIATE ACTION REQUIRED to avoid:
- Bank account seizure
- Wage garnishment  
- Property liens
- Criminal charges

Click here to settle your tax liability online and avoid further action.

Time Sensitive: This offer expires in 72 hours.

Internal Revenue Service
Tax Resolution Department`,
    timestamp: "1 hour ago",
    isPhishing: true,
    phishingIndicators: [
      "IRS doesn't initiate contact via email",
      "Creates fear with criminal charges threat",
      "Suspicious domain (.org instead of .gov)",
      "Immediate payment demand",
      "Threatens asset seizure"
    ],
    links: [
      { text: "Click here to settle your tax liability online", url: "https://irs-tax-settlement.fake-gov.org/pay-now" }
    ]
  },
  {
    id: 6,
    senderName: "Netflix",
    senderEmail: "info@netflix.com",
    subject: "Your Netflix viewing activity - February 2024",
    content: `Hi there,

Here's a summary of your Netflix activity for February 2024:

Top Shows Watched:
1. Stranger Things (Season 4) - 8 episodes
2. The Crown (Season 6) - 4 episodes  
3. Wednesday - 3 episodes

Total Hours Watched: 42 hours
Most Active Day: Saturday

Discover more shows you might like in your recommendations or browse our new releases.

Happy watching!
The Netflix Team`,
    timestamp: "2 days ago",
    isPhishing: false,
    phishingIndicators: [],
    links: []
  },
  {
    id: 7,
    senderName: "Bank of America Security Alert",
    senderEmail: "alerts@bankofamerica-secure.info",
    subject: "Suspicious Activity Detected - Action Required",
    content: `SECURITY ALERT

We have detected suspicious activity on your Bank of America account ending in **7891.

Suspicious Transaction Details:
- Date: Today, 11:23 AM
- Amount: $2,850.00
- Merchant: Bitcoin Exchange International
- Location: Lagos, Nigeria

If this transaction was NOT authorized by you, please click below to secure your account immediately:

Secure My Account Now

For your protection, we have temporarily locked your online banking access until you verify this transaction.

Bank of America Security Team
24/7 Fraud Protection`,
    timestamp: "30 minutes ago",
    isPhishing: true,
    phishingIndicators: [
      "Suspicious domain (bankofamerica-secure.info)",
      "Creates urgency with locked account",
      "Mentions high-risk location and Bitcoin",
      "Requests immediate action",
      "Uses partial account number to seem legitimate"
    ],
    links: [
      { text: "Secure My Account Now", url: "https://secure-banking-verification.malware-site.tk/bofa-login" }
    ]
  },
  {
    id: 8,
    senderName: "GitHub",
    senderEmail: "noreply@github.com",
    subject: "Security alert: New sign-in to your account",
    content: `Hi there,

We noticed a new sign-in to your GitHub account from a new device or location.

Sign-in details:
- Device: Chrome on Windows
- Location: San Francisco, CA, US  
- IP Address: 192.168.1.100
- Time: March 10, 2024 at 3:45 PM PST

If this was you, you can safely ignore this email. If this wasn't you, please secure your account by changing your password and enabling two-factor authentication.

GitHub Security Team`,
    timestamp: "1 hour ago",
    isPhishing: false,
    phishingIndicators: [],
    links: []
  },
  {
    id: 9,
    senderName: "Apple Support Team",
    senderEmail: "support@apple-id-security.com",
    subject: "Your Apple ID has been locked",
    content: `Dear Apple Customer,

Your Apple ID has been locked due to security concerns. We detected multiple failed login attempts from an unrecognized device.

Account: user@email.com
Lock Date: March 10, 2024
Reason: Multiple failed authentication attempts

To unlock your Apple ID and regain access to all Apple services, please verify your identity:

Unlock My Apple ID

Until verified, you will not be able to:
- Access iCloud
- Download apps from App Store
- Use Apple Pay
- Make purchases

Apple Support Team`,
    timestamp: "45 minutes ago",
    isPhishing: true,
    phishingIndicators: [
      "Suspicious domain (apple-id-security.com instead of apple.com)",
      "Creates urgency with locked account",
      "Lists multiple consequences to create pressure",
      "Generic greeting instead of personalized"
    ],
    links: [
      { text: "Unlock My Apple ID", url: "https://apple-id-verification-center.phishing-site.ru/unlock" }
    ]
  },
  {
    id: 10,
    senderName: "LinkedIn Notifications",
    senderEmail: "notifications@linkedin.com",
    subject: "You have 3 new profile views",
    content: `Hi there,

Your LinkedIn profile has been getting attention! Here's your weekly summary:

This week:
- 3 people viewed your profile
- 2 new connection requests
- 1 message in your inbox

Top profile viewer: Sarah Mitchell, Marketing Director at TechStart Inc.

Keep your profile active by sharing updates and connecting with professionals in your industry.

Best,
The LinkedIn Team`,
    timestamp: "6 hours ago",
    isPhishing: false,
    phishingIndicators: [],
    links: []
  },
  {
    id: 11,
    senderName: "Facebook Security",
    senderEmail: "security@facebook-alerts.net",
    subject: "Someone tried to log in to your account",
    content: `Hi,

We detected an attempted login to your Facebook account from a device we don't recognize.

Login attempt details:
- Device: iPhone 12 Pro
- Location: Mumbai, India
- Time: 2:30 AM (your local time)
- IP: 203.45.67.89

If this wasn't you, your account may be compromised. Please secure your account immediately by clicking below:

Secure My Facebook Account

We recommend changing your password and enabling two-factor authentication.

Facebook Security Team`,
    timestamp: "2 hours ago",
    isPhishing: true,
    phishingIndicators: [
      "Suspicious domain (facebook-alerts.net instead of facebook.com)",
      "Creates fear with 'account compromised'",
      "Unusual login time (2:30 AM) to create concern",
      "Requests immediate action"
    ],
    links: [
      { text: "Secure My Facebook Account", url: "https://facebook-security-check.malicious-domain.tk/secure" }
    ]
  },
  {
    id: 12,
    senderName: "Spotify",
    senderEmail: "no-reply@spotify.com",
    subject: "Your Spotify Wrapped 2023 is ready!",
    content: `Hey music lover,

Your Spotify Wrapped 2023 is here! Discover your year in music with personalized insights about your listening habits.

Your 2023 highlights:
- Total minutes listened: 45,678
- Top artist: Taylor Swift
- Top song: "Anti-Hero" by Taylor Swift
- Top genre: Pop

See your complete Wrapped experience and share it with friends. It's been an amazing year of music discovery!

Happy listening,
Spotify Team`,
    timestamp: "1 day ago",
    isPhishing: false,
    phishingIndicators: [],
    links: []
  },
  {
    id: 13,
    senderName: "Wells Fargo Fraud Department",
    senderEmail: "fraud-alerts@wellsfargo-security.org",
    subject: "FRAUD ALERT: Unauthorized wire transfer blocked",
    content: `URGENT FRAUD ALERT

We have blocked a suspicious wire transfer from your Wells Fargo account.

Blocked Transaction:
- Amount: $8,500.00
- Destination: International Bank Wire
- Recipient: Unknown overseas account
- Status: BLOCKED for your protection

Your account has been FROZEN to prevent further unauthorized activity.

To review this transaction and restore account access, please verify your identity:

Review Blocked Transaction

You have 4 hours to respond before we permanently freeze your account and contact authorities.

Wells Fargo Fraud Department
Emergency Response Team`,
    timestamp: "20 minutes ago",
    isPhishing: true,
    phishingIndicators: [
      "Suspicious domain (.org instead of .com)",
      "Creates extreme urgency (4 hours)",
      "Threatens permanent account freeze",
      "High-value transaction to create panic",
      "Mentions contacting authorities"
    ],
    links: [
      { text: "Review Blocked Transaction", url: "https://wells-fargo-fraud-review.criminal-site.ru/verify-account" }
    ]
  },
  {
    id: 14,
    senderName: "Google Workspace Admin",
    senderEmail: "admin@google.com",
    subject: "Storage quota update for your organization",
    content: `Hello,

This is an automated notification regarding your Google Workspace storage quota.

Current Usage: 890 GB of 1 TB (89% used)
Organization: TechCorp Solutions
Admin: admin@techcorp.com

Your organization is approaching the storage limit. Consider:
- Archiving old files
- Upgrading to a higher storage plan
- Managing shared drives more efficiently

You can review storage usage in the Google Admin console. No immediate action is required at this time.

Google Workspace Team`,
    timestamp: "5 hours ago",
    isPhishing: false,
    phishingIndicators: [],
    links: []
  },
  {
    id: 15,
    senderName: "WhatsApp Support Team",
    senderEmail: "support@whatsapp-verification.com",
    subject: "Verify your WhatsApp account or lose access",
    content: `Important WhatsApp Verification Required

Your WhatsApp account verification has expired and needs immediate renewal.

Account: +1 (555) 123-4567
Status: Verification Expired
Risk: Account may be deactivated

WhatsApp is implementing new security measures. All users must re-verify their accounts to continue using the service.

Verify My WhatsApp Account Now

⚠️ WARNING: If not verified within 24 hours:
- Your account will be permanently deleted
- All chat history will be lost
- Phone number will be blacklisted

Don't lose your precious conversations and contacts. Verify now!

WhatsApp Security Team`,
    timestamp: "15 minutes ago",
    isPhishing: true,
    phishingIndicators: [
      "Suspicious domain (whatsapp-verification.com)",
      "Creates fear of losing data and contacts",
      "False urgency with 24-hour deadline",
      "WhatsApp doesn't require email verification",
      "Threatens blacklisting phone number"
    ],
    links: [
      { text: "Verify My WhatsApp Account Now", url: "https://whatsapp-account-verification.scam-hub.tk/verify-phone" }
    ]
  }
];