// LINT_TAG CFD4531C8745075B7D2BE58305CA936336E028114BBD736790B46DE50D6C5036
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DesignAuthorityDomain {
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
        $log.info( 'DesignAuthorityDomain ', AP.get( this ) );
    }

    static factory () {
        return new DesignAuthorityDomain();
    }
}

export default DesignAuthorityDomain;