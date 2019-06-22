// LINT_TAG BBACF2B6EA38E6055342183DEB836232B915C2BDD6ECF3762340C572C511A5ED
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class dmDepartmentToApprovalRelationDomain{
    constructor(){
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
    }

    dumpToLog () {
        $log.info( 'dmDepartmentToApprovalRelationDomain ', AP.get( this ) );
    }

    static factory() {
        return new dmDepartmentToApprovalRelationDomain();
    }
}

export default dmDepartmentToApprovalRelationDomain;