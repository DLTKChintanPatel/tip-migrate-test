// LINT_TAG 7E8B6DA67A080E26D21C0B90250FE1C365853468E035733E3CFC4C45AAC5EBB3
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