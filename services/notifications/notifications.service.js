"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const NOTIFICATION = require("./notifications.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "notifications",
  mixins: [DbMongoose(NOTIFICATION), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/notifications",

    /** Public fields */
    fields: [
      "_id", "user_id", "type", "content", "status", "sent_at", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      user_id: {type: "string"},
      type: {type: "string", optional: true},
      content: {type: "string", min: 1},
      status: {type: "string", optional: true},
      sent_at: {type: "string", optional: true},
    },
    populates: {
      user_id: "users.get"
    },
    populateOptions: ["user_id"],
  },

  actions: {
    // Add specific actions for notification management
  },
};