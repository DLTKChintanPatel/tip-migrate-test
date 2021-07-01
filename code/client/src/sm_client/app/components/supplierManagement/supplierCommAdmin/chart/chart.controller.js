// LINT_TAG 2B7BFF1C4BFFB748E21ACE5E3B0782D23848F8E31FA4728EC9A2DEFE9A836ED6
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class ChartController extends SupplierCommAdminController {
    constructor(chartService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(chartService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.chartService = chartService;
        this.vari = this.dataService.returnLanguage();
        this.name = 'commChart';

        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        this.availablePeriods = [ 1, 3, 6, 12, 24 ];
    }
}

export default ChartController;
