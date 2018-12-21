// LINT_TAG D238F6EEAF76F914E3996BCE2A5987A67A26ECEE668B6778FA48CDDC32CEDBA0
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
        $log.info( 'ProcedureCodeDomain ', AP.get( this ) );
    }  

    static factory () {
        return new ProcedureCodeDomain();
    }
}

export default ProcedureCodeDomain;