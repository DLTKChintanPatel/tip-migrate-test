'use strict';

const AP = new WeakMap();

class ProjectToPlanApprovalRelationDomain {
    constructor() {
        AP.set(this, {});
        this.projectCodeList = {};
        this.originalProjectCodeGridData = [];
        this.currentProjectCodeRecordIndex = 0;
        this.currentSelectedProjectCodeRecord = {};
        this.screenIsViewOnly = false;
        this.relationDataEdited = false;
        this.queryData = {
            active: true
        };
    }

    clear() {
        AP.set(this, {});
    }

    recordDeleted() {
        let index = this.originalProjectCodeGridData.indexOf(this.currentSelectedProjectCodeRecord);
        this.originalProjectCodeGridData.splice(index, 1);
        this.currentSelectedProjectCodeRecord = this.originalProjectCodeGridData.length > 0 ? this.originalProjectCodeGridData[0] : {};
        this.currentProjectCodeRecordIndex = this.currentSelectedProjectCodeRecord.length > 0 ? 0 : -1;

        console.log('ok deleted');
    }

    static factory() {
        return new ProjectToPlanApprovalRelationDomain();
    }
}

export default ProjectToPlanApprovalRelationDomain;