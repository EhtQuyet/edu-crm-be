const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { FEEDBACK } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const feedbackSchema = new Schema({
  student_id: {
    type: Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  class_id: {
    type: Schema.Types.ObjectId,
    ref: 'Class',
    required: true
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    required: true
  },
  comment: {
    type: String
  },
  isDeleted: { type: Boolean, default: false, select: false },
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

feedbackSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(FEEDBACK, feedbackSchema, FEEDBACK);