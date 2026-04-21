"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const ACTIVITY = require("./activities.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "activities",
  mixins: [DbMongoose(ACTIVITY), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/activities",

    /** Public fields */
    fields: [
      "_id", "type", "user_id", "lead_id", "opportunity_id", "content", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      type: {type: "string"},
      user_id: {type: "string"},
      lead_id: {type: "string", optional: true},
      opportunity_id: {type: "string", optional: true},
      content: {type: "string", min: 1},
    },
    populates: {
      user_id: "users.get",
      lead_id: "leads.get",
      opportunity_id: "opportunities.get"
    },
    populateOptions: ["user_id", "lead_id", "opportunity_id"],
  },

  actions: {
    // Add specific actions for activity tracking
  },
};