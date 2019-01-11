// LINT_TAG 370988AD2E49F5207CBFB959EC5A825C4FB403F3A7512800AE08FCE5DF286F92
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