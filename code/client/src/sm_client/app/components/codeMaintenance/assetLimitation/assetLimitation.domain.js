// LINT_TAG 95DEB68E380F5471E13AB6BFCC24472A25978101EF31CD95A48CF35DDFEE3FC2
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
        this.currentSelectedRecord = [];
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