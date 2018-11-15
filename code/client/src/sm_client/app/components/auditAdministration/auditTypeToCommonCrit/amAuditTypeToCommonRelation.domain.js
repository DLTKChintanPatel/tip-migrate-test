// LINT_TAG F02A33AA91923C16B71EF2CD9D8E003F6493D1590D999096B09C60E5860F10BA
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