// LINT_TAG DBCDAC80E588E0F0DE291D7E8223D1B69AC5A990069227CCFEFC46BD28CFA2A7
'use strict';

import ComponentController from '../../../components.controller';

class ProjectToPlanApprovalRelationController extends ComponentController {
    constructor(name, projectToPlanApprovalRelationService, dataService, $state, projectToPlanApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = projectToPlanApprovalRelationDomain;
        this.service = projectToPlanApprovalRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.scope = $scope;
        this.$stateParams = $stateParams;
        this.$timeout = $timeout;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (this.userData.menuAccessMap.MDfrmProjectToPlanApprovalRelation953.accessType == "V" || !this.userData.menuAccessMap.MDfrmProjectToPlanApprovalRelation953.accessType) {
            this.domain.isScreenReadOnly = true;
        } else {
            this.domain.isScreenReadOnly = false;
        }
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    prevRecord() {
        let currentRecordIndex = this.domain.originalProjectCodeGridData.indexOf(this.domain.currentSelectedProjectCodeRecord);
        if (this.domain.originalProjectCodeGridData && this.domain.originalProjectCodeGridData.length > 1 && currentRecordIndex > 0) {
            currentRecordIndex--;
            this.domain.currentProjectCodeRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    nextRecord() {
        let currentRecordIndex = this.domain.originalProjectCodeGridData.indexOf(this.domain.currentSelectedProjectCodeRecord);
        if (this.domain.originalProjectCodeGridData && this.domain.originalProjectCodeGridData.length > 1 && currentRecordIndex < this.domain.originalProjectCodeGridData.length - 1) {
            currentRecordIndex++;
            this.domain.currentProjectCodeRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    firstRecord() {
        let currentRecordIndex = this.domain.originalProjectCodeGridData.indexOf(this.domain.currentSelectedProjectCodeRecord);
        if (this.domain.originalProjectCodeGridData && this.domain.originalProjectCodeGridData.length > 1) {
            currentRecordIndex = 0;
            this.domain.currentProjectCodeRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    lastRecord() {
        let currentRecordIndex = this.domain.originalProjectCodeGridData.indexOf(this.domain.currentSelectedProjectCodeRecord);
        if (this.domain.originalProjectCodeGridData && this.domain.originalProjectCodeGridData.length > 1) {
            currentRecordIndex = this.domain.originalProjectCodeGridData.length - 1;
            this.domain.currentProjectCodeRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    setRecord() {
        this.domain.currentSelectedProjectCodeRecord = this.domain.originalProjectCodeGridData[this.domain.currentProjectCodeRecordIndex];
        this.scope.$broadcast('PROJECT_CODE_RECORD_CHANGED');
    }

    allowNext() {
        let currentRecordIndex = this.domain.originalProjectCodeGridData.indexOf(this.domain.currentSelectedProjectCodeRecord);
        return !this.domain.relationDataEdited && this.domain.originalProjectCodeGridData.length && currentRecordIndex != -1 && currentRecordIndex != this.domain.originalProjectCodeGridData.length - 1;
    }

    allowPrev() {
        let currentRecordIndex = this.domain.originalProjectCodeGridData.indexOf(this.domain.currentSelectedProjectCodeRecord);
        return !this.domain.relationDataEdited && this.domain.originalProjectCodeGridData.length && currentRecordIndex != -1 && currentRecordIndex;
    }
}

export default ProjectToPlanApprovalRelationController;
