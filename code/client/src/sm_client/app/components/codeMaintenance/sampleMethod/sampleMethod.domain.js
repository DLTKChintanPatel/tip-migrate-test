// LINT_TAG 231599AEDE6C11DC7C4823674C34CBE128CD535A86353A4856F1F3E831ED5108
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