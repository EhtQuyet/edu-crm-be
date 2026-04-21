"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const STUDENT = require("./students.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "students",
  mixins: [DbMongoose(STUDENT), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/students",

    /** Public fields */
    fields: [
      "_id", "name", "phone", "email", "dob", "parent_info", "status", "source_lead_id", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      name: {type: "string", min: 2},
      phone: {type: "string"},
      email: {type: "string", format: "email", optional: true},
      dob: {type: "string", optional: true},
      parent_info: {type: "object", optional: true},
      status: {type: "string", optional: true},
      source_lead_id: {type: "string", optional: true},
    },
    populates: {
      source_lead_id: "leads.get"
    },
    populateOptions: ["source_lead_id"],
  },

  actions: {
    // Add specific actions for student management
  },
};