require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  console.log('MongoDB ulandi');
  
  // Dublikat raqamlarni topish va o'chirish
  const doctors = await User.find({ role: 'doctor' }).lean();
  
  // Raqamlarni normallashtirish va dublikatlarni topish
  const phoneMap = {};
  for (const doc of doctors) {
    const cleanPhone = doc.phone.replace(/\+/g, '');
    if (!phoneMap[cleanPhone]) {
      phoneMap[cleanPhone] = [];
    }
    phoneMap[cleanPhone].push(doc);
  }
  
  // Dublikatlarni o'chirish (eng yangisini qoldirish)
  for (const phone in phoneMap) {
    if (phoneMap[phone].length > 1) {
      // Eng yangi yaratilganini qoldirish
      const sorted = phoneMap[phone].sort((a, b) => 
        new Date(b.created_at) - new Date(a.created_at)
      );
      
      // Birinchisidan boshqa hammasini o'chirish
      for (let i = 1; i < sorted.length; i++) {
        await User.findByIdAndDelete(sorted[i]._id);
        console.log(`O'chirildi: ${sorted[i].name} (${sorted[i].phone})`);
      }
    }
  }
  
  // Qolgan foydalanuvchilarning + belgisini olib tashlash
  const users = await User.find({});
  for (const user of users) {
    const cleanPhone = user.phone.replace(/\+/g, '');
    if (cleanPhone !== user.phone) {
      await User.updateOne({ _id: user._id }, { phone: cleanPhone });
      console.log(`Yangilandi: ${user.name} - ${cleanPhone}`);
    }
  }
  
  console.log('\nBarcha shifokorlar:');
  const finalDoctors = await User.find({ role: 'doctor' }).select('phone name is_approved').lean();
  finalDoctors.forEach(d => {
    console.log(`  ${d.name}: ${d.phone} (tasdiqlangan: ${d.is_approved})`);
  });
  
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
