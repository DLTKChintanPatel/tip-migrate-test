// LINT_TAG 42A82C0A56DFB6011EDEE7DB672F025CCA417AC62562FB2577EC6A0F0F1A78D8
'use strict';
import $log from 'hlog';
import ApprovalGroupController from './../../approvalGroup.controller';
import GridController from './../../../../grid/grid.controller';

class ApprGrpRelationOverviewController extends ApprovalGroupController {
    constructor(apprGrpRelationOverviewService, dataService, $state, approvalgroupdomain, $stateParams, $q, $scope, $location, $timeout, $compile) {
        // super(apprGrpRelationOverviewService, dataService, $state, approvalgroupdomain, $stateParams, $q, $scope, $location, $timeout, approvalgroupservice);
        super('apprGrpRelationOverview', dataService, approvalgroupdomain, apprGrpRelationOverviewService, $state, $stateParams, $q, $scope, $timeout, $location);
        
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = approvalgroupdomain;
        this.apprGrpRelationOverviewService = apprGrpRelationOverviewService;
        this.userData = this.dataService.getUser().getUserData();
        this.apprGrpRelationOverviewGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs();

        if (this.domain.currentSelectedRecord) {
            this.loadApprGrpRelationOverviewGridData();
        }

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('RECORD_CHANGED', function (event, arg) {
            if (self.domain.currentSelectedRecord) {
                self.loadApprGrpRelationOverviewGridData();
            }
        });
        
    }

    loadApprGrpRelationOverviewGridData() {
        let params = {
            businessUnit: this.userData.businessUnit,
            approvalGroup: this.domain.currentSelectedRecord.approvalGroup
        }
        this.dataService.getApprGrpRelationOverview(params)
            .then(data => {
                $log.info('apprGrpRelationOverviewGridData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#apprGrpRelationOverviewWarningModal').modal('show');
                }
                else {
                    if (data.data.approvalGroupRelOverview) {
                        this.apprGrpRelationOverviewGridData = data.data.approvalGroupRelOverview;
                    } else {
                        this.apprGrpRelationOverviewGridData = [];
                    }
                }
            });
    }

    getListGridConfigs() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.apprGrpRelationOverviewService.getListGridColumns(this.vari[0], this.userData);
        return gridConfig;
    }

}

export default ApprGrpRelationOverviewController;
