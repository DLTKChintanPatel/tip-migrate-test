// LINT_TAG 85FB59C12AC1A3B337938AA5C0778DACEC82DB305A1D774D15A8F7153B1F22D2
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
        this.currentTaskCodeGridResults = [];
        this.allAttachmentBarSettings = [];
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        this.allAttachmentBarSettings = [];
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