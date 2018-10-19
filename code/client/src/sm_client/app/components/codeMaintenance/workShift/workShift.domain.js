// LINT_TAG 76DEEBEF53D991A7BFB65E55A0D5D1EA53CF9EDB728A217E8E2DE2F74EFF9F70
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class WorkShiftDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.active = true;
        this.includeChild = false;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentWorkShiftGridResults = [];
    }

    dumpToLog () {
        $log.info( 'workShiftDomain ', AP.get( this ) );
    }

    static factory () {
        return new WorkShiftDomain();
    }
}

export default WorkShiftDomain;
