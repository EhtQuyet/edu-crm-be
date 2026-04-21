const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { PAYMENT } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const paymentSchema = new Schema({
  invoice_id: {
    type: Schema.Types.ObjectId,
    ref: 'Invoice',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  method: {
    type: String,
    enum: ["cash", "bank", "momo", "card"],
    default: "cash"
  },
  paid_at: {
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

paymentSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(PAYMENT, paymentSchema, PAYMENT);