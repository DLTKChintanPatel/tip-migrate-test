// LINT_TAG 4021B21729B952FE1ABE296F6C7AF0ADD67E70B6823942C874491421C230874E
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