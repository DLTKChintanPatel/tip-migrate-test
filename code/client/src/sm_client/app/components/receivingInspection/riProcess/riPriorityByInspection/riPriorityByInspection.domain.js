// LINT_TAG 99548B286F79F18AAD9457A8C6E989E4F405831E233B8C55F24C796B0AFA9B36
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiPriorityByInspectionDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.query = {};
        this.saveDataDisable = true;
        this.dataLoading = false;
        this.riPriorityByInspectionGridData = [];
    }

    clear () {
        this.query = {};
        this.saveDataDisable = true;
        this.dataLoading = false;
        this.riPriorityByInspectionGridData = [];
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'riPriorityByInspectionDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiPriorityByInspectionDomain();
    }
}

export default RiPriorityByInspectionDomain;
