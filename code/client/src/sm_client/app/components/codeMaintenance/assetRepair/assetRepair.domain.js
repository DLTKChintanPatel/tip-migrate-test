// LINT_TAG EFCA88FA356A479A7F9D728DDA51BA8B7E2DB75AD2461574E7AB9B978E528458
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
        this.currentGridResults = [];
        this.repairCodeListFormatted = {};
        this.viewOnly = true;
        this.gtSetup = {};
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
