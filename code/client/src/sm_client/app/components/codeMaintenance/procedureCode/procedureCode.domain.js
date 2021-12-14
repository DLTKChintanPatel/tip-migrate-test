// LINT_TAG BE68153848EA156A3E44237C1DB64F76D0D82919E639363A8D326B2CF35E6E40
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProcedureCodeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gridSettings = {};
        this.routingListGridData = [];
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
        $log.info( 'ProcedureCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new ProcedureCodeDomain();
    }
}

export default ProcedureCodeDomain;