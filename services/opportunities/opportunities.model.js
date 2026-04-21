const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { OPPORTUNITY } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const opportunitySchema = new Schema({
  lead_id: {
    type: Schema.Types.ObjectId,
    ref: 'Lead',
    required: true
  },
  stage: {
    type: String,
    enum: ["consulting", "trial", "closed_won", "closed_lost"],
    default: "consulting"
  },
  expected_value: {
    type: Number,
    default: 0
  },
  assigned_to: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  history: [{
    action: { type: String },
    note: { type: String },
    created_at: { type: Date, default: Date.now }
  }],
  isDeleted: { type: Boolean, default: false, select: false },
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

opportunitySchema.plugin(mongoosePaginate);

module.exports = mongoose.model(OPPORTUNITY, opportunitySchema, OPPORTUNITY);