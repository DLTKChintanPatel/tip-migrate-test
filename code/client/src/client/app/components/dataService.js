'use strict';
import $log from 'hlog';

class DataService{
    constructor ($q, $http, API_BASE_URL) {
        this.API_BASE_URL = API_BASE_URL;
        this.$q = $q;
    }

    getNonconformanceList() {
        $log.info("DataService::getNonconformanceList");
        var result = {
            "message": null,
            "nonconformanceList": [
              {
                  "sn": "1007-005",
                  "ncnumber": "JO00012550",
                  "ncStatus": "WD",
                  "operationCode": "INSP02",
                  "stepOrder": 10,
                  "ncDateCreat": 1412695950000,
                  "ncInspector": "jdj",
                  "ncDateCls": null,
                  "whoModified": "system",
                  "ncPn": "JDJTST01",
                  "partDesc": "JDJ Test Part 01",
                  "subOrderOrder": 1
              },
              {
                  "sn": "1007-004",
                  "ncnumber": "JO00012550",
                  "ncStatus": "WD",
                  "operationCode": "INSP02",
                  "stepOrder": 10,
                  "ncDateCreat": 1412695950000,
                  "ncInspector": "jdj",
                  "ncDateCls": null,
                  "whoModified": "system",
                  "ncPn": "JDJTST01",
                  "partDesc": "JDJ Test Part 01",
                  "subOrderOrder": 1
              },
              {
                  "sn": "1007-001",
                  "ncnumber": "JO00012550",
                  "ncStatus": "WD",
                  "operationCode": "INSP02",
                  "stepOrder": 10,
                  "ncDateCreat": 1412695950000,
                  "ncInspector": "jdj",
                  "ncDateCls": null,
                  "whoModified": "system",
                  "ncPn": "JDJTST01",
                  "partDesc": "JDJ Test Part 01",
                  "subOrderOrder": 1
              },
              {
                  "sn": "1007-002",
                  "ncnumber": "JO00012550",
                  "ncStatus": "WD",
                  "operationCode": "INSP02",
                  "stepOrder": 10,
                  "ncDateCreat": 1412695950000,
                  "ncInspector": "jdj",
                  "ncDateCls": null,
                  "whoModified": "system",
                  "ncPn": "JDJTST01",
                  "partDesc": "JDJ Test Part 01",
                  "subOrderOrder": 1
              },
              {
                  "sn": "1007-003",
                  "ncnumber": "JO00012550",
                  "ncStatus": "WD",
                  "operationCode": "INSP02",
                  "stepOrder": 10,
                  "ncDateCreat": 1412695950000,
                  "ncInspector": "jdj",
                  "ncDateCls": null,
                  "whoModified": "system",
                  "ncPn": "JDJTST01",
                  "partDesc": "JDJ Test Part 01",
                  "subOrderOrder": 1
              }
            ]
        };
        return this.$q.when(result);
    }

    getIPInspectionList() {
        $log.info("DataService::getIPInspectionList");
        return this.$q.when(72);
    }

    static factory($q, $http, API_BASE_URL) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DataService($q, $http, API_BASE_URL);
    }
}

DataService.factory.$inject = ['$q', '$http', 'API_BASE_URL'];
export default DataService;
