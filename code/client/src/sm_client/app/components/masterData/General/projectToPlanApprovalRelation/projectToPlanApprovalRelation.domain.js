// LINT_TAG 89CC215A3392E38F9122F637A026000F434EC75EF6EBC6C47EA354CE6BDC6829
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
    }

    clear() {
        AP.set(this, {});
    }

    static factory() {
        return new ProjectToPlanApprovalRelationDomain();
    }
}

export default ProjectToPlanApprovalRelationDomain;