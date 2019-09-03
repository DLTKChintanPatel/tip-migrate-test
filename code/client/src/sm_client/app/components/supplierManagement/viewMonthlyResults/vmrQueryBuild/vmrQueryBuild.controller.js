// LINT_TAG AAADB9279701807E3E83FA38F2CE4A0D0ADFFC0353E8AF00DD1D7F60BAD7CFBC
'use strict';
import $log from 'hlog';
import ViewMonthlyResultsController from '../viewMonthlyResults.controller';
import GridController from '../../../grid/grid.controller';

class VmrQueryBuildController extends ViewMonthlyResultsController {
    constructor(vmrQueryBuildService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(vmrQueryBuildService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.vmrQueryBuildService = vmrQueryBuildService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        if ( !this.userCanEdit ) {
            this.vmrQueryBuildService.getDefaultResultsData(this.dataService.getUser().getUserData().suppliers);
        }
    }

    getQueryData() {
        if (this.vmrQueryBuildService.supplier == null || this.vmrQueryBuildService.supplier == null || this.vmrQueryBuildService.supplier == "" ) {
            this.warningMessage = this.vari[0].ENTER_SUPPLIER;
            angular.element('#vmrWarningMess').modal('show');
        } else {
            this.vmrQueryBuildService.getMonthlyResultsData();
        }
        // angular.element('#tabSupplierGridView').trigger('click');
    }

    clearFields() {
        this.vmrQueryBuildService.resetMonthlyResultsDataFilters();
    }

    getParamBase() {
        let userData = this.dataService.getUser().getUserData();
        return {
            "loginId":      userData.loginId,
            "businessUnit": userData.businessUnit,
            "partNumber":   this.partNumber
        };
    }
}

export default VmrQueryBuildController;
