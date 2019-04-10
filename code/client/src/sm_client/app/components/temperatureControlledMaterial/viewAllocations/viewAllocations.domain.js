// LINT_TAG 23653CC039EFC27B3A9D81C728017138D9606E7DDB7BF363E761DE62A66E3B8E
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
        this.addCol = {showLine: {'val': true, 'display': 'ACTIVE'}};
        this.viewAllocationsListGridData = [];
        this.viewAllocationsListGridDataResult = [];
    }

    dumpToLog () {
        $log.info( 'viewAllocationsDomain ', AP.get( this ) );
    }

    static factory () {
        return new viewAllocationsDomain();
    }
}

export default viewAllocationsDomain;
