const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');
const User = require('../models/user');
const ForgotPasswordRequest = require('../models/forgotPasswordRequest');
const emailService = require('../services/emailService');

exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email || !email.trim()) {
            return res.status(400).json({ message: 'Please provide a valid email address' });
        }

        const user = await User.findOne({ where: { email: email.trim() } });
        if (!user) {
            return res.status(404).json({ message: 'User with this email does not exist' });
        }

        const id = uuidv4();
        await ForgotPasswordRequest.create({
            id,
            user_id: user.id,
            isActive: true
        });

        const resetUrl = `http://localhost:3000/password/resetpassword/${id}`;
        console.log('Reset URL (Copy this to test):', resetUrl);

        try {
            await emailService.sendResetPasswordEmail(user.email, resetUrl);
        } catch (mailError) {
            console.log('Email service skipped/failed (Testing mode):', mailError.message);
        }

        return res.status(200).json({
            message: 'Password reset link generated successfully',
            resetUrl
        });
    } catch (error) {
        console.error('Forgot Password Error:', error.response?.body || error.message || error);
        return res.status(500).json({
            message: 'Failed to process password reset request'
        });
    }
};

exports.resetPasswordForm = async (req, res) => {
    try {
        const { id } = req.params;
        const request = await ForgotPasswordRequest.findOne({ where: { id } });

        if (!request || !request.isActive) {
            return res.status(400).send('<h1>This reset link is invalid or has already been used.</h1>');
        }

        return res.status(200).send(`
            <html>
                <body style="font-family: sans-serif; padding: 40px;">
                    <h2>Reset Your Password</h2>
                    <form action="/password/updatepassword/${id}" method="POST">
                        <label for="newpassword">New Password:</label><br><br>
                        <input type="password" id="newpassword" name="newpassword" required /><br><br>
                        <button type="submit">Update Password</button>
                    </form>
                </body>
            </html>
        `);
    } catch (error) {
        console.error('Reset Form Error:', error);
        return res.status(500).send('Server Error');
    }
};

exports.updatePassword = async (req, res) => {
    try {
        const { id } = req.params;
        const { newpassword } = req.body;

        const request = await ForgotPasswordRequest.findOne({ where: { id } });
        if (!request || !request.isActive) {
            return res.status(400).json({ message: 'Invalid or expired reset link' });
        }

        const user = await User.findOne({ where: { id: request.user_id } });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const hashedPassword = await bcrypt.hash(newpassword, 10);

        await user.update({ password: hashedPassword });
        await request.update({ isActive: false });

        return res.status(200).send('<h1>Password updated successfully! You can now log in with your new password.</h1>');
    } catch (error) {
        console.error('Update Password Error:', error);
        return res.status(500).json({ message: 'Failed to update password' });
    }
};
