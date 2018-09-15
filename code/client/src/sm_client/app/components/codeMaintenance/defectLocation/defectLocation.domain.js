// LINT_TAG 39EB645A195B919B7A72F37EE3EBF7D853920A58D4F88BD135768834A2756D11
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DefectLocationDomain {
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
        $log.info( 'DefectLocationDomain ', AP.get( this ) );
    }   

    static factory () {
        return new DefectLocationDomain();
    }
}

export default DefectLocationDomain;