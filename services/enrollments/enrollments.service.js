"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const ENROLLMENT = require("./enrollments.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "enrollments",
  mixins: [DbMongoose(ENROLLMENT), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/enrollments",

    /** Public fields */
    fields: [
      "_id", "student_id", "class_id", "status", "enrolled_at", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      student_id: {type: "string"},
      class_id: {type: "string"},
      status: {type: "string", optional: true},
      enrolled_at: {type: "string", optional: true},
    },
    populates: {
      student_id: "students.get",
      class_id: "classes.get"
    },
    populateOptions: ["student_id", "class_id"],
  },

  actions: {
    // Add specific actions for enrollment management
  },
};