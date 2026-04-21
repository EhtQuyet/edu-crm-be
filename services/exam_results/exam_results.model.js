const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { EXAM_RESULT } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const examResultSchema = new Schema({
  exam_id: {
    type: Schema.Types.ObjectId,
    ref: 'Exam',
    required: true
  },
  student_id: {
    type: Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  answers: [{
    question_id: Schema.Types.ObjectId,
    answer: String,
    is_correct: Boolean
  }],
  score: {
    type: Number,
    default: 0
  },
  submitted_at: {
    type: Date,
    default: Date.now
  },
  isDeleted: { type: Boolean, default: false, select: false },
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

examResultSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(EXAM_RESULT, examResultSchema, EXAM_RESULT);