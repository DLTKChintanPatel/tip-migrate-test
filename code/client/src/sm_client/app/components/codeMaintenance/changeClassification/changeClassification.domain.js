// LINT_TAG EEFBA0ABEDC98DCE0378A35AFD454BE39EF68669492B8E5A431DC6E98F19A512
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class changeClassificationDomain {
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
        $log.info( 'changeClassificationDomain ', AP.get( this ) );
    }

    static factory () {
        return new changeClassificationDomain();
    }
}

export default changeClassificationDomain;