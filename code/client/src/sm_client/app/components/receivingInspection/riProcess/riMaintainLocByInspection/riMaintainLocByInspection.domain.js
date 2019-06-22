// LINT_TAG 749F94F9F46E4F585033834D8829F1EF4243D55314CB1DC04A79516F6A2B9CD2
'use strict';
import $log from 'hlog';

const AP = new WeakMap();
class RiMaintainLocByInspectionDomain {
    constructor () {
        AP.set( this, {} );
        this.mapSource = [];
        this.memoMap = new Map();
        this.query = {};
        this.saveDataDisable = true;
        this.dataLoading = false;
        this.riMaintainLocByInspectionGridData = [];
    }

    clear () {
        this.query = {};
        this.saveDataDisable = true;
        this.dataLoading = false;
        this.riMaintainLocByInspectionGridData = [];
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'riMaintainLocByInspectionDomain ', AP.get( this ) );
    }   

    static factory () {
        return new RiMaintainLocByInspectionDomain();
    }
}

export default RiMaintainLocByInspectionDomain;
