// LINT_TAG 11256B11D892FB0813B20B6B37DBEC9DFDE6CF070FBA0799099F2083FE65F565
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AssetRepairDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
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
        $log.info( 'AssetRepairDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetRepairDomain();
    }
}

export default AssetRepairDomain;