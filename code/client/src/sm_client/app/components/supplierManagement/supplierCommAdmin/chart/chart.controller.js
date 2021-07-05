// LINT_TAG BF73BF2300AD1F946A62B9222F821FC6124C8B259AB993A547CF709878D1B710
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class ChartController extends SupplierCommAdminController {
    constructor(chartService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, supplierCommAdminService) {
        super('commChart', supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.chartService = chartService;
        this.supplierCommAdminService = supplierCommAdminService;

        this.vari = this.dataService.returnLanguage();

        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        this.availablePeriods = [ 1, 3, 6, 12, 24 ];
    }
}

export default ChartController;
