// LINT_TAG 664A0A2F0A921ECDEDF615CDC308B91EBA8B66231D4A0536E535D4E9AE5E5385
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
