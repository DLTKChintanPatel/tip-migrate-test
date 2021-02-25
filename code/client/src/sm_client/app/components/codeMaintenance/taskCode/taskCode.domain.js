// LINT_TAG E77C5658E242DC876D3F17E78AC831784E59092E6DD61C71C1788A46BEDC7C9F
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