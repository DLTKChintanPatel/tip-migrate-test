// LINT_TAG 348137C204D11840AC18B0B08837B337C2772745B08E24E1C1D543C35D57A691
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TmRoomSetupDomain {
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
        $log.info( 'TmRoomSetupDomain ', AP.get( this ) );
    }

    static factory () {
        return new TmRoomSetupDomain();
    }
}

export default TmRoomSetupDomain;