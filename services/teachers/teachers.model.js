const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { TEACHER } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const teacherSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  email: {
    type: String
  },
  expertise: [{
    type: String
  }],
  branch_id: {
    type: Schema.Types.ObjectId,
    ref: 'Branch'
  },
  isDeleted: { type: Boolean, default: false, select: false },
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

teacherSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(TEACHER, teacherSchema, TEACHER);