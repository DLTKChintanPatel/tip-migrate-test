// LINT_TAG 2693FBC24424C6EB0194DB7561D7C2A423ADC289B8EDDD57CFDCA69382A6B25A
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DmHeaderPageDomain {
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
        $log.info( 'DmHeaderPageDomain ', AP.get( this ) );
    }   

    static factory () {
        return new DmHeaderPageDomain();
    }
}

export default DmHeaderPageDomain;