"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const LEAD = require("./leads.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "leads",
  mixins: [DbMongoose(LEAD), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/leads",

    /** Public fields */
    fields: [
      "_id", "name", "phone", "email", "source", "campaign_id", "status", "assigned_to", "tags", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      name: {type: "string", min: 2},
      phone: {type: "string"},
      email: {type: "string", format: "email", optional: true},
      source: {type: "string", optional: true},
      campaign_id: {type: "string", optional: true},
      status: {type: "string", optional: true},
      assigned_to: {type: "string", optional: true},
      tags: {type: "array", items: {type: "string"}, optional: true},
    },
    populates: {
      assigned_to: "users.get",
      campaign_id: "campaigns.get"
    },
    populateOptions: ["assigned_to", "campaign_id"],
  },

  actions: {
    // Add specific actions for lead management
  },
};