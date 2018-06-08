require('dotenv').config();
var sql = require('./SQLTools.js');
var fsTools = require('./FileSystemTools.js');
process.env.NLS_LANG = 'AMERICAN_AMERICA.US7ASCII';
process.env.NLS_DATE_FORMAT = 'MM/DD/YYYY';
console.log("NLS_LANG: " + process.env.NLS_LANG);
console.log("NLS_DATE_FORMAT: " + process.env.NLS_DATE_FORMAT);

describe('Data Prep', function() {

    /*
    beforeAll(function() {
        var files = fsTools.fromDir('../data/sql/SupplierRatingData/DELETE/', '.sql');
        files.forEach(function(file) {
            //console.log("Attempting to run query: " + file);
            expect(sql.executeFile(file)).toBe(true);
        });

        files = fsTools.fromDir('../data/sql/SupplierRatingData/INSERT/', '.sql');
        files.forEach(function(file) {
            //console.log("Attempting to run query: " + file);
            expect(sql.executeFile(file)).toBe(true);
        });
    });
    */

    it('Runs a simple query', function () {
        expect(sql.executeQuery('SELECT * FROM RI_RECORD WHERE LOT_QTY = 397;')).toBeTruthy();
        //expect(sql.executeFile('../data/sql/temp/test.sql')).toBeTruthy();
        //console.log("Results: " + s);
    });

});