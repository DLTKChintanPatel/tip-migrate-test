'use strict';
var datapath = '../../../data/' + browser.params.database + '/' + browser.params.dbuser + '/';
module.exports = {
    PMR001: require(datapath + 'pmr001.module.js'),
    PMR002: require(datapath + 'pmr002.module.js'),
    PMR004: require(datapath + 'pmr004.module.js'),
    PMR005: require(datapath + 'pmr005.module.js')
}