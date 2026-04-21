"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const QUESTION = require("./questions.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "questions",
  mixins: [DbMongoose(QUESTION), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/questions",

    /** Public fields */
    fields: [
      "_id", "content", "options", "correct_answer", "level", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      content: {type: "string", min: 10},
      options: {type: "array", items: {type: "string"}},
      correct_answer: {type: "string"},
      level: {type: "string", optional: true},
    },
    populates: {},
    populateOptions: [],
  },

  actions: {
    // Add specific actions for question management
  },
};