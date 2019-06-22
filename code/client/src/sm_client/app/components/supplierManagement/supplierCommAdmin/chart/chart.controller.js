// LINT_TAG 7B4D4CF2F72B7867B21BB8FCB67090BB563B88A88D81A45B9A22020DE7B5FE47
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
