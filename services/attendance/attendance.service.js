"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const ATTENDANCE = require("./attendance.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "attendance",
  mixins: [DbMongoose(ATTENDANCE), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/attendance",

    /** Public fields */
    fields: [
      "_id", "class_id", "date", "students", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      class_id: {type: "string"},
      date: {type: "string"},
      students: {type: "array", items: {type: "object"}},
    },
    populates: {
      class_id: "classes.get",
      "students.student_id": "students.get"
    },
    populateOptions: ["class_id", "students.student_id"],
  },

  actions: {
    // Add specific actions for attendance management
  },
};