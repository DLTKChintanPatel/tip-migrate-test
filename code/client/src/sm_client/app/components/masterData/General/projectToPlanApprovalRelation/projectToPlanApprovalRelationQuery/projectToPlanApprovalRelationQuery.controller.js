// LINT_TAG 5FA34FE62A4BF798A644C6D07525F237DAF14092EE5495023043146000C8D61D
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
    }

    getQueryData() {
        let params = {
            "project":        this.domain.queryData.project,
            "contract":       this.domain.queryData.contract,
            "priorityRating": this.domain.queryData.priorityRating,
            "loginId":        this.domain.queryData.loginId,
            "RStatus":        this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit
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