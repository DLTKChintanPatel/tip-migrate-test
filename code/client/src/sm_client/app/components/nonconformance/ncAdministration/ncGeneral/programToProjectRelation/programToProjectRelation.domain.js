// LINT_TAG AA35FF442C8C97CF7F56C730AB415C605C9F7F6B897B18397D5F1875FE4CE789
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
