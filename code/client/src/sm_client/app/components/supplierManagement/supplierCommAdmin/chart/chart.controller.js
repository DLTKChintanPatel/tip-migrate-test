// LINT_TAG 91A6407A04041E234DCD7D0FE1D6C146CBAB9184FBE8E141ECA36088AE082455
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class ChartController extends SupplierCommAdminController {
    constructor(chartService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, supplierCommAdminService) {
        super('commChart', supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.chartService = chartService;
        this.vari = this.dataService.returnLanguage();

        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        this.availablePeriods = [ 1, 3, 6, 12, 24 ];
    }
}

export default ChartController;
