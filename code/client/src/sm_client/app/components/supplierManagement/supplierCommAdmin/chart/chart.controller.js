// LINT_TAG 64A350B8E7FAA55F2399E897BD212934889FDC21A57A52DDBA0CE42E22D81B6A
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
