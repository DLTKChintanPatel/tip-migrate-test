// LINT_TAG 90CDB9214B9763307D756DC29C47B18E4BED48FD2337A7683389F0ADE9B0ED77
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
