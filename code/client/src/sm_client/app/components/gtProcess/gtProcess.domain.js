// LINT_TAG A4DE31DD731B66561F20CCC2CEF53FA2A92DE665F2C4504A64C2DEA070961D4A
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
        this.gtToolUsageData = [];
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

    getOperationStatusList() {
        return this.operationStatusList;
    }

    setOperationStatusList(data) {
        data = data ? data : [];
        data.push({
            "statusCode": ''
        });
        this.operationStatusList = angular.copy(data);
    }

    resetToolCriteria() {
        this.toolCriteria = angular.copy(this.toolCriteriaOrg);
    }

    static factory () {
        return new GtProcessDomain();
    }
}

export default GtProcessDomain;
