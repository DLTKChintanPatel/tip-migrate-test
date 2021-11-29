// LINT_TAG B98435B0462C36B26591F71FF383B3B4BAD45FFC6F51D613E54C19BB67C2D27E
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AssetCategoryDomain {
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
        $log.info( 'AssetCategoryDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetCategoryDomain();
    }
}

export default AssetCategoryDomain;