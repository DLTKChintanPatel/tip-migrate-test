// LINT_TAG 796B078E0132F2DD4A0EEDC99128EC0FD5D136936F942E2C618EDE49AF643F54
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class DataSegmentDomain {
    constructor () {
        AP.set( this, {} );
        this.active = true;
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
