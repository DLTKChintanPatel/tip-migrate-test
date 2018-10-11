// LINT_TAG 8901667BD46233BA9A566B8404FFD575A810156171E4705B95C48931FF507233
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class customerMasterDomain {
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
        $log.info( 'customerMasterDomain ', AP.get( this ) );
    }   

    static factory () {
        return new customerMasterDomain();
    }
}

export default customerMasterDomain;