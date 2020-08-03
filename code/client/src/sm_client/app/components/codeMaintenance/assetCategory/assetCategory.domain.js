// LINT_TAG B9929700D310F67F52DB3BCE689F16CAE59D849C8A5D4D6300CC633F29917FA3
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
        $log.info( 'AssetCategoryDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetCategoryDomain();
    }
}

export default AssetCategoryDomain;