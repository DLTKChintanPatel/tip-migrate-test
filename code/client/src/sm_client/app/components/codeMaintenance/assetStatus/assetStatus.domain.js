// LINT_TAG 505C76C30CEE1104F3D420887A2AEB17F49FAFBD57972BF167DA02CAB097D044
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AssetStatusDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.gridSettings = {};
        this.usingChildren = false;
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
        $log.info( 'AssetStatusDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetStatusDomain();
    }
}

export default AssetStatusDomain;