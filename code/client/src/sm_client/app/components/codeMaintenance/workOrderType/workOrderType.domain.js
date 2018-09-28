// LINT_TAG 6FE091C04309D943B65825C8FE53D9951A7D3424B1F000F3CA8CD6F63248C086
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