// LINT_TAG A0214056CFB5E3221A434B1906C4739DC5D21CE6B137FA9580C502678476ABDB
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