// LINT_TAG 62F79A94C86B09BE0B465C7B97A5ED4919C11C99FBE1B8C13CB6016DE842D4BC
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProcessCodeDomain {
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
        $log.info( 'ProcessCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new ProcessCodeDomain();
    }
}

export default ProcessCodeDomain;