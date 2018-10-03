// LINT_TAG D8E70693893E76FBF69121491D311766A58ED7A9EED8D701F71BC3B0F50CEC32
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