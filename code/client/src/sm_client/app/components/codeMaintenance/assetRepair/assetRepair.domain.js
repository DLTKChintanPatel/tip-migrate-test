// LINT_TAG CD12424900172E989B6BD025692D32A5E2DD12A70689851A5D529379CC917B3F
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
        $log.info( 'AssetRepairDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetRepairDomain();
    }
}

export default AssetRepairDomain;
