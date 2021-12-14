// LINT_TAG 5A4823AFCE29645BE3C3649F9A7FEEDF9198C89D073614EFA883C2486936D37C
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
        this.currentDispositionCodeGridResults = [];
        this.usingChildren = false;
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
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