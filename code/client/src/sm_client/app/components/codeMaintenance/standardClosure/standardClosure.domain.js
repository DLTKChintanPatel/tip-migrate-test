// LINT_TAG 1B745A275A3640A958C10CC5BD574B345824EBD1FCE57AF5E13EDAFBCA5CEEB0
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