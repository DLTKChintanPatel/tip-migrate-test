// LINT_TAG 47AF234CC9F05797D87E153FF13C81BBD655A1363A18490D7BC757CD2B7EA2C9
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AssetLimitationDomain {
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
        if (!this.originalGridData) {
            this.originalGridData = [];
        }
        if (!this.currentGridResults) {
            this.currentGridResults = [];
        }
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
        $log.info( 'AssetLimitationDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetLimitationDomain();
    }
}

export default AssetLimitationDomain;