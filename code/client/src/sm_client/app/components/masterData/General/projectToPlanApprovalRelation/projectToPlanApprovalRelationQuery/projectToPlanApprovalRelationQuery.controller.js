// LINT_TAG 8F8A33C641E2A58487DDF098F10D40B1A9FFC42E8D3A9CC97FB7CF7CC594E26A
'use strict';

import ProjectToPlanApprovalRelationController from '../projectToPlanApprovalRelation.controller';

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
}

export default ProjectToPlanApprovalRelationQueryController;