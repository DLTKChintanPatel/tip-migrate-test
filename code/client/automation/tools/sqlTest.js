//This is NOT a Protractor spec file; just a regular JS file. Run it with the command: node sqlTest.js


//Must have dotenv config to set the NLS_LANG and NLS_DATE_FORMAT environment variables or INSERT queries involving dates won't work
var dotenv = require('dotenv').config({path: './process.env'});
//dotenv.load('process.env');
//require('dotenv').load();
var sql = require('./SQLTools.js');
var fs = require('fs');
var fsTools = require('./FileSystemTools.js');

/*Error checking code for dotenv
const result = dotenv.config({path: './process.env'});

if (result.error) {
  throw result.error;
}

console.log(result.parsed);
*/

//process.env.NLS_LANG = 'AMERICAN_AMERICA.US7ASCII';
//process.env.NLS_DATE_FORMAT = 'MM/DD/YYYY';

console.log("NLS_LANG: " + process.env.NLS_LANG);
console.log("NLS_DATE_FORMAT: " + process.env.NLS_DATE_FORMAT);

sql.executeFile('./test.sql');
// sql.executeQuery('select * from ri_record where supplier = \'1013\'');

//var filePath = '../data/expected/SupplierRatingData/'
/* Gets current data from all tables and saves them in JSON files
sql.executeQuery('SELECT * FROM AUTOTESTING.CA_TYPE;', filePath + 'ca_type');
sql.executeQuery('SELECT * FROM AUTOTESTING.CA_TYPE_HIST;', filePath + 'ca_type_hist');
sql.executeQuery('SELECT * FROM AUTOTESTING.CALINE_CA_CO;', filePath + 'caline_ca_co');
sql.executeQuery('SELECT * FROM AUTOTESTING.correct;', filePath + 'correct');
sql.executeQuery('SELECT * FROM AUTOTESTING.G_CAUSE_CODES;', filePath + 'g_cause_codes');
sql.executeQuery('SELECT * FROM AUTOTESTING.G_ITEM_MASTER;', filePath + 'g_item_master');
sql.executeQuery('SELECT * FROM AUTOTESTING.G_VENDOR;', filePath + 'g_vendor');
sql.executeQuery('SELECT * FROM AUTOTESTING.G_VENDOR_REPORT_SETUP;', filePath + 'g_vendor_report_setup');
sql.executeQuery('SELECT * FROM AUTOTESTING.G_VENDOR_SITES;', filePath + 'g_vendor_sites');
sql.executeQuery('SELECT * FROM AUTOTESTING.G_WORK_DAYS;', filePath + 'g_work_days');
sql.executeQuery('SELECT * FROM AUTOTESTING.NC_TYPE;', filePath + 'nc_type');
sql.executeQuery('SELECT * FROM AUTOTESTING.NC_TYPE_HIST;', filePath + 'nc_type_hist');
sql.executeQuery('SELECT * FROM AUTOTESTING.NCLINE;', filePath + 'ncline');
sql.executeQuery('SELECT * FROM AUTOTESTING.NCLINE_C;', filePath + 'ncline_c');
sql.executeQuery('SELECT * FROM AUTOTESTING.NCLINE_D;', filePath + 'ncline_d');
sql.executeQuery('SELECT * FROM AUTOTESTING.NONCONFORM;', filePath + 'nonconform');
sql.executeQuery('SELECT * FROM AUTOTESTING.RI_PO_LINE_ITEM;', filePath + 'ri_po_line_item');
sql.executeQuery('SELECT * FROM AUTOTESTING.RI_PO_LINE_SHIPMENT;', filePath + 'ri_po_line_shipment');
sql.executeQuery('SELECT * FROM AUTOTESTING.RI_RECORD;', filePath + 'ri_record');
sql.executeQuery('SELECT * FROM AUTOTESTING.SR_DEL_SCALE;', filePath + 'sr_del_scale');
sql.executeQuery('SELECT * FROM AUTOTESTING.SR_NC_SCALE;', filePath + 'sr_nc_scale');
sql.executeQuery('SELECT * FROM AUTOTESTING.SR_PO_SCALE;', filePath + 'sr_po_scale');
sql.executeQuery('SELECT * FROM AUTOTESTING.SR_QIC_RANKS;', filePath + 'sr_qic_ranks');
sql.executeQuery('SELECT * FROM AUTOTESTING.SR_RECEIVER;', filePath + 'sr_receiver');
sql.executeQuery('SELECT * FROM AUTOTESTING.SR_SETUP;', filePath + 'sr_setup');
sql.executeQuery('SELECT * FROM AUTOTESTING.SR_VENDOR_RATE;', filePath + 'sr_vendor_rate');
sql.executeQuery('SELECT * FROM AUTOTESTING.SR_VENDOR_RATE_ACTIVITY;', filePath + 'sr_vendor_rate_activity');
sql.executeQuery('SELECT * FROM AUTOTESTING.SR_VENDOR_RATE_CC;', filePath + 'sr_vendor_rate_cc');
sql.executeQuery('SELECT * FROM AUTOTESTING.SR_VENDOR_RATE_PN;', filePath + 'sr_vendor_rate_pn');
sql.executeQuery('SELECT * FROM AUTOTESTING.SR_VENDOR_RATE_QM;', filePath + 'sr_vendor_rate_qm');
*/


//Original sql queries placed in the following location by Ben:
//...\TipGit\server\TipQABase\TipQAWeb\src\test\java\com\tiptech\tipqaweb\sql\SupplierRatingData\INSERT\
//...\TipGit\server\TipQABase\TipQAWeb\src\test\java\com\tiptech\tipqaweb\sql\SupplierRatingData\DELETE\

//sql.executeFile('../data/sql/SupplierRatingData/DELETE/ca_type.sql');
//sql.executeFile('../data/sql/SupplierRatingData/INSERT/INSERT ca_type.sql');

// var deleteQueries = fsTools.fromDir('../data/sql/SupplierRatingData/DELETE/', '.sql');
// var insertQueries = fsTools.fromDir('../data/sql/SupplierRatingData/INSERT/', '.sql');

//*
//var file = fs.readFileSync('../data/sql/SupplierRatingData/INSERT/INSERT ca_type.sql');
//sql.executeFile('../data/sql/SupplierRatingData/INSERT/INSERT ca_type.sql');
/*
var queryString = file.toString();
var queriesToExecute = queryString.split('\n');
queriesToExecute = queriesToExecute.filter(q => q.length > 0);
*/
// console.log('deleteQueries.length: ', deleteQueries.length);
// console.log('insertQueries.length: ', insertQueries.length);

/*
for(x=0; x<deleteQueries.length; x++) {
    sql.executeFile(deleteQueries[x]);
}*/
// for(y=0; y<insertQueries.length; y++) {
//     sql.executeFile(insertQueries[y]);
// }
//sql.executeFile(insertQueries[0]);
/*
deleteQueries.forEach(function(file) {
    console.log('file: ', file);
    //sql.executeFile(file);
});
/*    
insertQueries.forEach(function(file) {
    console.log('file: ', file);
    //sql.executeFile(file);
});
//*/