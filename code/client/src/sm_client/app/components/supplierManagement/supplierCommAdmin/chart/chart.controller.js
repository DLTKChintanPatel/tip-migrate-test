// LINT_TAG 46ECD92B3793D82C60C4AEFC0D407F5FB0CF7D4B646071A575F0E076FF93FAF0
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

        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });          

        this.availablePeriods = [1, 3, 6, 12, 24];
        
    }
    
}

export default ChartController;
