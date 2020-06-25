// LINT_TAG C905C25CF30EE3C81D4E6DFB0B1B80ACA419B000219DDF773E540330B156CBEF
'use strict';
import $log from 'hlog';

const CC = new WeakMap();
class SpecificCalibrationDomain {
    constructor () {
        CC.set( this, {} );
        this.newQueryExecuted = false;

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;

        this.doCreateNew = false;
        this.queryData = {};
        this.mapSource = [];
        this.criteriaGridData = [];
        this.originalSelectedListRow = null;
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.headerData = {};

        this.modifiedCritRecord = null;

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
    }

    clear () {
        this.mapSource = [];
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.headerData = {};
        this.allowCopyHeader = false;
        this.doCopyHeader = false;
        this.allowCopyWizardInCurrentScreen = false;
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
        $log.info( 'specificCalibrationDomain ', CC.get( this ) );
    }

    static factory () {
        return new SpecificCalibrationDomain();
    }
}

export default SpecificCalibrationDomain;