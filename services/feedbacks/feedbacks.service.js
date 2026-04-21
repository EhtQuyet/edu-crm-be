"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const FEEDBACK = require("./feedbacks.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "feedbacks",
  mixins: [DbMongoose(FEEDBACK), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/feedbacks",

    /** Public fields */
    fields: [
      "_id", "student_id", "class_id", "rating", "comment", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      student_id: {type: "string"},
      class_id: {type: "string"},
      rating: {type: "number", min: 1, max: 5},
      comment: {type: "string", optional: true},
    },
    populates: {
      student_id: "students.get",
      class_id: "classes.get"
    },
    populateOptions: ["student_id", "class_id"],
  },

  actions: {
    // Add specific actions for feedback management
  },
};