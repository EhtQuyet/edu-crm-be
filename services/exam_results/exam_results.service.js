"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const EXAM_RESULT = require("./exam_results.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "exam_results",
  mixins: [DbMongoose(EXAM_RESULT), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/exam_results",

    /** Public fields */
    fields: [
      "_id", "exam_id", "student_id", "answers", "score", "submitted_at", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      exam_id: {type: "string"},
      student_id: {type: "string"},
      answers: {type: "array", items: {type: "object"}, optional: true},
      score: {type: "number", optional: true},
      submitted_at: {type: "string", optional: true},
    },
    populates: {
      exam_id: "exams.get",
      student_id: "students.get"
    },
    populateOptions: ["exam_id", "student_id"],
  },

  actions: {
    // Add specific actions for exam result management
  },
};