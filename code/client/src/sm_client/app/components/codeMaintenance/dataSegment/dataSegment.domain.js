// LINT_TAG 6818501BACC1A8B036A68804769B2F342251E88E30F5306298478C946A515102
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DataSegmentDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.dataSegmentGridData = [];
        this.retrievalMethods = [
            {
                "method": "Entry"
            },
            {
                "method": "Formula"
            },
            {
                "method": "Polling"
            },
            {
                "method": "Static"
            },
            {
                "method": "Text"
            }
        ];
        this.customDataCalcGridData = [];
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
