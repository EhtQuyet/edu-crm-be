const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { COURSE } = require('../../constants/dbCollections');

const { Schema } = mongoose;
const courseSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  level: {
    type: String,
    enum: ["beginner", "intermediate", "advanced"],
    default: "beginner"
  },
  duration: {
    type: Number, // in hours
    default: 0
  },
  price: {
    type: Number,
    default: 0
  },
  isDeleted: { type: Boolean, default: false, select: false },
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

courseSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(COURSE, courseSchema, COURSE);