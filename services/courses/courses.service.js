"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const COURSE = require("./courses.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "courses",
  mixins: [DbMongoose(COURSE), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/courses",

    /** Public fields */
    fields: [
      "_id", "name", "description", "level", "duration", "price", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      name: {type: "string", min: 2},
      description: {type: "string", optional: true},
      level: {type: "string", optional: true},
      duration: {type: "number", optional: true},
      price: {type: "number", optional: true},
    },
    populates: {},
    populateOptions: [],
  },

  actions: {
    // Add specific actions for course management
  },
};