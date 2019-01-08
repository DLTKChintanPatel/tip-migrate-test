// LINT_TAG 361DAC4CE30EA46136F3D839A2ED8B49C3AE63DB1F32A19338D95A1BA3BD2139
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
    }

    createRecord(){
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited(){
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel(){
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