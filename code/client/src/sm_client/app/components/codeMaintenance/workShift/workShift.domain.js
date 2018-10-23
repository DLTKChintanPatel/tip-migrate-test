// LINT_TAG FFB587403CD726498D1E80062E83E6100F962A181C309BFAA92336A770F9644F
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
