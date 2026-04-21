const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { INVOICE } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const invoiceSchema = new Schema({
  student_id: {
    type: Schema.Types.ObjectId,
    ref: 'Student',
    required: true
  },
  enrollment_id: {
    type: Schema.Types.ObjectId,
    ref: 'Enrollment'
  },
  total_amount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ["unpaid", "partial", "paid"],
    default: "unpaid"
  },
  due_date: {
    type: Date
  },
  items: [{
    name: { type: String },
    amount: { type: Number }
  }],
  isDeleted: { type: Boolean, default: false, select: false },
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

invoiceSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(INVOICE, invoiceSchema, INVOICE);