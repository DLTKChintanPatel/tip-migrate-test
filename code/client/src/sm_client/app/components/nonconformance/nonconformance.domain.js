'use strict';
import $log from 'hlog';

const NC = new WeakMap();
class NonconformanceDomain {
    constructor(){
        NC.set(this,{});
         this.ncResults = [];
         this.ncRecords = [];
         this.ncType = {};
        // this.auditListGridState = "";
         this.ncIdentificationTabParams = "";
        // this.auditResultsTabParams = "";
    }

    dumpToLog(){
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        $log.info('ncDomain ',NC.get(this));
    }

    clear() {
        NC.set(this, {});
        this.setNcList({});
        this.setNcRecord({});
        this.ncType = {};
    }

    setNcList(ncList) {
        this.ncResults = ncList;
    } 

    getNcList(){
        return this.ncResults;
    }

    setNcRecord(result){
        this.ncRecords = result;
    }

    getNcRecord(){
        return this.ncRecords;
    }

    setNcType(type){
        this.ncType = type;
    }

    getNcRecord(){
        return this.ncType;
    }

    // setAuditListState(state) {
    //     this.auditListGridState = state;
    // } 

    // getAuditListState(){
    //     return this.auditListGridState;
    // }

    // setAuditIdentificationParams(params) {
    //     this.auditIdentificationTabParams = params;
    // } 

    // getAuditIdentificationParams(){
    //     return this.auditIdentificationTabParams;
    // }

    // setAuditResultsParams(params) {
    //     AP.set(this, params);
    // } 

    // getAuditResultsParams(){
    //     return AP.get(this);
    // }

    static factory () {
        return new NonconformanceDomain();
    }
}

export default NonconformanceDomain;