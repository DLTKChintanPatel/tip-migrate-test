// LINT_TAG 13C4600B13B3B107A68E6C866F4AAA96E95DC62BA20D1191BF485FAA5DB0AC86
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
        $log.info( 'AssetInventoryDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetInventoryDomain();
    }
}

export default AssetInventoryDomain;