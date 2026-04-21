const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { ROLE } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const roleSchema = new Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  permissions: [{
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

roleSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(ROLE, roleSchema, ROLE);