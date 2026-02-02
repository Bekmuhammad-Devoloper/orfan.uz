module.exports = {
  // Birinchi harfni olish
  substring: function(str, start, end) {
    if (!str) return '';
    return String(str).substring(start, end);
  },

  // Tenglikni tekshirish (block helper va subexpression)
  eq: function(a, b, options) {
    // Subexpression sifatida ishlatilganda ({{#if (eq a b)}})
    // options.fn mavjud bo'lmaydi
    if (!options || typeof options.fn !== 'function') {
      return String(a) === String(b);
    }
    // Block helper sifatida ishlatilganda ({{#eq a b}})
    return String(a) === String(b) ? options.fn(this) : options.inverse(this);
  },

  // Katta tekshirish
  gt: function(a, b, options) {
    if (arguments.length === 3 && options && options.fn) {
      return a > b ? options.fn(this) : options.inverse(this);
    }
    return a > b;
  },

  // Kichik tekshirish
  lt: function(a, b, options) {
    if (arguments.length === 3 && options && options.fn) {
      return a < b ? options.fn(this) : options.inverse(this);
    }
    return a < b;
  },

  // Compare helper (taqqoslash uchun)
  compare: function(a, operator, b, options) {
    let result;
    a = parseFloat(a) || 0;
    b = parseFloat(b) || 0;
    
    switch (operator) {
      case '==': result = a == b; break;
      case '===': result = a === b; break;
      case '!=': result = a != b; break;
      case '!==': result = a !== b; break;
      case '<': result = a < b; break;
      case '>': result = a > b; break;
      case '<=': result = a <= b; break;
      case '>=': result = a >= b; break;
      default: result = false;
    }
    
    if (options && options.fn) {
      return result ? options.fn(this) : options.inverse(this);
    }
    return result;
  },
  
  // Sanani formatlash
  formatDate: function(date, format) {
    if (!date) return '';
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    
    if (format === 'input') {
      return `${year}-${month}-${day}`;
    }
    return `${day}.${month}.${year}`;
  },
  
  // Viloyat nomini olish
  getRegionName: function(region) {
    const regions = {
      'andijon': 'Andijon viloyati',
      'buxoro': 'Buxoro viloyati',
      'fargona': 'Farg\'ona viloyati',
      'jizzax': 'Jizzax viloyati',
      'xorazm': 'Xorazm viloyati',
      'namangan': 'Namangan viloyati',
      'navoiy': 'Navoiy viloyati',
      'qashqadaryo': 'Qashqadaryo viloyati',
      'samarqand': 'Samarqand viloyati',
      'sirdaryo': 'Sirdaryo viloyati',
      'surxondaryo': 'Surxondaryo viloyati',
      'toshkent_vil': 'Toshkent viloyati',
      'toshkent_sh': 'Toshkent shahri'
    };
    return regions[region] || region;
  },
  
  // Jinsni olish
  getSex: function(sex) {
    return sex === 'male' ? 'Erkak' : 'Ayol';
  },
  
  // Select uchun selected
  selected: function(a, b) {
    // ObjectId va stringlarni solishtirish uchun
    return String(a) === String(b) ? 'selected' : '';
  },

  // Checkbox uchun checked
  checked: function(a, b) {
    if (Array.isArray(a)) {
      return a.some(item => String(item._id || item) === String(b)) ? 'selected' : '';
    }
    return String(a) === String(b) ? 'checked' : '';
  },
  
  // JSON stringify
  json: function(context) {
    return JSON.stringify(context);
  },
  
  // Massiv uzunligi
  length: function(arr) {
    if (!arr) return 0;
    if (Array.isArray(arr)) return arr.length;
    return 0;
  },
  
  // Ternary operator
  ternary: function(condition, yes, no) {
    return condition ? yes : no;
  },
  
  // Math operatsiyalar
  math: function(a, operator, b) {
    a = parseFloat(a) || 0;
    b = parseFloat(b) || 0;
    switch (operator) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b !== 0 ? a / b : 0;
      default: return a;
    }
  },

  // Range yaratish (pagination uchun)
  range: function(start, end) {
    const result = [];
    const maxPages = 5;
    let startPage = Math.max(1, start);
    let endPage = Math.min(end, startPage + maxPages - 1);
    
    if (endPage - startPage < maxPages - 1) {
      startPage = Math.max(1, endPage - maxPages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      result.push(i);
    }
    return result;
  },

  // Includes tekshirish
  includes: function(arr, value) {
    if (!arr) return false;
    if (!Array.isArray(arr)) return false;
    return arr.some(item => String(item._id || item) === String(value));
  },

  // Add helper - raqam qo'shish
  add: function(a, b) {
    return (parseInt(a) || 0) + (parseInt(b) || 0);
  },

  // Index + 1
  inc: function(value) {
    return parseInt(value) + 1;
  },

  // Analiz turi uchun rang
  analysisColor: function(type) {
    const colors = {
      'blood': 'danger',
      'urine': 'warning',
      'stool': 'info',
      'ekg': 'success',
      'uzi': 'primary',
      'xray': 'dark',
      'spirometry': 'secondary',
      'other': 'light'
    };
    return colors[type] || 'secondary';
  },

  // Analiz turi uchun nom
  analysisName: function(type) {
    const names = {
      'blood': 'Qon',
      'urine': 'Siydik',
      'stool': 'Najas',
      'ekg': 'EKG',
      'uzi': 'UZI',
      'xray': 'Rentgen',
      'spirometry': 'Spirometriya',
      'other': 'Boshqa'
    };
    return names[type] || type;
  },

  // Analiz turi uchun emoji
  analysisIcon: function(type) {
    const icons = {
      'blood': '💉',
      'urine': '🧫',
      'stool': '🔬',
      'ekg': '💓',
      'uzi': '📊',
      'xray': '🩻',
      'spirometry': '💨',
      'other': '📋'
    };
    return icons[type] || '📋';
  },

  // Bemor rangi uchun badge class
  getPatientColorClass: function(color) {
    const classes = {
      'yellow': 'bg-warning text-dark',
      'green': 'bg-success',
      'pink': 'bg-pink',
      'red': 'bg-danger',
      'dark_green': 'bg-dark-green'
    };
    return classes[color] || '';
  },

  // Bemor rangi uchun emoji
  getPatientColorEmoji: function(color) {
    const emojis = {
      'yellow': '🟡',
      'green': '🟢',
      'pink': '🩷',
      'red': '🔴',
      'dark_green': '🌲'
    };
    return emojis[color] || '';
  },

  // Bemor rangi uchun nom
  getPatientColorName: function(color) {
    const names = {
      'yellow': 'Sariq',
      'green': 'Yashil',
      'pink': 'Pushti',
      'red': 'Qizil',
      'dark_green': "To'q yashil"
    };
    return names[color] || '';
  },

  // Bemor rangi uchun style (jadval qatorlari uchun)
  getPatientColorStyle: function(color) {
    const styles = {
      'yellow': 'background-color: #fff3cd !important; --bs-table-bg: #fff3cd !important; --bs-table-accent-bg: #fff3cd !important;',
      'green': 'background-color: #d1e7dd !important; --bs-table-bg: #d1e7dd !important; --bs-table-accent-bg: #d1e7dd !important;',
      'pink': 'background-color: #ffcce0 !important; --bs-table-bg: #ffcce0 !important; --bs-table-accent-bg: #ffcce0 !important;',
      'red': 'background-color: #f8d7da !important; --bs-table-bg: #f8d7da !important; --bs-table-accent-bg: #f8d7da !important;',
      'dark_green': 'background-color: #c3e6cb !important; --bs-table-bg: #c3e6cb !important; --bs-table-accent-bg: #c3e6cb !important;'
    };
    return styles[color] || '';
  },

  // Bemor rangi uchun header (profil kartasi uchun)
  getPatientHeaderColor: function(color) {
    const styles = {
      'yellow': 'background-color: #ffc107 !important;',
      'green': 'background-color: #198754 !important;',
      'pink': 'background-color: #e91e8c !important;',
      'red': 'background-color: #dc3545 !important;',
      'dark_green': 'background-color: #0d5c2b !important;'
    };
    return styles[color] || 'background-color: #0d6efd;';
  }
};
