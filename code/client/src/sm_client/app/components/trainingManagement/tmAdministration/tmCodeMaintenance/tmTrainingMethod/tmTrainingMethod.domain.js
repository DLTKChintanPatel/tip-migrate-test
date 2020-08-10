// LINT_TAG C0697BB41E25E713FE800B95BA59D5BB3501292FF430F11F0F5A32D5FF35A7DC
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmTrainingMethodDomain {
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
        $log.info( 'TmTrainingMethodDomain ', AP.get( this ) );
    }

    static factory () {
        return new TmTrainingMethodDomain();
    }
}

export default TmTrainingMethodDomain;