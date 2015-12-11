'use strict';
import $log from 'hlog';

const HTTP = new WeakMap();
const Q = new WeakMap();
const USER = new WeakMap();

class DataService{
    constructor ($q, $http, restService) {
        this.API_BASE_URL = restService.getUrl();
        Q.set(this,$q);
        HTTP.set(this,$http);
    }

    /* FOR DUMMY */
    getHttp(){
        return HTTP.get(this);
    }

    setUser(user){
        USER.set(this,user);
    }

    getUser(){
        return USER.get(this);
    }

    getNonConformanceReassignPersonOrApprovalGroup(queryData){
        //url:findPersonOrApprGrp
        $log.info('DataService::getNonConformanceReassignPersonOrApprovalGroup.. sending: ',queryData);
        let url = this.API_BASE_URL+'findPersonOrApprGrp';
        return HTTP.get(this).put(url, queryData);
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
    return Q.get(this).when(result);
    }



    getIPInspectionList() {
        $log.info("DataService::getIPInspectionList");
        return Q.get(this).when(72);
    }

    login(loginId){
        let url = this.API_BASE_URL+'iframe/login';
        return HTTP.get(this).put(url, {loginId: loginId});
    }

    static factory($q, $http, restService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DataService($q, $http, restService);
    }
}

DataService.factory.$inject = ['$q', '$http', 'restService'];
export default DataService;
