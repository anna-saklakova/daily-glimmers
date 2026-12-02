export const TERMS_VERSION = "1.0_Feb2026";
export const PRIVACY_VERSION = "1.0_Feb2026";

export const termsOfServicePlainText = `Last Updated: February 2026

1. Scope and Subject Matter
These Terms of Service govern the use of the application and services provided by Anna Saklakova (hereinafter "the Provider").

2. Provision of Service
The application is provided on an "as is" and "as available" basis. The Provider reserves the right to offer the service free of charge or to introduce paid features at its sole discretion. The Provider makes no warranties regarding the continuous availability or error-free nature of the service.

3. Limitation of Liability
To the extent permitted by law, the Provider's liability shall be limited to cases of intent and gross negligence. The Provider shall not be liable for any loss of data, loss of profits, or interruptions in service. Users are solely responsible for maintaining their own backups of any content stored within the application.

4. Modification and Termination of Service
The Provider reserves the right to modify, suspend, or discontinue the service at any time. In the event of a permanent termination of the service, the Provider shall grant a notice period of at least 30 days. Notice will be provided within the application or via the registered email address. Users are responsible for exporting their data prior to the termination date.

5. User Conduct
Users agree to use the service only for lawful purposes. Any misuse, including the upload of illegal content or attempts to interfere with the application's infrastructure, is strictly prohibited.

6. Amendments to Terms
The Provider reserves the right to update these Terms at any time. Continued use of the application following such changes constitutes acceptance of the revised Terms.

7. Governing Law and Jurisdiction
These Terms are governed by the laws of the Federal Republic of Germany.`;

export const privacyPolicyPlainText = `Last Updated: February 2026 · Version: 1.0 (Feb 26)

This Privacy Policy explains how we collect, use, and protect your data. We process your data in accordance with the General Data Protection Regulation (GDPR) and German law.

1. Data Controller
The person responsible for data processing in this application is:
Name: Anna Saklakova
Email: a.a.saklakova@gmail.com

2. Data We Collect and Why (Legal Basis)
We only process data necessary for providing our service or to fulfill legal documentation requirements.

Account Data & Content: Your email address and the notes you create are stored on our servers (Art. 6(1)(b) GDPR) to enable account management and cross-device synchronization.

Usage Data & Quality of Service: To maintain and improve the quality of our service, we log user behavior data, such as interactions, clicks, and navigation paths within the app. This helps us identify performance issues and optimize the user experience (Art. 6(1)(f) GDPR).

Technical Logs (Proof of Consent): We collect and store your IP address and the timestamp at the time of registration. This is done solely to fulfill our legal obligation under Art. 7(1) GDPR to demonstrate that you have consented to our terms and this Privacy Policy.

3. Data Storage and Third-Party Services
Your data is stored and processed within the European Union (EU). We use the following sub-processors:

Supabase / Lovable: Our infrastructure providers. All account data and user-generated content are stored on servers located within the EU.

Amplitude: We use Amplitude to analyze behavioral data. We have configured the service to ensure that your data remains anonymous (including IP masking) and is used only for statistical purposes to improve the application.

4. Your Rights
Under the GDPR, you have the following rights regarding your personal data:
- Right of Access: You can request a copy of the data we hold about you.
- Right to Rectification: You can request that we correct inaccurate data.
- Right to Erasure (Right to be Forgotten): You can request the deletion of your account and all associated data.
- Right to Data Portability: You can request your data in a structured, machine-readable format.

How to exercise your rights: You can exercise any of the rights mentioned above at any time by sending a request to: a.a.saklakova@gmail.com.

5. Withdrawal of Consent and Deletion
You may withdraw your consent for data processing at any time. To do so, or to request account deletion, please contact us at: a.a.saklakova@gmail.com.

Upon receiving your request, we will delete your personal data from our active systems within 30 days, unless we are legally required to retain specific records (e.g., for legal defense purposes or regulatory compliance).`;

export const PrivacyPolicyContent = () => (
  <div className="prose prose-sm max-w-none dark:prose-invert">
    <p className="text-xs text-muted-foreground !mt-0">Last Updated: February 2026 · Version: 1.0 (Feb 26)</p>
    <p>This Privacy Policy explains how we collect, use, and protect your data. We process your data in accordance with the General Data Protection Regulation (GDPR) and German law.</p>

    <h3>1. Data Controller</h3>
    <p>The person responsible for data processing in this application is:</p>
    <p>Name: Anna Saklakova<br />Email: <a href="mailto:a.a.saklakova@gmail.com" className="text-primary hover:underline">a.a.saklakova@gmail.com</a></p>

    <h3>2. Data We Collect and Why (Legal Basis)</h3>
    <p>We only process data necessary for providing our service or to fulfill legal documentation requirements.</p>
    <p>Account Data &amp; Content: Your email address and the notes you create are stored on our servers (Art. 6(1)(b) GDPR) to enable account management and cross-device synchronization.</p>
    <p>Usage Data &amp; Quality of Service: To maintain and improve the quality of our service, we log user behavior data, such as interactions, clicks, and navigation paths within the app. This helps us identify performance issues and optimize the user experience (Art. 6(1)(f) GDPR).</p>
    <p>Technical Logs (Proof of Consent): We collect and store your IP address and the timestamp at the time of registration. This is done solely to fulfill our legal obligation under Art. 7(1) GDPR to demonstrate that you have consented to our terms and this Privacy Policy.</p>

    <h3>3. Data Storage and Third-Party Services</h3>
    <p>Your data is stored and processed within the European Union (EU). We use the following sub-processors:</p>
    <p>Supabase / Lovable: Our infrastructure providers. All account data and user-generated content are stored on servers located within the EU.</p>
    <p>Amplitude: We use Amplitude to analyze behavioral data. We have configured the service to ensure that your data remains anonymous (including IP masking) and is used only for statistical purposes to improve the application.</p>

    <h3>4. Your Rights</h3>
    <p>Under the GDPR, you have the following rights regarding your personal data:</p>
    <ul>
      <li>Right of Access: You can request a copy of the data we hold about you.</li>
      <li>Right to Rectification: You can request that we correct inaccurate data.</li>
      <li>Right to Erasure (Right to be Forgotten): You can request the deletion of your account and all associated data.</li>
      <li>Right to Data Portability: You can request your data in a structured, machine-readable format.</li>
    </ul>
    <p>How to exercise your rights: You can exercise any of the rights mentioned above at any time by sending a request to: <a href="mailto:a.a.saklakova@gmail.com" className="text-primary hover:underline">a.a.saklakova@gmail.com</a>.</p>

    <h3>5. Withdrawal of Consent and Deletion</h3>
    <p>You may withdraw your consent for data processing at any time. To do so, or to request account deletion, please contact us at: <a href="mailto:a.a.saklakova@gmail.com" className="text-primary hover:underline">a.a.saklakova@gmail.com</a>.</p>
    <p>Upon receiving your request, we will delete your personal data from our active systems within 30 days, unless we are legally required to retain specific records (e.g., for legal defense purposes or regulatory compliance).</p>
  </div>
);

export const TermsOfServiceContent = () => (
  <div className="prose prose-sm max-w-none dark:prose-invert">
    <p className="text-xs text-muted-foreground !mt-0">Last Updated: February 2026</p>

    <h3>1. Scope and Subject Matter</h3>
    <p>These Terms of Service govern the use of the application and services provided by Anna Saklakova (hereinafter "the Provider").</p>

    <h3>2. Provision of Service</h3>
    <p>The application is provided on an "as is" and "as available" basis. The Provider reserves the right to offer the service free of charge or to introduce paid features at its sole discretion. The Provider makes no warranties regarding the continuous availability or error-free nature of the service.</p>

    <h3>3. Limitation of Liability</h3>
    <p>To the extent permitted by law, the Provider's liability shall be limited to cases of intent and gross negligence. The Provider shall not be liable for any loss of data, loss of profits, or interruptions in service. Users are solely responsible for maintaining their own backups of any content stored within the application.</p>

    <h3>4. Modification and Termination of Service</h3>
    <p>The Provider reserves the right to modify, suspend, or discontinue the service at any time. In the event of a permanent termination of the service, the Provider shall grant a notice period of at least 30 days. Notice will be provided within the application or via the registered email address. Users are responsible for exporting their data prior to the termination date.</p>

    <h3>5. User Conduct</h3>
    <p>Users agree to use the service only for lawful purposes. Any misuse, including the upload of illegal content or attempts to interfere with the application's infrastructure, is strictly prohibited.</p>

    <h3>6. Amendments to Terms</h3>
    <p>The Provider reserves the right to update these Terms at any time. Continued use of the application following such changes constitutes acceptance of the revised Terms.</p>

    <h3>7. Governing Law and Jurisdiction</h3>
    <p>These Terms are governed by the laws of the Federal Republic of Germany.</p>
  </div>
);
