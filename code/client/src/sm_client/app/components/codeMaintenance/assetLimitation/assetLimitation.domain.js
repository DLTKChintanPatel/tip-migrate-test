// LINT_TAG CB3D9463FA17C374B64B7886DE6E3998FC691F112083E80F2F5A5ADE48C4F340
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
        this.currentSelectedRecord = [];
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
        if (!this.originalGridData) {
            this.originalGridData = [];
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