"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const OPPORTUNITY = require("./opportunities.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "opportunities",
  mixins: [DbMongoose(OPPORTUNITY), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/opportunities",

    /** Public fields */
    fields: [
      "_id", "lead_id", "stage", "expected_value", "assigned_to", "history", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      lead_id: {type: "string"},
      stage: {type: "string", optional: true},
      expected_value: {type: "number", optional: true},
      assigned_to: {type: "string", optional: true},
      history: {type: "array", optional: true},
    },
    populates: {
      lead_id: "leads.get",
      assigned_to: "users.get"
    },
    populateOptions: ["lead_id", "assigned_to"],
  },

  actions: {
    // Add specific actions for opportunity management
  },
};