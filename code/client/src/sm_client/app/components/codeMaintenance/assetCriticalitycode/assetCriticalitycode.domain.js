// LINT_TAG 697A1CF244E9B45E8B6BA405F37500669F53EAFACF93A08F3CD52614DE03F922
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