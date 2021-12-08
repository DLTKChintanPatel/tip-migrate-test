// LINT_TAG 760105FA64A99F9AA1BCE801F73437F38A96101233F5179CFE256C8FCC4AA77B
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AuditTypeToCommonRelationDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.usingChildren = false;
        this.auditTypeList = [];
        this.currentAuditTypeData = {};
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'amAuditTypeToCommonRelationDomain', AP.get( this ) );
    }

    setAuditTypeList(data) {
        this.auditTypeList = data;
    }

    getAuditTypeList() {
        return this.auditTypeList;
    }

    getCurrentAuditTypeCodeData() {
        return this.currentAuditTypeData;
    }

    setCurrentAuditTypeCodeData(data) {
        this.currentRecordIndex = this.auditTypeListForUI.findIndex(audit => audit.auditTypeCode === data.auditTypeCode);
        this.currentAuditTypeData = data;
    }

    getAuditTypeListForUI() {
        return this.auditTypeListForUI;
    }

    setAuditTypeListForUI(data) {
        this.auditTypeListForUI = data;
    }

    clearAuditTypeToCommCritDomain() {
        this.auditTypeList = [];
        this.currentAuditTypeData = {};
        this.currentAuditTypeRecordIndex = 0;
        this.auditTypeListForUI = [];
        this.auditTypeGridState = {};
    }

    static factory () {
        return new AuditTypeToCommonRelationDomain();
    }
}

export default AuditTypeToCommonRelationDomain;