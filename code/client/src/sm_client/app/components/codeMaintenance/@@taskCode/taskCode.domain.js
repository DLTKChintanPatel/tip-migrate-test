// LINT_TAG EC2056A64367E8FBC41C6F55F0ACFB4EC5C42E31026B7E16D635CC9FBB6A354C
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class TaskCodeDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.includeChild = false;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentTaskCodeGridResults = [];
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'taskCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new TaskCodeDomain();
    }
}

export default TaskCodeDomain;
