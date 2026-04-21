const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { EXAM } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const examSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  course_id: {
    type: Schema.Types.ObjectId,
    ref: 'Course'
  },
  duration: {
    type: Number, // in minutes
    default: 60
  },
  total_score: {
    type: Number,
    default: 100
  },
  isDeleted: { type: Boolean, default: false, select: false },
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

examSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(EXAM, examSchema, EXAM);