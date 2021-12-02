// LINT_TAG C90CE322B7DC64C822A7A78BEC82D680379718E3BF1F1670BD404B813C2B9A7D
'use strict';

const AP = new WeakMap();

class ProjectToPlanApprovalRelationDomain {
    constructor() {
        AP.set(this, {});
        this.projectCodeList = {};
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.screenIsViewOnly = false;
        this.relationDataEdited = false;
        this.queryData = {
            "active": true
        };
        this.mapSource = [];
        this.gridSettings = {};
        this.projectGridResult = [];
        this.usingChildren = false;
    }

    clear() {
        AP.set(this, {});
    }

    static factory() {
        return new ProjectToPlanApprovalRelationDomain();
    }
}

export default ProjectToPlanApprovalRelationDomain;