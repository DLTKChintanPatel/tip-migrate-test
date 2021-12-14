// LINT_TAG 891D972775AD16D6496A4809F283C2BC7DEDD8F04505719928EA663ACD6E2E35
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