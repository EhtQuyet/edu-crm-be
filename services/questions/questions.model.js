const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { QUESTION } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const questionSchema = new Schema({
  content: {
    type: String,
    required: true
  },
  options: [{
    type: String
  }],
  correct_answer: {
    type: String,
    required: true
  },
  level: {
    type: String,
    enum: ["easy", "medium", "hard"],
    default: "medium"
  },
  isDeleted: { type: Boolean, default: false, select: false },
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

questionSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(QUESTION, questionSchema, QUESTION);