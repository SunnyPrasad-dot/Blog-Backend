let nodemailer = require('nodemailer')

let sendEmail = async (to, subject, text) => {
    let transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL,
            pass: process.env.EMAIL_PASS
        }
    })

    await transporter.sendMail({
        from: process.env.EMAIL,
        to: to,
        subject: subject,
        text: text
    })
}

module.exports = sendEmail