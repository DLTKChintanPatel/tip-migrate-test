// LINT_TAG 98C81709B6748DC275A3D4E2A89B0D28BEA9A41731DC547976F3F8120A69564
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AssetInventoryDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = {
            "toolOptions": "E",
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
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
        $log.info( 'AssetInventoryDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetInventoryDomain();
    }
}

export default AssetInventoryDomain;