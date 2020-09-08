// LINT_TAG 6D5EC63E9635D8EDF826F73F1E8B9468C034DA1199F6CC042C9AE0AEE38C9CEF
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