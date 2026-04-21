"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const TEACHER = require("./teachers.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "teachers",
  mixins: [DbMongoose(TEACHER), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/teachers",

    /** Public fields */
    fields: [
      "_id", "name", "phone", "email", "expertise", "branch_id", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      name: {type: "string", min: 2},
      phone: {type: "string"},
      email: {type: "string", format: "email", optional: true},
      expertise: {type: "array", items: {type: "string"}, optional: true},
      branch_id: {type: "string", optional: true},
    },
    populates: {},
    populateOptions: [],
  },

  actions: {
    // Add specific actions for teacher management
  },
};