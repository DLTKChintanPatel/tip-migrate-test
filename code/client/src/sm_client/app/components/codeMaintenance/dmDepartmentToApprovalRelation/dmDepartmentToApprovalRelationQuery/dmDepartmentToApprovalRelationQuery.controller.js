// LINT_TAG 40C22052D1A5E342B357A64893ACEA62E565282B6F61DED4C2D3FE84A131E09B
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
            deptNumber: this.domain.queryData.deptNumber,
            businessUnit: this.userData.businessUnit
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
    }
}

export default dmDepartmentToApprovalRelationQueryController;
