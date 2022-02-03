// LINT_TAG 48D61BD6DEF04E3965361EBC6B26EF56D7020CC3FF49664F03258817E67977D1
'use strict';

import ProjectToPlanApprovalRelationController from '../projectToPlanApprovalRelation.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';

class ProjectToPlanApprovalRelationQueryController extends ProjectToPlanApprovalRelationController {
    constructor(projectToPlanApprovalRelationQueryService, projectToPlanApprovalRelationService, dataService, $state, projectToPlanApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('projectToPlanApprovalRelationQuery', projectToPlanApprovalRelationService, dataService, $state, projectToPlanApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.dataService = dataService;
        this.domain = projectToPlanApprovalRelationDomain;
        this.service = projectToPlanApprovalRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }
    }

    clearQuery() {
        this.domain.queryData = {
            "active": true
        };
        this.domain.usingChildren = false;
    }

    getQueryData() {
        let params = {
            "project":        this.domain.queryData.project,
            "contract":       this.domain.queryData.contract,
            "priorityRating": this.domain.queryData.priorityRating,
            "loginId":        this.domain.queryData.loginId,
            "RStatus":        this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit,
            "queryLbu":       this.domain.usingChildren
        };
        this.service.getContractProjectList(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.contractList;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.$state.go('app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationlist');
            }
        });
    }

    openLoginIdForm() {
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRecords) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRecords && selectedRecords.length > 0 && selectedRecords[0].loginId) {
            this.domain.queryData.loginId = selectedRecords[0].loginId;
        }
    }

    openProjectFindForm() {
        angular.element("#projectQuery").modal("show");
        openProjectFindForm(this);
    }

    projectFindFormGridClickOK(selectedRecords) {
        angular.element("#projectQuery").modal("hide");
        if (selectedRecords && selectedRecords.length > 0 && selectedRecords[0].project) {
            this.domain.queryData.project = selectedRecords[0].project;
        }
    }

    openContractFindForm() {
        angular.element("#contractQuery").modal("show");
        openContractFindForm(this);
    }

    contractFindFormGridClickOK(selectedRecords) {
        if (selectedRecords && selectedRecords.length > 0 && selectedRecords[0].contract) {
            this.domain.queryData.contract = selectedRecords[0].contract;
        }
    }
}

export default ProjectToPlanApprovalRelationQueryController;