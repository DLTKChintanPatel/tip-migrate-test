// LINT_TAG 12956D9D963EF3A6DD7537C24F54A9A14C51742CED428CA84D28293777F875CE
'use strict';
import $log from 'hlog';

const GT = new WeakMap();
class GtProcessDomain {
    constructor () {
        GT.set( this, {} );
        this.memoMap = new Map();
        this.isStateFromGtUIConfig = false;
        this.gtSelectRow = { };
        this.gtProcessListGridData = [];
        this.flagChange = false;
        this.gtMapSource = null;
        this.gtSelectRow = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.selectedGtProcessData = [];
        this.toolCriteria = [];
    }

    createRecord(){
        this.recordEdited = true;
        this.newRecord = true;
    }
    
    saveCancel(){
        this.recordEdited = false;
        this.newRecord = false;
        this.commentUpdated = false;
        this.attachmentUpdated = false;
    }

    setToolCriteria(data){
        this.toolCriteria = angular.copy(data);
        this.toolCriteriaOrg = angular.copy(data);
    }

    resetToolCriteria(){
        this.toolCriteria = angular.copy(this.toolCriteriaOrg);
    }


    static factory () {
        return new GtProcessDomain();
    }
}

export default GtProcessDomain;