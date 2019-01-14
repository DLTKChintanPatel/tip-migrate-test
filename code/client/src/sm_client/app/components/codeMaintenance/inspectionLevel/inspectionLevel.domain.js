// LINT_TAG 40567925E14EC995B5377F760F12AA6B97733632D9D41A3D5BFB05DDF6370FBE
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