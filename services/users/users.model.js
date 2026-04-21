const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const { USER, ROLE } = require('../../constants/dbCollections');
const { encryptPassword } = require("./users.helper");

const { Schema } = mongoose;
const userSchema = new Schema({
  name: {
    type: String,
    trim: true,
    required: true,
    "default": ""
  },
  email: {
    type: String,
    trim: true,
    unique: true,
    index: true,
    lowercase: true,
    required: "Please fill in an email"
  },
  password: {
    type: String,
    required: "Please fill in a password"
  },
  phone: { type: String },
  role_id: {
    type: Schema.Types.ObjectId,
    ref: ROLE,
  },
  branch_id: {
    type: Schema.Types.ObjectId,
    ref: 'Branch' // Assuming Branch collection
  },
  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active"
  },
  avatar: { type: String },
  isDeleted: { type: Boolean, default: false, select: false },
  isSystemAdmin: { type: Boolean, default: false },
  neverLogin: { type: Boolean, default: true },
  lastLogin: { type: Date },
  lastChangePassword: { type: Date, default: new Date() },
  deviceTokens: [],
}, {
  timestamps: {
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
  },
  versionKey: false,
});

userSchema.pre('save', function (next) {
  let user = this;
  // only hash the password if it has been modified (or is new)
  if (!user.isModified('password')) return next();
  user.password = encryptPassword(user.password);
  next();
});

userSchema.plugin(mongoosePaginate);

module.exports = mongoose.model(USER, userSchema, USER);
