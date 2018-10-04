// LINT_TAG 61CCFF8149F6DDFA080B1681D1EDC26C9E15D7EB24BC16AE74D4FCBEAF74C3EF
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