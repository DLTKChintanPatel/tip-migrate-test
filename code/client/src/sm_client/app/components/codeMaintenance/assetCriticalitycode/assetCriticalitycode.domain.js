// LINT_TAG F5268A159D2CE4DF5422014635E10BA7275C16C3FAE3659B93C0A36B71376EE5
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class AssetCriticalitycodeDomain {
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
        this.deleteOrReactivateDataFinished = false;
        //this.currentSelectedRecord = [];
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
        $log.info( 'AssetCriticalitycodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new AssetCriticalitycodeDomain();
    }
}

export default AssetCriticalitycodeDomain;