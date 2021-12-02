// LINT_TAG 7847B1F6A22B1FBDEC852919F4057FEB8B4FE2E1A4621E7F282DBD1FFE04373A
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class processToDefectRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.processList = [];
        this.selectedProcess = null;
        this.gridSettings = {};
        this.processListGridData = [];
        this.selectedProcessIndex = -1;
        this.usingChildren = false;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'processToDefectRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new processToDefectRelationDomain();
    }
}

export default processToDefectRelationDomain;