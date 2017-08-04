'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SourceInspectionDomain {
    constructor(){
        AP.set(this,{});
        this.auditResults = [];
        this.auditListGridState = "";
        this.auditTypeListGridState = "";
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

    static factory () {
        return new SourceInspectionDomain();
    }
}

export default SourceInspectionDomain;
