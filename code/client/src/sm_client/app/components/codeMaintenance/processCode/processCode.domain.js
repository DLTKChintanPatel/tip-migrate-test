// LINT_TAG 7874A97872B565E4C764DEA95DF011ACB25BCE3C11088521FFB177645DB2F351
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