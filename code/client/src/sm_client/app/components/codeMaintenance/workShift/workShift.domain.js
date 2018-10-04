// LINT_TAG 2A240AE6152D1897ABC9C11DAB4688E81554942BDDB28808E6FB3EBFF6EAB8BC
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
    }

    dumpToLog () {
        $log.info( 'workShiftDomain ', AP.get( this ) );
    }   

    static factory () {
        return new WorkShiftDomain();
    }
}

export default WorkShiftDomain;