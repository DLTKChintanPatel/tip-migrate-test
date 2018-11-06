// LINT_TAG DED1BC97B9E6A607B04E07ECE627AAB78E569DC096431D98AEF753646E185DC2
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AuditTypeToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'amAuditTypeToCommonRelationDomain', AP.get( this ) );
    }

    setAuditTypeList(data){
        this.auditTypeList = data;
    }

    getAuditTypeList(){
        return this.auditTypeList
    }

    getCurrentAuditTypeCodeData(){
        return this.currentAuditTypeData 
    }

    setCurrentAuditTypeCodeData(data){
        this.currentAuditTypeData = data
    }

    getAuditTypeListForUI(){
        return this.auditTypeListForUI
    }

    setAuditTypeListForUI(data){
        this.auditTypeListForUI = data
    }

    clearAuditTypeToCommCritDomain(){
        this.auditTypeList = []
        this.currentAuditTypeData ={};
        this.currentAuditTypeRecordIndex = 0
        this.auditTypeListForUI =[]
        this.auditTypeGridState = {}
    }

    cleanDomainForAuditTypeToCommonCrit(){
        this.auditTypeList = []
        this.currentAuditTypeData ={};
        this.currentAuditTypeRecordIndex = 0
        this.auditTypeListForUI =[]
        this.auditTypeGridState = {}
    }

    static factory () {
        return new AuditTypeToCommonRelationDomain();
    }
}

export default AuditTypeToCommonRelationDomain;