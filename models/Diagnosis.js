const mongoose = require('mongoose');

// Analiz natijasi sxemasi
const AnalysisResultSchema = new mongoose.Schema({
  parameter: String,
  value: String,
  unit: String,
  normalRange: String,
  status: {
    type: String,
    enum: ['normal', 'low', 'high', 'abnormal'],
    default: 'normal'
  }
}, { _id: false });

// Analiz sxemasi
const AnalysisSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['blood', 'urine', 'stool', 'ekg', 'uzi', 'xray', 'spirometry', 'other'],
    required: true
  },
  name: String,
  results: [AnalysisResultSchema],
  conclusion: String,
  analysis_date: {
    type: Date,
    default: Date.now
  }
}, { _id: true });

const DiagnosisSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  shikoyat: {
    type: String,
    required: true
  },
  tashxis: {
    type: String,
    required: true
  },
  ogirligi: {
    type: Number,
    required: true
  },
  boyi: {
    type: Number,
    required: true
  },
  spirometriya: {
    type: String,
    default: ''
  },
  irt: {
    type: String,
    default: ''
  },
  sweat_test: {
    type: String,
    default: ''
  },
  genetik_test: {
    type: String,
    default: ''
  },
  // Analizlar (qon, siydik, ahlat va boshqalar)
  analyses: [AnalysisSchema],
  davolash: {
    type: String,
    required: true
  },
  dorilar: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Drug'
  }],
  izohlar: {
    type: String,
    default: ''
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Diagnosis', DiagnosisSchema);
