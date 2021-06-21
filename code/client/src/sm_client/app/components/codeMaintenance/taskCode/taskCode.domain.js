// LINT_TAG C9A150A11F67CE2E2C86A09A88C7DAD50F11A66180A2BFEE6C417C99A0DAC8E2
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