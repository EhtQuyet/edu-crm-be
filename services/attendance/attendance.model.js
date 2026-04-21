const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { ATTENDANCE } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const attendanceSchema = new Schema({
  class_id: {
    type: Schema.Types.ObjectId,
    ref: 'Class',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  students: [{
    student_id: {
      type: Schema.Types.ObjectId,
      ref: 'Student',
      required: true
    },
    status: {
      type: String,
      enum: ["present", "absent", "late"],
      default: "present"
    }
  }],
  isDeleted: { type: Boolean, default: false, select: false },
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

attendanceSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(ATTENDANCE, attendanceSchema, ATTENDANCE);