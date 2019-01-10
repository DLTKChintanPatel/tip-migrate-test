// LINT_TAG 2119181DAB07D04CFE1416CEF67ACC2EC4E402CBE7468DA8FE2E2970EB1E0B09
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SampleMethodDomain {
    constructor () {
        this.clear();
    }

    clear () {
        AP.set(this, {});
        this.active = true;
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.currentSampleMethodGridResults = [];
        this.loadData = true;
    }

    dumpToLog () {
        $log.info( 'sampleMethodDomain ', AP.get( this ) );
    }   

    static factory () {
        return new SampleMethodDomain();
    }
}

export default SampleMethodDomain;