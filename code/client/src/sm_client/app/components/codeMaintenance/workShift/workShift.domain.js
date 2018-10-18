// LINT_TAG 3A048965E3A80B8B1AFA98B1765D694B7EC563A114D6C3F62E58C995E8EC8B0D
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
