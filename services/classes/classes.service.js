"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const CLASS = require("./classes.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "classes",
  mixins: [DbMongoose(CLASS), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/classes",

    /** Public fields */
    fields: [
      "_id", "course_id", "teacher_id", "branch_id", "schedule", "start_date", "end_date", "max_students", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      course_id: {type: "string"},
      teacher_id: {type: "string"},
      branch_id: {type: "string", optional: true},
      schedule: {type: "array", optional: true},
      start_date: {type: "string", optional: true},
      end_date: {type: "string", optional: true},
      max_students: {type: "number", optional: true},
    },
    populates: {
      course_id: "courses.get",
      teacher_id: "teachers.get"
    },
    populateOptions: ["course_id", "teacher_id"],
  },

  actions: {
    // Add specific actions for class management
  },
};