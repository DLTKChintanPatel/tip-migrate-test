// LINT_TAG 2CEBDE0EBD265E5F59192CE841C188ACF07C4F6606C1D163B5B856FD4AAE4970
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class CauseCodeDomain {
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
        $log.info( 'causeCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new CauseCodeDomain();
    }
}

export default CauseCodeDomain;