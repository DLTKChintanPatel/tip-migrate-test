//require('dotenv').config();
//require('dotenv').load();
var oracledb = require('oracledb');
const fs = require('fs');
//I'm leaving the below line, but it doesn't seem to work. I had to manually add a commit() statement into my connection.execute() functions
oracledb.autoCommit = true;
oracledb.poolTimeout = 30;
//oracledb.enableStats = true;


var SQLTools = function() {
    //console.log("AutoCommit set to: " + oracledb.autoCommit);
    var oracleConfig = {
        user: "test_710",
        password: "test_710",
        connectString: "(DESCRIPTION=(ADDRESS=(PROTOCOL=tcp)(HOST=ora12cr2-dt)(PORT=1521))(CONNECT_DATA=(SERVER=DEDICATED)(SID=ORA12CR2)))"
    };
    // var poolConfig = {
    //     user: "system",
    //     password: "manager1",
    //     connectString: "ora12cR2.TIPTECH.COM",
    //     poolMin: 0,
    //     poolMax: 5,
    //     poolIncrement: 1,
    //     _enableStats: true
    // };
    var poolConfig = {
        user: "autotesting",
        password: "autotesting",
        connectString: "ora12cR2-dt.TIPTECH.COM",
        poolMin: 0,
        poolMax: 5,
        poolIncrement: 1,
        _enableStats: true
    };

    function doRelease(connection) {
        connection.close(
            function(err) {
            if (err)
                //console.error('Connection: ' + connection);
                console.error("Error when releasing database connection: " + err.message);
            });
    }

    function executeQuery(query, path) {
        //console.log("Executing: " + query);

        oracledb.getConnection(
        /*browser.params.*/poolConfig,
        function(err, connection) {
            if (err) {
                console.error(err.message);
                return;
            }
            //console.log("Made it past the connection error checking.");
            connection.execute(
            query.replace(';',''),
            {},
            {outFormat: oracledb.OBJECT},
            function(err, result) {
                if (err) {
                    console.error("Error when executing: " + query);
                    console.error("Error: " + err.message);
                    //doRelease(connection);
                    return false;
                }
                //console.log("Made it to the execute statement.");
                //Can't get row names?
                connection.commit(function(commit_err) {
                    if(commit_err) {
                        console.log('commit_err: ', commit_err);
                        //doRelease(connection);
                    } else {
                        //console.log('No commit error');
                    }
                });
                if(result.rows != null) {
                    //console.log("Metadata: " + JSON.stringify(result.metaData));
                    //console.log("Rows: " + JSON.stringify(result.rows));
                    if(path != null) {
                        fs.writeFileSync(path + '.json', JSON.stringify(result), 'utf-8');
                        console.log("Saved result as: " + path + ".json");
                    }
                    console.log('Result: ', result);
                    //doRelease(connection);
                    return result;
                }
            });
            //doRelease(connection);
        });
    }

    this.executeFile = function(file) {
        //current location of test file: './data/test.sql'
        var queryString = fs.readFileSync(file).toString();
        var queriesToExecute = queryString.split('\n');
        queriesToExecute = queriesToExecute.filter(q => q.length > 0);

        var x=0;

        queriesToExecute.forEach(function(query) {
            x++;
        });
        console.log(x + " queries to execute from " + file);

        oracledb.createPool(
            poolConfig,
            function(err,pool) {
                queriesToExecute.forEach(function(query,index) {    
                    pool.getConnection(
                    function(err,connection) {
                            console.log('Executing query #' + (index+1) + ' from ' + file);
                            executeQuery(query);
                            //console.log("Successfully ran query #" + (index+1));
                        });
                });
                //pool._logStats();
        });



            /*oracledb.getConnection(oracleConfig,function(err, connection) {
                if (err) {
                    console.error(err.message);
                    return;
                } else {
                    //console.log("No connection error");
                }
                // Using the .forEach() loop here doesn't work; it results in a bunch of these errors in the console:
                // Error when releasing database connection: NJS-003: invalid connection
                // Error on commit:  Error: NJS-003: invalid connection
                //   at Error (native)
                //queriesToExecute.forEach(function(query) {
                    connection.execute(
                    query.replace(';',''),
                    {},
                    {outFormat: oracledb.OBJECT},
                    function(err, result) {
                        //console.log("Current Query: " + query);
                        if (err) {
                            console.error("Error when executing: " + query);
                            console.error("Error: " + err.message);
                            doRelease(connection);
                            return;
                        }
                        connection.commit(function(commit_err) {
                            if(commit_err) {
                                console.log('Error on commit: ', commit_err);
                            } else {
                                //console.log('No commit error');
                            }
                        });
                        //console.log("Made it to the execute statement.");
                        if(result.rows != null) {
                            console.log("Metadata: " + result.metaData);
                            console.log("Rows: " + result.rows);
                        } else {
                            //console.log("Successfully ran query: " + query);
                            console.log("Successfully ran query #" + (index+1));
                        }
                        doRelease(connection);
                    });
                //});
            });*/
        
        //return;
    };

/* The following is for an MS-SQL server...
it('tests db connection', function (done) {
        // Any method that returns a promise. Similary if your method returns a callback you can handle accordingly
        ConnectDB().then(function _onSuccess(){
            console.log("Successful connection.");
            done();
        }).catch(function _onFailure(err){
            done.fail(err);
        })
    }) 
function ConnectDB() {
    return new Promise(function (fulfill, reject) {
        var connection = new sql.ConnectionPool(config);
        connection.connect(function (err) {
            reject(err);
        });

        var request = new sql.Request(connection);
        request.query('select * from RI_RECORD', function (err, recordeset) {
            if (err) reject(err);
            else fulfill(recordeset);
        });
    });
} 
*/

};
module.exports = new SQLTools();