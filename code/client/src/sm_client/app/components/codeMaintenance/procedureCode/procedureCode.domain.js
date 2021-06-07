// LINT_TAG 968CA5B88F8BDF47C741812909E9AE49CF9F81EC213A34903F5166AA66E8DF1E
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