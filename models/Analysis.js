const mongoose = require('mongoose');

const AnalysisSchema = new mongoose.Schema({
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
  diagnosis: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Diagnosis'
  },
  // Analiz turi
  type: {
    type: String,
    enum: ['blood', 'urine', 'stool', 'other'],
    required: true
  },
  // Analiz nomi (masalan: "Umumiy qon tahlili", "Biokimyoviy qon tahlili")
  name: {
    type: String,
    required: true
  },
  // Analiz natijalari (key-value formatda)
  results: [{
    parameter: String,    // Masalan: "Gemoglobin", "Eritrotsitlar"
    value: String,        // Masalan: "120", "4.5"
    unit: String,         // Masalan: "g/l", "10^12/l"
    normalRange: String,  // Masalan: "120-160"
    status: {             // Normal yoki anormal
      type: String,
      enum: ['normal', 'low', 'high', 'abnormal'],
      default: 'normal'
    }
  }],
  // Umumiy xulosa
  conclusion: {
    type: String,
    default: ''
  },
  // Izohlar
  notes: {
    type: String,
    default: ''
  },
  // Analiz sanasi
  analysis_date: {
    type: Date,
    default: Date.now
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

// Indekslar
AnalysisSchema.index({ patient: 1, type: 1 });
AnalysisSchema.index({ doctor: 1 });
AnalysisSchema.index({ analysis_date: -1 });

module.exports = mongoose.model('Analysis', AnalysisSchema);
