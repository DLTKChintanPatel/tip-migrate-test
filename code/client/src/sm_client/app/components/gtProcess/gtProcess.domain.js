// LINT_TAG C230BD078316E3D6AF211E8600BF429FA9D0210CBB973B12D60DD3E5A024BB01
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
        this.lockedSn = 0;
        this.gtCritRequiredTools = [];
        this.gtToolUsageData = [];
        this.allSelectedListRows = [];
        this.listOfPreventStatusCode = [];
        this.statusList = [];
        this.currentGtGridResults = [];
        this.allAttachmentBarSettings = [];
        this.validationMap = new Map();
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
