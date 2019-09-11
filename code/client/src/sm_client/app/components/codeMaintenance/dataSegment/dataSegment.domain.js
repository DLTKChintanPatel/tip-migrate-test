// LINT_TAG 32F17EA460370C466335A9363006496DB3C519A6E5DD9AE990A105B5D5139E18
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DataSegmentDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.dataSegmentGridData = [];
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'dataSegmentDomain ', AP.get( this ) );
    }   

    static factory () {
        return new DataSegmentDomain();
    }
}

export default DataSegmentDomain;