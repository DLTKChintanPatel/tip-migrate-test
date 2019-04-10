// LINT_TAG EF039639B1AE80142D0E39AF530D49DD419574CF3DFC777F1206331023962289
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
        this.sampleMethodListData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.currentSampleMethodGridResults = [];
        this.originalSizeGridData = [];
        this.sampleMethodToSampleSizeListData = [];
        this.currentSizeRecordIndex = 0;
        this.currentSelectedSizeRecord = null;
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
