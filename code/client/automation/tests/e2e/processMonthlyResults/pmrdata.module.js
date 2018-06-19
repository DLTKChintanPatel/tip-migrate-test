'use strict';
var datapath = '../../../data/' + browser.params.database + '/' + browser.params.dbuser + '/';
module.exports = {
    PMR001: require(datapath + 'pmr001.module.js'),
    PMR004: require(datapath + 'pmr004.module.js')
}