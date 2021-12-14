// LINT_TAG B06F66DFEFE17ED2C8901E8C4CE133FE66FFA5F9241ECC3EDF1D816FD96E8EE5
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmTrainingTypeDomain {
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
        this.deselectAll = false;
        this.usingChildren = false;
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
        $log.info( 'TmTrainingTypeDomain ', AP.get( this ) );
    }

    static factory () {
        return new TmTrainingTypeDomain();
    }
}

export default TmTrainingTypeDomain;