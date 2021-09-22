
// LINT_TAG 20EDD00F5213FA2CABE963E7826059FEBEB5FE34553F2185209B2E446AF7DC7F
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DefectCodeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gridSettings = {};
        this.gridDataResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'DefectCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new DefectCodeDomain();
    }
}

export default DefectCodeDomain;