// LINT_TAG B1F93B6AEFFCB8F3D9190DCF53A5280DB493725493E7789A63F18EE3AEB6F40B
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class viewAllocationsDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.currentSelectedRecord = {};
        this.currentRecordIndex = 0;
        this.viewAllocationsListGridData = [];
        this.viewAllocationsListGridDataResult = [];
        this.currentSelectedRecordList = [];
    }

    dumpToLog () {
        $log.info( 'viewAllocationsDomain ', AP.get( this ) );
    }

    static factory () {
        return new viewAllocationsDomain();
    }
}

export default viewAllocationsDomain;
