// LINT_TAG D68025B9FF2B466BC2368F61B29CA415A4CD7A0A54EAE6B8D443BEEE0D219569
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