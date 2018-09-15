// LINT_TAG 8E7005E7D8D7F02994A7634D551AA9389F2A04506F84FAF593B245A1D8A63672
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DispositionCodeDomain {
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
        $log.info( 'DispositionCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new DispositionCodeDomain();
    }
}

export default DispositionCodeDomain;