// LINT_TAG 913AD5FDD8745D453799347C2CCA72DB80D2FE0B945DB9DF5DABAA69FC250960
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CorrectiveActionCodeDomain {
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
        $log.info( 'CorrectiveActionCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CorrectiveActionCodeDomain();
    }
}

export default CorrectiveActionCodeDomain;