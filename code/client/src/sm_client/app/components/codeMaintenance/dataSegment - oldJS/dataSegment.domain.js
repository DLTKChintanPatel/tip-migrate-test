// LINT_TAG B1EA455191807AF53706829DA9FC2DDA5CCFA5EF49D0CE544B88EF7BD0A3610B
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
