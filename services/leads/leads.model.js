const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { LEAD } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const leadSchema = new Schema({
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
  source: {
    type: String,
    enum: ["facebook_ads", "google_ads", "website", "referral", "walk_in"],
    default: "walk_in"
  },
  campaign_id: {
    type: Schema.Types.ObjectId,
    ref: 'Campaign'
  },
  status: {
    type: String,
    enum: ["new", "contacted", "qualified", "converted"],
    default: "new"
  },
  assigned_to: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  tags: [{
    type: String
  }],
  isDeleted: { type: Boolean, default: false, select: false },
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

leadSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(LEAD, leadSchema, LEAD);