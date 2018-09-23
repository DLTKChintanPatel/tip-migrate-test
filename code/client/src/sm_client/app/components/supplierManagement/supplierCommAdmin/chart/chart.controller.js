// LINT_TAG F82A9CFAE7EB2C96D86AEDB268A2544132775F76A0B2FE2F69B91F2A2827BC7D
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class ChartController extends SupplierCommAdminController{
    constructor(chartService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super(chartService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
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
