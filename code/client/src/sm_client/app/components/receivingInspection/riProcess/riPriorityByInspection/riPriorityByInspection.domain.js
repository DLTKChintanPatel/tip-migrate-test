// LINT_TAG 41A45F00596BCB0CB5F1BB233940CC8CFD878D93F23A674658C7DD89A1B8B389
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
