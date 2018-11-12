// LINT_TAG DB5D12C64C4B653661441C1995388292C0A0E67DF412EF47777BAC096F637EF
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
        this.currentRecordIndex = this.auditTypeListForUI.findIndex(audit => audit.auditTypeCode === data.auditTypeCode);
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

    static factory () {
        return new AuditTypeToCommonRelationDomain();
    }
}

export default AuditTypeToCommonRelationDomain;