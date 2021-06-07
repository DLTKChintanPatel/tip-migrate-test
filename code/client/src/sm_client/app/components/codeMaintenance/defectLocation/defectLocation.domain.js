// LINT_TAG 2E2D6B7E2E0134A65C68D9E4D0CAAF485055DE24C355DFB0AA80833A3B850FC4
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DefectLocationDomain {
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
        this.mapSourceGridData = [];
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
        $log.info( 'DefectLocationDomain ', AP.get( this ) );
    }

    static factory () {
        return new DefectLocationDomain();
    }
}

export default DefectLocationDomain;