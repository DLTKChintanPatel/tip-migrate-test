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

    doPut(api, queryData){
        let url = this.API_BASE_URL + api;
        let queryJson = angular.toJson(queryData);

        $log.info('DataService::doPut to: ', url);
        $log.info('DataService::doPut parms: ', queryData);
        
        return HTTP.get(this).put(url, queryJson);
        /*
        var promise = HTTP.get(this).put(url, queryData).then( result => {


            if(!angular.isObject(result) || !angular.isDefined(result.message)
            || angular.equals(result.message,'Service failed due to unexpected exception.')){
                throw 'Error executing put '+url+' with parameters '+angular.fromJson(queryData)+', ERROR: ',angular.fromJson(result);
            }

            //return the result that will get picked up in the callers "then"
            return result;
        });

        //return the promise
        return promise;
    */
    }

    getMemo(qryParms){
        return this.doPut('memo',qryParms);
    }

    getNonConformanceReassignPersonOrApprovalGroup(queryData){
        return this.doPut('findPersonOrApprGrp', queryData);
    }

    getIpInspectionListing () {
        return this.doPut('IPInspectionListing',this.getUser().getUserData());
    }

    getTcListing () {
        return this.doPut('getTraceableConfigurationList',this.getUser().getUserData());
    }

    getIpInspectionDetails (qryParms) {
        return this.doPut('IPInspection',qryParms);
    }

    getTcDetail (qryParms) {
        return this.doPut('traceableConfiguration/get',qryParms);
    }

    getIpInspectionDetailsMemo(qryParms){
        return this.doPut('IPInspection/memotext',qryParms);
    }

    getIpStandardRemarkData(){
        let params = {
            businessUnit : this.getUser().getUserData()['businessUnit'],
            masterBusinessUnit: this.getUser().getUserData()['masterBusinessUnit']
        }

        return this.doPut('getStandardRemarks',params);
    }

    getIpStandardRemarkMemo(qryParms){
        qryParms['businessUnit']=this.getUser().getUserData()['businessUnit'];

        return this.doPut('memo',qryParms);
    }

    login(loginId){
        return this.doPut('iframe/login',{loginId:loginId});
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

    static factory($q, $http, restService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DataService($q, $http, restService);
    }
}

DataService.factory.$inject = ['$q', '$http', 'restService'];
export default DataService;
