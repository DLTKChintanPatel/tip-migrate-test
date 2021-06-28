// LINT_TAG 7E73FA798D746B1AFCCBD437B7B70D877133716678A26F8E3AC94ED6766A33B1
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
        //this.currentSelectedRecord = [];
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