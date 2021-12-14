// LINT_TAG 921FD06536FF8AD945541D74609BCCBB8568A00752AF770DE0ACBA0389A86921
'use strict';
import $log from 'hlog';
import dmDepartmentToApprovalRelationController from '../dmDepartmentToApprovalRelation.controller';
import {
    openProgramFindForm
} from '../../../common/programFindForm/programFindForm.controller';

class dmDepartmentToApprovalRelationQueryController extends dmDepartmentToApprovalRelationController {
    constructor(dmDepartmentToApprovalRelationQueryService, dmDepartmentToApprovalRelationService, dataService, $state, dmDepartmentToApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmDepartmentToApprovalRelationQuery', dmDepartmentToApprovalRelationService, dataService, $state, dmDepartmentToApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmDepartmentToApprovalRelationDomain;
        this.dmDepartmentToApprovalRelationQueryService = dmDepartmentToApprovalRelationQueryService;
        this.userData = this.dataService.getUser().getUserData();

        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("dmDepartmentToApprovalRelationQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    queryProgram() {
        let params = {
            "deptNumber":   this.domain.queryData.deptNumber,
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.dataService.getGDepartmentsQueryList(params)
            .then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    this.showWarningMessage(this.warningMessage);
                } else {
                    this.domain.originalGridData = data.data.gdepartmentsList;
                    this.domain.currentGridResults = [];
                    this.domain.currentRelationGridResults = [];
                    this.domain.currentSelectedRecord = {};
                    this.domain.currentRecordIndex = 0;
                    this.domain.originalRelationData = {};
                    this.domain.currentSelectedRelation = {};
                    this.navigateToListTab();
                }
            });
    }

    navigateToListTab() {
        this.$state.go('app.dmdepartmenttoapprovalrelation.dmdepartmenttoapprovalrelationlist');
    }

    clearProgram() {
        this.domain.queryData = [];
        this.domain.queryData.usingChildren = false;
    }
}

export default dmDepartmentToApprovalRelationQueryController;
