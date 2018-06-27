'use strict';
//This module dynamically adds any .module.js files in the appropriate data directory for the database and user
// you are using for testing so that any tests that rely on nonexistent datasets will be gracefully skipped.

//FileSystemTools starts at project base directory for some reason, so "datapath" must be set accordingly:
var datapath = './data/databases/' + browser.params.database.server + '/' + browser.params.database.user + '/';
var fsTools = require('../../../tools/FileSystemTools.js');
var fileExtension = '.module.js';
var filesToExport = {};
var dataSets = fsTools.fromDir(datapath,fileExtension);
dataSets.forEach(function(dataFile) {
    var name = dataFile.slice(datapath.length-2,-fileExtension.length);
    name = name.toUpperCase();
    // console.log('Exporting data set: ',name);
    //Because datapath must be set by base directory of project, must add three ../ to make the require statement work properly...
    filesToExport[name] = require('../../../'+dataFile);
});
module.exports = filesToExport;