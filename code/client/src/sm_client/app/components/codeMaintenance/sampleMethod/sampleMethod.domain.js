// LINT_TAG 929789E5617804CFAE41631E781F266E676E73AE05D5FA72EA874DFE3755183C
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