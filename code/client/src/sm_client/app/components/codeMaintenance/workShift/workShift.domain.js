// LINT_TAG 835540FC8EAB47BB9253A6FDDBCCAA7EA68AF1DE4DA64DB3DE67E911CC221D0E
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