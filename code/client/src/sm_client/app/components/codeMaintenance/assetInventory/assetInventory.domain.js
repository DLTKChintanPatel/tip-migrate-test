// LINT_TAG E430E4B426973E380E4C57F1ED6D8D08DF469BD9FA25E323B43E41E13A3122F2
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