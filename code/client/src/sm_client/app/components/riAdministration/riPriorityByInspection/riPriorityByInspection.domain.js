// LINT_TAG 8067ADF53339E73DD8E2CCE4173708B1C766DEC7DC54F429B0F348DEA8F4A49A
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
        this.riPriorityByInspectionGridData = [];
    }

    clear () {
        this.query = {};
        this.saveDataDisable = true;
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
