// LINT_TAG 8C0CECF47D6A59119720ED1AA5A91055355825E15B4F60CDB1023ABB096BBFE6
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