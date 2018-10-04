// LINT_TAG 97D20468C6A7CF7B716DD25C42FDBAC0C0CD665CA638E789EFFAFA6236BA9CC2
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