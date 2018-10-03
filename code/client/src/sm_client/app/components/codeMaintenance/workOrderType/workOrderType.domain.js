// LINT_TAG 62C374FF2F6489A66C1C7DF4D4A5D15792BB11CC7BA552C7AF40A2915770C884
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