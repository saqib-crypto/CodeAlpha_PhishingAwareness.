
const lessons = [
  {
    id: "intro-content",
    title: "What is Phishing?",
    content: `
      <p>Phishing is a cyberattack in which criminals pretend to be
      trusted people or organizations to trick users into sharing
      sensitive information.</p>

      <h3>What do attackers try to steal?</h3>
      <ul>
        <li>Passwords and login details</li>
        <li>Bank and payment information</li>
        <li>Personal information</li>
        <li>One-time passwords (OTPs)</li>
      </ul>

      <div class="lesson-tip">
        <strong>Remember:</strong> A phishing message may arrive through
        email, SMS, phone calls or social media.
      </div>
    `
  },
  {
    id: "email-content",
    title: "How to Recognize Phishing Emails",
    content: `
      <p>Phishing emails often look like genuine messages from banks,
      companies or delivery services.</p>

      <h3>Warning signs</h3>
      <ul>
        <li>Urgent messages such as "Your account will be blocked."</li>
        <li>Unknown or suspicious sender addresses</li>
        <li>Unexpected attachments</li>
        <li>Spelling and grammar mistakes</li>
        <li>Requests for passwords, OTPs or bank details</li>
        <li>Links that do not match the official website</li>
      </ul>

      <div class="example-box">
        <strong>Training example — suspicious email</strong>
        <p>Subject: Urgent! Your account will be suspended.</p>
        <p>Message: Click this link immediately to verify your account.</p>
        <p><strong>Red flags:</strong> Urgency and an unexpected request to
        verify account details.</p>
      </div>
    `
  },
  {
    id: "website-content",
    title: "How to Identify Fake Websites",
    content: `
      <p>Fake websites are designed to look like genuine websites and
      may attempt to steal login or payment information.</p>

      <h3>Check before entering information</h3>
      <ul>
        <li>Check the spelling of the website address carefully.</li>
        <li>Look for extra words or unusual domain names.</li>
        <li>Do not trust a website only because it shows a padlock.</li>
        <li>Avoid links received in unexpected messages.</li>
        <li>Open important services using their official app or a
        bookmarked address.</li>
      </ul>

      <div class="lesson-tip">
        <strong>Important:</strong> HTTPS encrypts the connection, but it
        does not prove that a website is genuine.
      </div>
    `
  },
  {
    id: "social-content",
    title: "Social Engineering Techniques",
    content: `
      <p>Social engineering is the use of psychological tricks to
      manipulate people into revealing information or taking actions.</p>

      <h3>Common techniques</h3>
      <ul>
        <li><strong>Fear:</strong> Threatening to block an account.</li>
        <li><strong>Urgency:</strong> Demanding immediate action.</li>
        <li><strong>Authority:</strong> Pretending to be a manager or
        bank employee.</li>
        <li><strong>Reward:</strong> Promising prizes or free gifts.</li>
        <li><strong>Curiosity:</strong> Using surprising links or files
        to make someone click.</li>
      </ul>

      <div class="lesson-tip">
        Stop and verify the request through an independent, trusted
        channel before acting.
      </div>
    `
  },
 
{
  id: "examples-content",
  title: "Real-World Phishing Case Studies",
  content: `
    <p>Studying real incidents helps us understand how attackers
    manipulate people and organizations.</p>

    <h3>Case Study 1: European Credential Phishing Campaign (2024)</h3>

    <p>Researchers at Palo Alto Networks Unit 42 investigated a
    phishing campaign targeting European companies, including
    organizations in Germany and the United Kingdom.</p>

    <ul>
      <li>Around 20,000 users were targeted.</li>
      <li>Attackers used fake online forms to collect login credentials.</li>
      <li>The campaign targeted industries including automotive,
      chemical and industrial manufacturing.</li>
    </ul>

    <p><strong>What can we learn?</strong> A familiar-looking online
    form does not guarantee that a website is genuine.</p>

    <div class="lesson-tip">
      <strong>Prevention:</strong> Verify website addresses and use
      official login pages instead of unexpected email links.
    </div>

    <p>
      <a href="https://unit42.paloaltonetworks.com/european-phishing-campaign/"
      target="_blank" rel="noopener noreferrer">
      Read the Unit 42 research report
      </a>
    </p>

    <h3>Case Study 2: Executive Impersonation and Gift Card Fraud (2021)</h3>

    <p>Microsoft researchers documented a business email compromise
    campaign in which attackers pretended to be company executives.</p>

    <ul>
      <li>Attackers sent employees requests that appeared to come
      from their bosses.</li>
      <li>Some messages asked employees to purchase gift cards.</li>
      <li>Employees were then asked to send the gift card codes.</li>
      <li>Attackers used lookalike email domains to make messages
      appear more trustworthy.</li>
    </ul>

    <p><strong>What can we learn?</strong> Even a simple email from
    someone who appears to be your manager can be fraudulent.</p>

    <div class="lesson-tip">
      <strong>Prevention:</strong> Confirm unusual payment or gift card
      requests directly with the person using another trusted channel.
    </div>

    <p>
      <a href="https://www.microsoft.com/en-us/security/blog/2021/05/06/business-email-compromise-campaign-targets-wide-range-of-orgs-with-gift-card-scam/"
      target="_blank" rel="noopener noreferrer">
      Read the Microsoft research report
      </a>
    </p>

    <h3>Key Lessons from Both Cases</h3>
    <ul>
      <li>Never trust an email only because it looks professional.</li>
      <li>Check website addresses before entering login details.</li>
      <li>Verify unusual requests through another communication channel.</li>
      <li>Report suspicious messages to the appropriate security team.</li>
    </ul>
  `
},

  {
    id: "safety-content",
    title: "How to Stay Safe from Phishing",
    content: `
      <h3>Best practices</h3>
      <ul>
        <li>Think before clicking links or opening attachments.</li>
        <li>Verify the sender using a trusted contact method.</li>
        <li>Never share passwords or OTPs.</li>
        <li>Use strong, unique passwords.</li>
        <li>Enable multi-factor authentication (MFA).</li>
        <li>Keep your operating system, browser and apps updated.</li>
        <li>Report suspicious messages to the relevant organization.</li>
      </ul>

      <h3>If you clicked a suspicious link</h3>
      <ul>
        <li>Close the suspicious page.</li>
        <li>Do not enter any information.</li>
        <li>If you shared a password, change it immediately using the
        official website or app.</li>
        <li>Contact your bank immediately if financial details were
        exposed.</li>
        <li>Report the incident to your organization's IT or security
        team.</li>
      </ul>
    `
  }
];

function renderLessons() {
  lessons.forEach((lesson) => {
    const section = document.getElementById(lesson.id);

    if (section) {
      section.innerHTML = `
        <h2>${lesson.title}</h2>
        ${lesson.content}
      `;
    }
  });
}

renderLessons();
