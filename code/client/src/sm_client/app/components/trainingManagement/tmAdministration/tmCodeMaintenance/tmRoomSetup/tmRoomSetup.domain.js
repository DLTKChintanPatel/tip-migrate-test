// LINT_TAG 3FA3061DE165F83881E0CD225441A5402C886A9B906512CF9EF4AC0271334106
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