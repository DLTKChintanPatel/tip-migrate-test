// LINT_TAG C7996B25B13994C72CD314A28DFB36EA41B5253DFE26197935E0E24C67204EC5
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class SampleMethodToSampleSizeDomain {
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
        this.originalSizeGridData = [];
        this.currentSizeRecordIndex = 0;
        this.currentSelectedSizeRecord = 0;
        this.currentSampleMethodToSampleSizeGridResults = [];
        this.loadData = true;
        this.query = {};
    }

    dumpToLog () {
        $log.info( 'sampleMethodToSampleSizeDomain ', AP.get( this ) );
    }   

    static factory () {
        return new SampleMethodToSampleSizeDomain();
    }
}

export default SampleMethodToSampleSizeDomain;
