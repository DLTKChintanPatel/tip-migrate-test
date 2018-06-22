'use strict';
var datapath = '../../../data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
module.exports = {
    // PMR001: require(datapath + 'pmr001.module.js'),
    // PMR002: require(datapath + 'pmr002.module.js'),
    PMR004: require(datapath + 'pmr004.module.js'),
    // PMR005: require(datapath + 'pmr005.module.js'),
    PMR006: require(datapath + 'pmr006.module.js')
}