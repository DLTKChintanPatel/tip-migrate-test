// LINT_TAG 6EE93940CE19FF56091B41A5B96D5A716A4DBA4CDB6251C6CA3CC4C937A1BF81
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
        this.deselectAll = false;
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