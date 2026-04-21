"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const INVOICE = require("./invoices.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "invoices",
  mixins: [DbMongoose(INVOICE), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/invoices",

    /** Public fields */
    fields: [
      "_id", "student_id", "enrollment_id", "total_amount", "status", "due_date", "items", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      student_id: {type: "string"},
      enrollment_id: {type: "string", optional: true},
      total_amount: {type: "number"},
      status: {type: "string", optional: true},
      due_date: {type: "string", optional: true},
      items: {type: "array", items: {type: "object"}, optional: true},
    },
    populates: {
      student_id: "students.get",
      enrollment_id: "enrollments.get"
    },
    populateOptions: ["student_id", "enrollment_id"],
  },

  actions: {
    // Add specific actions for invoice management
  },
};