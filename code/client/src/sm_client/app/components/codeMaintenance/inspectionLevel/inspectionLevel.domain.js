// LINT_TAG A8CEB67299E8A48728BE3398B230D2AD118BE17453EC407663DB5515F4CC33BA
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