'use strict';
import $log from 'hlog';

const NC = new WeakMap();
class NonconformanceDomain {
    constructor(){
        NC.set(this,{});
         this.ncResults = {};
         this.ncData = {};
         this.ncType = {};
         this.ncSerailMasterList = {}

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
        this.setNcData({});
        this.ncType = {};
        this.ncSerailMasterList = {}
    }

    setNcList(ncList) {
        this.ncResults = ncList;
    } 

    getNcList(){
        return this.ncResults;
    }

    setNcData(result){
        this.ncData = result;
    }

    getNcData(){
        return this.ncData;
    }

    setNcType(type){
        this.ncType = type;
    }

    getNcType(){
        return this.ncType;
    }

    getNcSerialMasterList(){
        this.ncSerailMasterList;
    }

    setNcSerialMasterList(list){
        this.ncSerailMasterList = list;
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