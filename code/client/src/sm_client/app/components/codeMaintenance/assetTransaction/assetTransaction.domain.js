// LINT_TAG D56A2BC4795B2762BCEE913785E3DE4A4A214778FF372C2623FB14B9419647E3
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AssetTransactionDomain {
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
        $log.info( 'AssetTransactionDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetTransactionDomain();
    }
}

export default AssetTransactionDomain;