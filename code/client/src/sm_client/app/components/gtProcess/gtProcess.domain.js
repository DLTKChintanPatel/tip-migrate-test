// LINT_TAG 17F47B9220C0716768C0886676760F6A21B054C77E3CCC3988D8B9D7A124DDCD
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
        this.gtCritRequiredTools = [];
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.commentUpdated = false;
        this.attachmentUpdated = false;
    }

    setToolCriteria(data) {
        this.toolCriteria = angular.copy(data);
        this.toolCriteriaOrg = angular.copy(data);
    }

    resetToolCriteria() {
        this.toolCriteria = angular.copy(this.toolCriteriaOrg);
    }

    static factory () {
        return new GtProcessDomain();
    }
}

export default GtProcessDomain;