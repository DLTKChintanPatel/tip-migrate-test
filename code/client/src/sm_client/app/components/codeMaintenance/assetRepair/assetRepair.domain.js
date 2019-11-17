// LINT_TAG 60CE23294B45F70209358A44006B5AF2BEC88DDF2B2B24353A533D51699AAE3F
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
        this.repairCodeListFormatted = {};
        this.viewOnly = true;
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