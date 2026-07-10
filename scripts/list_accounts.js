require('dotenv').config();
const mongoose = require('mongoose');
(async () => {
  try {
    const uri = process.env.MONGO_URI;
    console.log('Using MONGO_URI:', uri);
    await mongoose.connect(uri);
    const Account = mongoose.model('account', new mongoose.Schema({}, { strict: false }), 'accounts');
    const User = mongoose.model('user', new mongoose.Schema({}, { strict: false }), 'users');

    const accounts = await Account.find({}).lean();
    console.log('Accounts total:', accounts.length);
    for (const a of accounts) {
      const userId = a.user ? String(a.user) : 'null';
      const user = userId === 'null' ? null : await User.findById(userId).lean();
      console.log('Account:', a._id, 'user:', userId, user ? (user.email || user.name || user._id) : 'user-not-found');
    }

    const counts = accounts.reduce((acc, a) => { const k = a.user ? String(a.user) : 'null'; acc[k] = (acc[k]||0)+1; return acc; }, {});
    console.log('Counts by userId:', counts);
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('ERROR:', err.message);
    process.exit(1);
  }
})();
