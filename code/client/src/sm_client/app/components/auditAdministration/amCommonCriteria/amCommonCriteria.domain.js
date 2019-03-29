// LINT_TAG B30E636041CF5C6EE6A6A113F8D54089694B726F2E266749FD25294881F97AC3
'use strict';
import $log from 'hlog';

const CC = new WeakMap();
class AmCommonCriteriaDomain {
    constructor () {
        CC.set( this, {} );
        this.newQueryExecuted = false;

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;

        this.doCreateNew = false;
        this.recordChanged = false;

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
            "active":            true
        };

        this.locus = 'IP';
    }

    clear () {
        this.mapSource = [];
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.headerData = {};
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
        $log.info( 'amCommonCriteriaDomain ', CC.get( this ) );
    }

    static factory () {
        return new AmCommonCriteriaDomain();
    }
}

export default AmCommonCriteriaDomain;