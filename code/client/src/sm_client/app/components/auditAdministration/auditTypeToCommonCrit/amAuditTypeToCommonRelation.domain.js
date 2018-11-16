// LINT_TAG 4A98BFEA090B745F9055F41A763288903A29921112D8F31D32191A80D2E1FBB6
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