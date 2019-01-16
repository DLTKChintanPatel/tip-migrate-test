// LINT_TAG FFC06A22A6E9606BEB47599FE6BB735B55FC0570E8A25926D93675084042C623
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