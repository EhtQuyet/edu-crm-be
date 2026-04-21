"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const ROLE = require("./roles.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "roles",
  mixins: [DbMongoose(ROLE), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/roles",

    /** Public fields */
    fields: [
      "_id", "name", "permissions", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      name: {type: "string", min: 2},
      permissions: {type: "array", items: {type: "string"}, optional: true},
    },
    populates: {},
    populateOptions: [],
  },

  actions: {
    // Add any specific actions here if needed
  },
};