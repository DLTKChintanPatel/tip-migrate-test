// LINT_TAG DB879BFA577A5D4AD8A6EB0FDABABB10E154FEE411595460D249DADEF5F02105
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
