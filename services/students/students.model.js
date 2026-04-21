const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { STUDENT } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const studentSchema = new Schema({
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
  dob: {
    type: Date
  },
  parent_info: {
    name: String,
    phone: String,
    email: String
  },
  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active"
  },
  source_lead_id: {
    type: Schema.Types.ObjectId,
    ref: 'Lead'
  },
  isDeleted: { type: Boolean, default: false, select: false },
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

studentSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(STUDENT, studentSchema, STUDENT);