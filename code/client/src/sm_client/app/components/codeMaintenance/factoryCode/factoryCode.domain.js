// LINT_TAG C46B6C6649E589AB9200A7D75F79D99E901E68117067B9FC2534AE1ABB4FA106
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class FactoryCodeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.queryData.usingChildren = false;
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
        $log.info( 'FactoryCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new FactoryCodeDomain();
    }
}

export default FactoryCodeDomain;
