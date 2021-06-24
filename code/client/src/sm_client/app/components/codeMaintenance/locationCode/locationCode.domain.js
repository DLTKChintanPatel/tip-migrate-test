// LINT_TAG 7124D172B118D74B8922BF0E050348F9A2F966FED02E523304FA3C2448935A9E
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class locationCodeDomain {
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
        $log.info( 'locationCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new locationCodeDomain();
    }
}

export default locationCodeDomain;
