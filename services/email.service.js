const nodemailer = require("nodemailer");

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  service:'gmail',
  auth: {
   type:'OAuth2',
    user: process.env.Email,
    clientId:process.env.client_id,
    clientSecret:process.env.client_secret  ,
    refreshToken:process.env.refresh_token

  },
});



const verifyTransporter = async () => {
  try {
    await transporter.verify();
    console.log("✅ Server is ready to send emails");
  } catch (err) {
    console.error("❌ Verification failed:", err);
  }
};

verifyTransporter();

const sendEmail = async (to, subject, text, html) => {
   


  try {
    const info = await transporter.sendMail({
      from: `"Backend TRANSACTION" <${process.env.Email}>`,
      to,
      subject,
      text,
      html,
    });

    return info;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

async function sendRegistrationEmail(userEmail,name){
   
   const subject = 'Welcome to Harsh Transaction APP!';
    const text = `Hello ${name},\n\n Thank You for your registation at Backend Transaction \n\n The Transaction Manager Team`;
   const html= `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
</head>
<body style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">

  <div style="max-width: 600px; margin: auto; background: #ffffff; padding: 30px; border-radius: 8px;">

    <h2 style="color: #333;">Welcome to Backend Transaction 🎉</h2>

    <p>Hello <strong>${name}</strong>,</p>

    <p>
      Thank you for registering with <strong>Backend Transaction</strong>.
      We're excited to have you as part of our community.
    </p>

    <p>
      Your account has been created successfully, and you can now start using our platform.
    </p>

    <hr style="margin: 25px 0;" />

    <p style="margin-bottom: 0;">
      Best Regards,
    </p>

    <h3 style="margin-top: 5px; color: #0d6efd;">
      The Transaction Manager Team
    </h3>

  </div>

</body>
</html>
`;
  await sendEmail(userEmail,subject,text,html)
}


module.exports= {sendRegistrationEmail};