// LINT_TAG 76CB659F8A8367C23DD1266BBC7EAAE60E9867BFA9B3EF51B9F2A76514268559
'use strict';

import ComponentController from '../../../components.controller';

class ProjectToPlanApprovalRelationController extends ComponentController {
    constructor(name, projectToPlanApprovalRelationService, dataService, $state, projectToPlanApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, projectToPlanApprovalRelationDomain);
        this.domain = projectToPlanApprovalRelationDomain;
        this.service = projectToPlanApprovalRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.scope = $scope;
        this.$stateParams = $stateParams;
        this.$timeout = $timeout;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.validateUnAuthorizedAccess("MDfrmProjectToPlanApprovalRelation953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmProjectToPlanApprovalRelation953.accessType == "V") {
            this.domain.isScreenReadOnly = true;
        } else {
            this.domain.isScreenReadOnly = false;
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    prevRecord() {
        let currentRecordIndex = this.domain.projectGridResult.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.projectGridResult && this.domain.projectGridResult.length > 1 && currentRecordIndex > 0) {
            currentRecordIndex--;
            this.domain.currentRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    nextRecord() {
        let currentRecordIndex = this.domain.projectGridResult.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.projectGridResult && this.domain.projectGridResult.length > 1 && currentRecordIndex < this.domain.projectGridResult.length - 1) {
            currentRecordIndex++;
            this.domain.currentRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    firstRecord() {
        let currentRecordIndex = this.domain.projectGridResult.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.projectGridResult && this.domain.projectGridResult.length > 1) {
            currentRecordIndex = 0;
            this.domain.currentRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    lastRecord() {
        let currentRecordIndex = this.domain.projectGridResult.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.projectGridResult && this.domain.projectGridResult.length > 1) {
            currentRecordIndex = this.domain.projectGridResult.length - 1;
            this.domain.currentRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    setRecord() {
        this.domain.currentSelectedRecord = this.domain.projectGridResult[this.domain.currentRecordIndex];
        this.scope.$broadcast('PROJECT_CODE_RECORD_CHANGED');
    }

    allowNext() {
        let currentRecordIndex = this.domain.projectGridResult.indexOf(this.domain.currentSelectedRecord);
        return !this.domain.relationDataEdited && this.domain.projectGridResult.length && currentRecordIndex != -1 && currentRecordIndex != this.domain.projectGridResult.length - 1;
    }

    allowPrev() {
        let currentRecordIndex = this.domain.projectGridResult.indexOf(this.domain.currentSelectedRecord);
        return !this.domain.relationDataEdited && this.domain.projectGridResult.length && currentRecordIndex != -1 && currentRecordIndex;
    }
}

export default ProjectToPlanApprovalRelationController;
