// LINT_TAG BD76E99A82943647BA8F9B049E1AB85C22EEE0AA4F97841F66DED4F1A89EA026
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
