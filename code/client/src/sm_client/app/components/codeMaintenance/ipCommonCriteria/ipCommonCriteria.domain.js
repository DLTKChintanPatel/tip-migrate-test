// LINT_TAG 335E94DC6CB28DCE157FA09D4374EAAB2FD7C5D4F69C5B85B0B28C1BA4E04704
'use strict';
import $log from 'hlog';

const CC = new WeakMap();
class IpCommonCriteriaDomain {
    constructor () {
        CC.set( this, {} );
        this.newQueryExecuted = false;

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;

        this.doCreateNew = false;

        this.mapSource = [];
        this.criteriaGridData = [];
        this.originalSelectedListRow = null;
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.headerData = {};

        this.modifiedCritRecord = null;

        this.ipSetup = null;

        this.query = {
            "critCode":          null,
            "skillLevel":        null,
            "defectLocation":    null,
            "referenceLocation": null,
            "critDate":          null,
            "whoModified":       null,
            "critStatus":        null,
            "revisionRequired":  undefined,
            "active":            false
        };

        this.locus = 'IP';
        this.segmentRecord = {};
        this.customDataEdited = false;
        this.allAttachmentBarSettings = [];
        this.usingChildren = false;
    }

    clear () {
        this.mapSource = [];
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.headerData = {};
        this.segmentRecord = {};
        this.customDataEdited = false;
        this.allAttachmentBarSettings = [];
        this.usingChildren = false;
    }

    getSelectedListRow () {
        return this.selectedListRow;
    }

    setSelectedListRow ( selectedListRow ) {
        this.selectedListRow = selectedListRow;
    }

    getCurrentGridResults () {
        return this.currentGridResults;
    }

    setCurrentGridResults ( data ) {
        this.currentGridResults = data;
    }

    dumpToLog () {
        $log.info( 'ipCommonCriteriaDomain ', CC.get( this ) );
    }

    static factory () {
        return new IpCommonCriteriaDomain();
    }
}

export default IpCommonCriteriaDomain;