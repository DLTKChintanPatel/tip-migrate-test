// LINT_TAG 3DA674D67CB2E86672F2077E216C3C3ADAE1004DEEFBFB7E447A7A5D0D7FBEF4
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AuditProcessDomain {
    constructor() {
        AP.set(this, {});

        this.clearAndInitiate();

        this.locationCodes = [];
        this.fracasIdentifierList = [];
        this.factoryCodes = [];
        this.defaultContacts = [];
        this.currentAuditRecordIndex = 0;
        this.lockedSn = 0;
        this.amPwadmin = null;
        this.query = "";
        this.caRequired = false;
        this.auditCriteriaAndDetails = null;
        this.recordChanged = false;
    }

    dumpToLog() {
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        $log.info('apDomain ', AP.get(this));
    }

    clearAndInitiate() {
        this.auditResults = [];
        this.currentGridResults = [];
        this.auditListGridState = "";
        this.auditTypeListGridState = "";
        this.auditIdentificationTabParams = "";
        this.auditResultsTabParams = "";
        this.selectedListRow = null;
        this.amType = [];
        this.isFromUIConfiguration = false;
        this.mapSource = [];
        // this.isAuditReadOnly = true;
        this.auditCriteriaAndDetails = null;
        this.allAttachmentBarSettings = [];
    }

    setCurrentGridResults(results) {
        this.currentGridResults = results;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    setQuery(params) {
        this.query = params;
    }

    getQuery() {
        return this.query;
    }

    getAmPwadmin() {
        return this.amPwadmin;
    }

    setAmPwadmin(amPwadmin) {
        this.amPwadmin = amPwadmin;
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }
    setSelectedListRow(selectedListRow) {
        this.selectedListRow = selectedListRow;
    }

    setAuditList(auditList) {
        this.auditResults = auditList;
    }

    getAuditList() {
        return this.auditResults;
    }

    setAuditListState(state) {
        this.auditListGridState = state;
    }
    setAuditTypeListState(state) {
        this.auditTypeListGridState = state;
    }
    getAuditListState() {
        return this.auditListGridState;
    }
    getAuditTypeListState() {
        return this.auditTypeListGridState;
    }
    setAuditIdentificationParams(params) {
        this.auditIdentificationTabParams = params;
    }

    getAuditIdentificationParams() {
        return this.auditIdentificationTabParams;
    }

    setAuditResultsParams(params) {
        AP.set(this, params);
    }

    getAuditResultsParams() {
        return AP.get(this);
    }

    setAmType(type) {
        this.amType = type;
    }

    getAmType() {
        return this.amType;
    }

    static factory () {
        return new AuditProcessDomain();
    }
}

export default AuditProcessDomain;
