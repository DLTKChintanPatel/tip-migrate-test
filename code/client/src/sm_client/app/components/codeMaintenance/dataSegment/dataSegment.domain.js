// LINT_TAG 1DB2EFB66E61C8790434480882C058A66A3E90382A9AF8A86AA5DB6400F2AF91
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DataSegmentDomain {
    constructor () {
        AP.set( this, {} );
        this.active = true;
        this.usingChildren = false;
        this.mapSource = [];
        this.memoMap = new Map();
        this.viewOnly = true;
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
