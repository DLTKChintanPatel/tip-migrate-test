// LINT_TAG C89E4116F9DC6720145B27DD6FEBB6C1728A51E42643E0001B8C4E2D352C5605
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