const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { CAMPAIGN } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const campaignSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  channel: {
    type: String,
    enum: ["facebook", "google", "email", "sms", "other"],
    default: "other"
  },
  budget: {
    type: Number,
    default: 0
  },
  start_date: {
    type: Date
  },
  end_date: {
    type: Date
  },
  isDeleted: { type: Boolean, default: false, select: false },
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

campaignSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(CAMPAIGN, campaignSchema, CAMPAIGN);