const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  fullName: { type: String, default: 'Abdelrahman Mamdouh Metwally Montaser' },
  role: { type: String, default: 'Backend Developer & AI Student' },
  bio: { type: String, default: 'Bridging the gap between high-performance software and physical hardware.' },
  profileImage: { type: String, default: 'assets/profile.jpg' },
  githubLink: { type: String, default: 'https://github.com' },
  linkedinLink: { type: String, default: 'https://linkedin.com' }
});

module.exports = mongoose.model('Profile', profileSchema);
