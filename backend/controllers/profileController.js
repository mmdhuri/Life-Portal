const Profile = require('../models/Profile');
const User = require('../models/User');

// Get current user's profile
exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ where: { userId: req.user.id } });
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.json(profile);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create or Update Profile
exports.upsertProfile = async (req, res) => {
  try {
    const { fullName, bio, phoneNumber, address, dateOfBirth } = req.body;
    const userId = req.user.id;

    let profile = await Profile.findOne({ where: { userId } });

    if (profile) {
      // Update
      profile = await profile.update({
        fullName,
        bio,
        phoneNumber,
        address,
        dateOfBirth
      });
      return res.json({ message: 'Profile updated', profile });
    } else {
      // Create
      profile = await Profile.create({
        userId,
        fullName,
        bio,
        phoneNumber,
        address,
        dateOfBirth
      });
      return res.status(201).json({ message: 'Profile created', profile });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete Profile
exports.deleteProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ where: { userId: req.user.id } });
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    await profile.destroy();
    res.json({ message: 'Profile deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
