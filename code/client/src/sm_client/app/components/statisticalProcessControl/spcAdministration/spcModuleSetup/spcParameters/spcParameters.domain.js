// LINT_TAG 7FEB8B4DFE77C92CC5866BA51E59D2DB51721AD228170A307AAD324F175A4B57
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SpcParametersCodeDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set( this, {} );
        this.creatingNewRecord = false;
        this.currentSelectedRecord = {};
        this.currentRecordIndex = -1;
        this.originalGridData = [];
        this.gridDataResults = [];
        this.readOnly = false;
        this.gridSettings = {};
        this.mapSourceGridData = [];
    }

    dumpToLog () {
        $log.info( 'spcParametersCodeDomain ', AP.get( this ) );
    }

    static factory () {
        return new SpcParametersCodeDomain();
    }
}

export default SpcParametersCodeDomain;