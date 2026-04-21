const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { CLASS } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const classSchema = new Schema({
  course_id: {
    type: Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  teacher_id: {
    type: Schema.Types.ObjectId,
    ref: 'Teacher',
    required: true
  },
  branch_id: {
    type: Schema.Types.ObjectId,
    ref: 'Branch'
  },
  schedule: [{
    day: {
      type: String,
      enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    },
    start_time: String,
    end_time: String
  }],
  start_date: {
    type: Date
  },
  end_date: {
    type: Date
  },
  max_students: {
    type: Number,
    default: 20
  },
  isDeleted: { type: Boolean, default: false, select: false },
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

classSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(CLASS, classSchema, CLASS);