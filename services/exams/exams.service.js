"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const EXAM = require("./exams.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "exams",
  mixins: [DbMongoose(EXAM), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/exams",

    /** Public fields */
    fields: [
      "_id", "name", "course_id", "duration", "total_score", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      name: {type: "string", min: 2},
      course_id: {type: "string", optional: true},
      duration: {type: "number", optional: true},
      total_score: {type: "number", optional: true},
    },
    populates: {
      course_id: "courses.get"
    },
    populateOptions: ["course_id"],
  },

  actions: {
    // Add specific actions for exam management
  },
};