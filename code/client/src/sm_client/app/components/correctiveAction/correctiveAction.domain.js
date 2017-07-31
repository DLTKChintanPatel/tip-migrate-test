'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CorrectiveActionDomain {
    constructor(){
        AP.set(this,{});
         this.caResults = [];
         this.caRecords = [];
        // this.auditListGridState = "";
         this.caIdentificationTabParams = "";
        // this.auditResultsTabParams = "";
    }

    dumpToLog(){
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        $log.info('apDomain ',AP.get(this));
    }

    setCAList(caList) {
        this.caResults = caList;
    } 

    getCAList(){
        return this.caResults;
    }

    setCaRecord(result){
        this.caRecords = result;
    }

    getCaRecord(){
        return this.caRecords;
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
        return new CorrectiveActionDomain();
    }
}

export default CorrectiveActionDomain;