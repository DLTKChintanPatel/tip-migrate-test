// LINT_TAG 6A029E918A5BC05E31C1F6D205D9ACFD3383B5BD8965B4B65427CB7BA4E7E1F0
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