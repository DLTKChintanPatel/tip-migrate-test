// LINT_TAG D683CBD90339BDC925145E6B1C36940C263B248A869960895DB413C6E198262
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
