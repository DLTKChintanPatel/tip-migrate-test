// LINT_TAG 203E49B17E9052C68982FA4A3488125CC38BCEDAF340C6F76FEB0CA524A2C1E2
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
        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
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
