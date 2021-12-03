// LINT_TAG 48B194BEA4A432A537710A0CD812B76227051C3BE324711D30CC36F190A5CD00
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