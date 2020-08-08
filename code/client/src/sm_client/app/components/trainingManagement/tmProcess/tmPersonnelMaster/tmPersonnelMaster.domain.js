// LINT_TAG C3016953C1168C5150E4E4ACBB775156F67DB255255171FDBFA351DDB95C0305
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class tmPersonnelMasterDomain {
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
        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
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

    setCurrentModified () {
        $log.info( "setCurrentModified" );
        this.currentModified = true;
    }

    getCurrentModified () {
        return this.currentModified;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'tmPersonnelMasterDomain ', AP.get( this ) );
    }

    static factory () {
        return new tmPersonnelMasterDomain();
    }
}

export default tmPersonnelMasterDomain;
