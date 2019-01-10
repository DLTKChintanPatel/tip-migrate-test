// LINT_TAG ABFADEB4315DB0DEF5644F71F34235363B3FB1D32FB18777490187CAA5FD21F6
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