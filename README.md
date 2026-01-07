# ⏳ Custom Countdown Timer with Email Notification

A web-based Countdown Timer application that allows users to select a target date and time. The application visually tracks the remaining time with a progress bar and sends an automated email notification when the timer expires.

## 🚀 Features

*   **Real-time Countdown:** Displays Days, Hours, Minutes, and Seconds.
*   **Dynamic Progress Bar:** Visualizes the time elapsed from the moment the "Start" button is clicked until the deadline.
*   **Email Integration:** Uses **EmailJS** to send an automatic alert when the countdown reaches zero.
*   **Validation:** Prevents selecting past dates or starting without an input.
*   **Responsive UI:** Styled with CSS Flexbox and custom Google Fonts (*Orbitron, Roboto, BBH Bogle*).
*   **Expiration State:** The UI changes dramatically (red text, "EXPIRED" message) when the timer finishes.

## 🛠️ Technologies Used

*   **HTML5**
*   **CSS3** (Custom Animations & Layouts)
*   **JavaScript** (DOM Manipulation & Time Calculation)
*   **[EmailJS SDK](https://www.emailjs.com/)** (For client-side email sending)

## 📂 Project Structure

```text
├── index.html        # Main HTML structure & EmailJS initialization
├── style.css         # Styling, backgrounds, and fonts
├── main.js           # Logic for timer, progress bar, and email trigger
├── clock-1605224.svg # Favicon
└── Landscape_back.svg # Background Image
⚙️ Setup & Configuration

To make the email notification feature work, you need to configure EmailJS with your own credentials.

1. Clone or Download the Repository
git clone https://github.com/anshumansahu-stack/countdown-timer.git

2. Set up EmailJS

Create a free account at EmailJS.com.

Add an Email Service (e.g., Gmail).

Create an Email Template.

3. Update Credentials

In index.html:
Find the EmailJS initialization script and replace the Public Key:

<script type="text/javascript">
  (function () {
    // Replace with YOUR actual Public Key
    emailjs.init("YOUR_PUBLIC_KEY"); 
  })();
</script>

In main.js:
Find the sendEmailNotification function and update the Service and Template IDs:

emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)

🖥️ How to Use

Open index.html in your browser.

Click on the calendar icon under End Date to select a future date and time.

Click the START button.

The timer will begin counting down immediately, and the green progress bar will start filling up.

When the timer hits 00:00:00:00:

The text turns red and says EXPIRED.

An email is automatically sent to the configured admin address.

🎨 Customization

Background: Replace Landscape_back.svg with your own image and update the reference in style.css.

Email Message: Edit the templateParams object in main.js to change the message sent via email.

📜 License

This project is open source and available under the MIT License.

Author: Anshuman Sahu

