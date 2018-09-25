// LINT_TAG 7693906D10062B46F01DE521A4C8A965E54C08214628442E4D4E82C9B8A056F9
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class WorkOrderTypeDomain {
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
        $log.info( 'WorkOrderTypeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new WorkOrderTypeDomain();
    }
}

export default WorkOrderTypeDomain;