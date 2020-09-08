// LINT_TAG 53BC208F81821A1F676724737D744263B4AFA4DE007E74EDAABD04CC9EF76210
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