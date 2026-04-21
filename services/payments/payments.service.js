"use strict";

const DbMongoose = require("../../mixins/dbMongo.mixin");
const PAYMENT = require("./payments.model");
const BaseService = require("../../mixins/baseService.mixin");
const FunctionsCommon = require("../../mixins/functionsCommon.mixin");

module.exports = {
  name: "payments",
  mixins: [DbMongoose(PAYMENT), BaseService, FunctionsCommon],
  /**
   * Default settings
   */
  settings: {
    /** REST Basepath */
    rest: "/payments",

    /** Public fields */
    fields: [
      "_id", "invoice_id", "amount", "method", "paid_at", "createdAt", "updatedAt"
    ],

    /** Validator schema for entity */
    entityValidator: {
      invoice_id: {type: "string"},
      amount: {type: "number"},
      method: {type: "string", optional: true},
      paid_at: {type: "string", optional: true},
    },
    populates: {
      invoice_id: "invoices.get"
    },
    populateOptions: ["invoice_id"],
  },

  actions: {
    // Add specific actions for payment management
  },
};