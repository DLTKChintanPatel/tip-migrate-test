// LINT_TAG CB8534D70F3AA2C1FEB6664C2649E2133D74F7A7A8FFC343CE80D6D4BB1E4747
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class dmDepartmentToApprovalRelationDomain {
    constructor() {
        AP.set( this, {} );
        this.clear();
    }

    clear () {
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.currentGridResults = [];
        this.currentRelationGridResults = [];
        this.currentSelectedRelation = {};
        this.originalRelationData = {};
        this.queryData.usingChildren = false;
    }

    dumpToLog () {
        $log.info( 'dmDepartmentToApprovalRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new dmDepartmentToApprovalRelationDomain();
    }
}

export default dmDepartmentToApprovalRelationDomain;