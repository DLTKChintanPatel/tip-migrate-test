// LINT_TAG FA2F29C9AA627DA758A4C2040660025AEB7999682D4E2063348D9B875099BB31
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