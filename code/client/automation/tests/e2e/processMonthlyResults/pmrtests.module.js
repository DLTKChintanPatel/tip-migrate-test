
'use strict';
//This module dynamically adds any .module.js files in the appropriate data directory for the database and user
// you are using for testing so that any tests that rely on nonexistent datasets will be gracefully skipped.

//FileSystemTools starts at project base directory for some reason, so "datapath" must be set accordingly:
// var datapath = './tests/e2e/processMonthlyResults/test-parameters/';
// var fsTools = require('../../../tools/FileSystemTools.js');
// var fileExtension = '.module.js';
// var filesToExport = {};
// var dataSets = fsTools.fromDir(datapath,fileExtension);
// dataSets.forEach(function(dataFile) {
//     var name = dataFile.slice(datapath.length-2,-fileExtension.length);
//     name = name.toUpperCase();
//     console.log('Exporting test: ',name);
//     var modifiedFilePath = './test-parameters/' + name + fileExtension;
//     //Because datapath must be set by base directory of project, must add three ../ to make the require statement work properly...
//     filesToExport[name] = require('./'+modifiedFilePath);
// });
// module.exports = filesToExport;



// var data = require('./pmrdata.module.js');
var path = './test-parameters/';
module.exports = {
    //Done:
    // 'AUTO-PMR-002': require(path+'AUTO-PMR-002.module.js'),
    // 'AUTO-PMR-003': require(path+'AUTO-PMR-003.module.js'),
    // // 004 is coded and works, but the data doesn't seem to be correct when actually looking at the supplier and such.
    // 'AUTO-PMR-004': require(path+'AUTO-PMR-004.module.js')
    // 'AUTO-PMR-022': require(path+'AUTO-PMR-022.module.js',)
    // 'AUTO-PMR-023': require(path+'AUTO-PMR-023.module.js'),
    // 'AUTO-PMR-024': require(path+'AUTO-PMR-024.module.js'),
    // 'AUTO-PMR-030': require(path+'AUTO-PMR-030.module.js'),
    // //The difference between AUTO-PMR-051 and AUTO-PMR-024 is that this one needs to specifically use a supplier with a category that is set to "Active" months.
    // //TODO: Code a method that verifies the supplier category is set correctly/corrects it, THEN tests this.
    // 'AUTO-PMR-051': require(path+'AUTO-PMR-051.module.js'),
    // 'AUTO-PMR-052': require(path+'AUTO-PMR-052.module.js'),
    // 'AUTO-PMR-060': require(path+'AUTO-PMR-060.module.js'),
    // 'AUTO-PMR-061': require(path+'AUTO-PMR-061.module.js'),
    // 'AUTO-PMR-062': require(path+'AUTO-PMR-062.module.js'),
    // 'AUTO-PMR-066': require(path+'AUTO-PMR-066.module.js'),
    // 'AUTO-PMR-067': require(path+'AUTO-PMR-067.module.js'),
    // 'AUTO-PMR-068': require(path+'AUTO-PMR-068.module.js'),
    // 'AUTO-PMR-072': require(path+'AUTO-PMR-072.module.js'),
    // 'AUTO-PMR-073': require(path+'AUTO-PMR-073.module.js'),
    // 'AUTO-PMR-074': require(path+'AUTO-PMR-074.module.js'),
    // 'AUTO-PMR-076': require(path+'AUTO-PMR-076.module.js'),
    // 'AUTO-PMR-077': require(path+'AUTO-PMR-077.module.js'),
    // 'AUTO-PMR-078': require(path+'AUTO-PMR-078.module.js'),
    // 'AUTO-PMR-079': require(path+'AUTO-PMR-079.module.js'),
    // 'AUTO-PMR-080': require(path+'AUTO-PMR-080.module.js'),
    // 'AUTO-PMR-084': require(path+'AUTO-PMR-084.module.js'),
    // 'AUTO-PMR-085': require(path+'AUTO-PMR-085.module.js'),
    // 'AUTO-PMR-086': require(path+'AUTO-PMR-086.module.js'),
    // 'AUTO-PMR-087': require(path+'AUTO-PMR-087.module.js'),
    // 'AUTO-PMR-088': require(path+'AUTO-PMR-088.module.js'),
    // 'AUTO-PMR-089': require(path+'AUTO-PMR-089.module.js'),
    // 'AUTO-PMR-090': require(path+'AUTO-PMR-090.module.js'),
    // 'AUTO-PMR-091': require(path+'AUTO-PMR-091.module.js'),
    // 'AUTO-PMR-092': require(path+'AUTO-PMR-092.module.js'),
    // 'AUTO-PMR-093': require(path+'AUTO-PMR-093.module.js'),
    // 'AUTO-PMR-094': require(path+'AUTO-PMR-094.module.js'),
    // 'AUTO-PMR-095': require(path+'AUTO-PMR-095.module.js'),
    // 'AUTO-PMR-098': require(path+'AUTO-PMR-098.module.js'),
    // 'AUTO-PMR-139': require(path+'AUTO-PMR-139.module.js'),
    // 'AUTO-PMR-141': require(path+'AUTO-PMR-141.module.js'),
    // 'AUTO-PMR-142': require(path+'AUTO-PMR-142.module.js'),
    // 'AUTO-PMR-145': require(path+'AUTO-PMR-145.module.js'),
    // 'AUTO-PMR-149': require(path+'AUTO-PMR-149.module.js'),
    // 'AUTO-PMR-150': require(path+'AUTO-PMR-150.module.js'),
    // 'AUTO-PMR-161': require(path+'AUTO-PMR-161.module.js'),
    // 'AUTO-PMR-162': require(path+'AUTO-PMR-162.module.js'),
    // 'AUTO-PMR-163': require(path+'AUTO-PMR-163.module.js'),
    // 'AUTO-PMR-164': require(path+'AUTO-PMR-164.module.js'),
    // 'AUTO-PMR-165': require(path+'AUTO-PMR-165.module.js'),
    // 'AUTO-PMR-166': require(path+'AUTO-PMR-166.module.js'),
    // 'AUTO-PMR-169': require(path+'AUTO-PMR-169.module.js'),
    // 'AUTO-PMR-170': require(path+'AUTO-PMR-170.module.js'),
    // 'AUTO-PMR-171': require(path+'AUTO-PMR-171.module.js'),
    // 'AUTO-PMR-174': require(path+'AUTO-PMR-174.module.js'),
    // 'AUTO-PMR-175': require(path+'AUTO-PMR-175.module.js'),
    'AUTO-PMR-176': require(path+'AUTO-PMR-176.module.js'),
    'AUTO-PMR-177': require(path+'AUTO-PMR-177.module.js')
    // 'AUTO-PMR-209': require(path+'AUTO-PMR-209.module.js'),
    // 'AUTO-PMR-211': require(path+'AUTO-PMR-211.module.js'),
    // 'AUTO-PMR-212': require(path+'AUTO-PMR-212.module.js'),
    // 'AUTO-PMR-213': require(path+'AUTO-PMR-213.module.js'),
    // 'AUTO-PMR-214': require(path+'AUTO-PMR-214.module.js'),
    // 'AUTO-PMR-215': require(path+'AUTO-PMR-215.module.js'),
    // 'AUTO-PMR-216': require(path+'AUTO-PMR-216.module.js'),
    // 'AUTO-PMR-217': require(path+'AUTO-PMR-217.module.js'),
    // 'AUTO-PMR-218': require(path+'AUTO-PMR-218.module.js'),
    // 'AUTO-PMR-219': require(path+'AUTO-PMR-219.module.js'),
    // 'AUTO-PMR-224': require(path+'AUTO-PMR-224.module.js'),
    // 'AUTO-PMR-225': require(path+'AUTO-PMR-225.module.js'),
    // 'AUTO-PMR-226': require(path+'AUTO-PMR-226.module.js')

    //WIP:
    // 'AUTO-PMR-020': require(path+'AUTO-PMR-020.module.js'),
    // 'AUTO-PMR-123': require(path+'AUTO-PMR-123.module.js')
    // 'AUTO-PMR-152': require(path+'AUTO-PMR-152.module.js')
    // 'AUTO-PMR-155': require(path+'AUTO-PMR-155.module.js')
    // 'AUTO-PMR-208': require(path+'AUTO-PMR-208.module.js')

}