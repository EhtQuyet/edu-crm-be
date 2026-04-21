const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { ACTIVITY } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const activitySchema = new Schema({
  type: {
    type: String,
    enum: ["call", "meeting", "note", "email", "task"],
    required: true
  },
  user_id: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  lead_id: {
    type: Schema.Types.ObjectId,
    ref: 'Lead'
  },
  opportunity_id: {
    type: Schema.Types.ObjectId,
    ref: 'Opportunity'
  },
  content: {
    type: String,
    required: true
  },
  isDeleted: { type: Boolean, default: false, select: false },
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

activitySchema.plugin(mongoosePaginate);

module.exports = mongoose.model(ACTIVITY, activitySchema, ACTIVITY);