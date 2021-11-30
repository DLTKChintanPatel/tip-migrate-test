// LINT_TAG 6AE611272A6BDCBC050F05349F24D9294B81ABF22D9405D4C6440593C4E1E975
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AssetCriticalitycodeDomain {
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
        $log.info( 'AssetCriticalitycodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetCriticalitycodeDomain();
    }
}

export default AssetCriticalitycodeDomain;