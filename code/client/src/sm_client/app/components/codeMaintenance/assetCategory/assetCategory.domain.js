// LINT_TAG 207ED23202922ED9BB5CD4E79A88A1FBD26CBD8C9DB4771878CFF0AD646EDB03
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