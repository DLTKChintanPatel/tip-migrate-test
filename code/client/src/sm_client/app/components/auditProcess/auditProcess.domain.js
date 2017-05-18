'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AuditProcessDomain {
    constructor(){
        AP.set(this,{});
        this.auditResults = [];
        this.auditListGridState = "";
        this.auditIdentificationTabParams = "";
        this.auditResultsTabParams = "";
    }

    dumpToLog(){
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        $log.info('apDomain ',AP.get(this));
    }

    setAuditList(auditList) {
        this.auditResults = auditList;
    } 

    getAuditList(){
        return this.auditResults;
    }

    setAuditListState(state) {
        this.auditListGridState = state;
    } 

    getAuditListState(){
        return this.auditListGridState;
    }

    setAuditIdentificationParams(params) {
        this.auditIdentificationTabParams = params;
    } 

    getAuditIdentificationParams(){
        return this.auditIdentificationTabParams;
    }

    setAuditResultsParams(params) {
        AP.set(this, params);
    } 

    getAuditResultsParams(){
        return AP.get(this);
    }

    static factory () {
        return new AuditProcessDomain();
    }
}

export default AuditProcessDomain;
