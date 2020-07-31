// LINT_TAG FB6CCA78D93A2168277B7038143441F03C8C470D3E9FBF089BC28AEB5A29EDB0
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AssetClassificationDomain {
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
        $log.info( 'AssetClassificationDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetClassificationDomain();
    }
}

export default AssetClassificationDomain;