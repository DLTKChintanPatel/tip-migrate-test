// LINT_TAG 50A480436551C027C43103AF4FF7F5C9A923EA4389A32DA6887848F7614A2308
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
