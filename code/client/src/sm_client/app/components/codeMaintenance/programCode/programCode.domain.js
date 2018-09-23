// LINT_TAG 328EA5A55F481941A8082DDC84E792854F69E039185CE59A9CA3347E286B6367
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProgramCodeDomain {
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
        $log.info( 'ProgramCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new ProgramCodeDomain();
    }
}

export default ProgramCodeDomain;