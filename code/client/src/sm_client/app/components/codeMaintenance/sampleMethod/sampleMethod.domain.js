// LINT_TAG 3764A02F15A3242DAF2BD1F07E1DA4E676524B7F5C2F47FEEDAEFAEFF647E3A0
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