// LINT_TAG 4623864D7B2860FCF04C55967F2508B80F501FEC507FB5860E65C3AFFC7A63E
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DataSegmentDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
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
