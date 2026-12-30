const User = require('../models/user');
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

        await emailService.sendResetPasswordEmail(user.email);

        return res.status(200).json({
            message: 'Password reset email sent successfully'
        });
    } catch (error) {
        console.error('Forgot Password Error:', error.response?.body || error.message || error);
        return res.status(500).json({
            message: 'Failed to send password reset email'
        });
    }
};
