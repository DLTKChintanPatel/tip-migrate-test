// LINT_TAG 63E0744AD4AAB77C5FF47971B2212D28EB913354374D18B2D66BBC89219225B8
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class InspectionLevelDomain {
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
        this.currentInspectionLevelGridResults = [];
        this.loadData = true;
    }

    dumpToLog () {
        $log.info( 'inspectionLevelDomain ', AP.get( this ) );
    }   

    static factory () {
        return new InspectionLevelDomain();
    }
}

export default InspectionLevelDomain;