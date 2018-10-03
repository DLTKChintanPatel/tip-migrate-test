// LINT_TAG 91BF796BB9366A01742275F60999658FA76F4A78947AC561E4CFC1774966C4A3
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class StandardClosureDomain {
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
        $log.info( 'StandardClosureDomain ', AP.get( this ) );
    }   

    static factory () {
        return new StandardClosureDomain();
    }
}

export default StandardClosureDomain;