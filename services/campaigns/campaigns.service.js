"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const CAMPAIGN = require("./campaigns.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "campaigns",
  mixins: [DbMongoose(CAMPAIGN), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/campaigns",

    /** Public fields */
    fields: [
      "_id", "name", "channel", "budget", "start_date", "end_date", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      name: {type: "string", min: 2},
      channel: {type: "string", optional: true},
      budget: {type: "number", optional: true},
      start_date: {type: "string", optional: true},
      end_date: {type: "string", optional: true},
    },
    populates: {},
    populateOptions: [],
  },

  actions: {
    // Add specific actions for campaign management
  },
};