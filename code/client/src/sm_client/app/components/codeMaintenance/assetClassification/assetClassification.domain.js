// LINT_TAG 57412231B531BB5CA28776D0C6231C7D2CFDA42062204A15C1E18AFF4BCC2F43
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
        $log.info( 'AssetClassificationDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetClassificationDomain();
    }
}

export default AssetClassificationDomain;