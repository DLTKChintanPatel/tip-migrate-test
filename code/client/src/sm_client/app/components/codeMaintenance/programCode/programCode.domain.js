// LINT_TAG 8B43ACF37FADD2D5AF48696EB97D313B63016C3B8F4317E20DFB4B08A2FD9B54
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