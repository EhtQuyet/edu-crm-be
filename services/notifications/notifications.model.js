const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { NOTIFICATION } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const notificationSchema = new Schema({
  user_id: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ["email", "push", "sms"],
    default: "email"
  },
  content: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ["pending", "sent", "failed"],
    default: "pending"
  },
  sent_at: {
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

notificationSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(NOTIFICATION, notificationSchema, NOTIFICATION);