// LINT_TAG 5238F33702AF6A14CF5CF15E7A4F9CFBA7004F86AD96F6747F6CD20565688923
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
