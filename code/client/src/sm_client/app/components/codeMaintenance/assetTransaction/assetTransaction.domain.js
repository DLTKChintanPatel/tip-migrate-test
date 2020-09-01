// LINT_TAG 990BE70522005F41B0DFEDE6CDD7FA793446B617DAAEBCEF5533486FFECC3DC4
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
        $log.info( 'AssetTransactionDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetTransactionDomain();
    }
}

export default AssetTransactionDomain;