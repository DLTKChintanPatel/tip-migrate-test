// LINT_TAG 1F3DDBFA4F31146BEADF40B67922436987BB285F4D99865B9DAB45E03EE62D3F
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class programToProjectRelationDomain {
    constructor() {
        this.clear();
        this.screenIsViewOnly = false;
        this.contractList = {};
        this.programList = [];
        this.programListGridData = [];
        this.gridSettings = {};
        this.selectedProgramIndex = -1;
        this.selectedProgram = null;
        this.usingChildren = false;
    }

    clear () {
        AP.set( this, {} );
    }

    dumpToLog () {
        $log.info( 'programToProjectRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new programToProjectRelationDomain();
    }
}

export default programToProjectRelationDomain;
