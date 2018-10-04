// LINT_TAG 6CBE89594192C051DB5AC9AE9823ACF936B4767C39BF05146BCA79E84E35A3A8
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TaskCodeDomain {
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
        $log.info( 'TaskCodeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new TaskCodeDomain();
    }
}

export default TaskCodeDomain;