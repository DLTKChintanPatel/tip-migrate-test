// LINT_TAG FCDC5CDFAA892FE4405B8CFF251437E1DA7E546E2A0678B5EFC081AB5C559490
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class StandardDispositionDomain {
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
        $log.info( 'StandardDispositionDomain ', AP.get( this ) );
    }   

    static factory () {
        return new StandardDispositionDomain();
    }
}

export default StandardDispositionDomain;