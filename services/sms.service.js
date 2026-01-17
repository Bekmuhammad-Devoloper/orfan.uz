const axios = require('axios');

let cachedToken = null;
let tokenExpiry = null;

// Eskiz API dan token olish
async function getEskizToken() {
  // Keshda token bo'lsa va muddati o'tmagan bo'lsa
  if (cachedToken && tokenExpiry && Date.now() < tokenExpiry) {
    return cachedToken;
  }

  try {
    const response = await axios.post(
      `${process.env.SMS_API_URL}/auth/login`,
      {
        email: process.env.SMS_EMAIL,
        password: process.env.SMS_PASSWORD
      },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 10000
      }
    );

    if (response.data && response.data.data && response.data.data.token) {
      cachedToken = response.data.data.token;
      // Token 29 kunga amal qiladi, biz 28 kun qilamiz
      tokenExpiry = Date.now() + 28 * 24 * 60 * 60 * 1000;
      console.log('Eskiz token olindi');
      return cachedToken;
    }

    throw new Error('Token olinmadi');
  } catch (error) {
    console.error('Eskiz login xatosi:', error.response?.data || error.message);
    throw error;
  }
}

async function sendSms(phone, message) {
  try {
    // Real SMS yuborish o'chirilgan bo'lsa
    if (process.env.SEND_REAL_SMS !== 'true') {
      console.log('DEV MODE: SMS yuborilmadi, xabar:', message);
      return { success: true, data: { dev_mode: true, message } };
    }

    // Telefon raqamni formatlash (998 bilan boshlanishi kerak)
    let formattedPhone = phone.replace(/\D/g, '');
    if (!formattedPhone.startsWith('998')) {
      if (formattedPhone.startsWith('8')) {
        formattedPhone = '998' + formattedPhone.slice(1);
      } else if (formattedPhone.length === 9) {
        formattedPhone = '998' + formattedPhone;
      }
    }

    console.log('SMS yuborilmoqda:', formattedPhone);

    // Token olish
    const token = await getEskizToken();

    // Message to'g'ridan-to'g'ri yuboriladi (auth.js dan keladi)
    console.log('SMS matni:', message);

    const response = await axios.post(
      `${process.env.SMS_API_URL}/message/sms/send`,
      {
        mobile_phone: formattedPhone,
        message: message,
        from: '4546'
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        timeout: 10000
      }
    );

    console.log('SMS javob:', response.data);
    
    // Eskiz API muvaffaqiyatli javob
    if (response.data && (response.data.status === 'success' || response.data.id)) {
      return { success: true, data: response.data };
    }
    
    return { success: false, error: response.data };
  } catch (error) {
    console.error('SMS xatosi:', {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });
    
    // Token eskirgan bo'lsa, yangilash
    if (error.response?.status === 401) {
      cachedToken = null;
      tokenExpiry = null;
    }
    
    return { success: false, error: error.response?.data || error.message };
  }
}

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

module.exports = { sendSms, generateOtp };
