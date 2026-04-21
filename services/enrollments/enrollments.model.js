const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { ENROLLMENT } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const enrollmentSchema = new Schema({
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
  status: {
    type: String,
    enum: ["studying", "completed", "dropped"],
    default: "studying"
  },
  enrolled_at: {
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

enrollmentSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(ENROLLMENT, enrollmentSchema, ENROLLMENT);