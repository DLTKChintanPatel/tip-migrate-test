// LINT_TAG 7792E9A58E3FF626A2DC08B4B625D325CB928D11DAD6E494A8282E8D8E7941A1
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class ProgramCodeDomain {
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
        $log.info( 'ProgramCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new ProgramCodeDomain();
    }
}

export default ProgramCodeDomain;