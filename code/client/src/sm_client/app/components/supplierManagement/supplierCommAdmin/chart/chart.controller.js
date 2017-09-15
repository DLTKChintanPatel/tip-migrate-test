'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class ChartController extends SupplierCommAdminController{
    constructor(chartService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope){
        super(chartService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.chartService = chartService;   
        this.vari = this.dataService.returnLanguage();  
               
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
           
        this.showDelPerformChart = false;
        this.delPerformChart = "";
        this.performChartLabel = "";
        this.showQualPerformChart = false;
        this.qualPerformChart = "";
        this.useAsDefaltLetter = false;

        this.yearMonthValues = this.chartService.getAvailablePeriods();
        
    }

    getSupplierInfo(suppliers){
        let params = this.getParamBase();
        params.supplierList = suppliers;
       /* this.supplierBidsAndData = this.chartService.getSupplierData(params)
           .then(data => {
               $log.info('Received: ', data);
               if (data.message) {
                   this.$state.go('error', { data: data.message });                    
               }
               this.supplierBidsAndData = data.amTypes;
               $log.info('RESULTS: ', this.supplierBidsAndData);
           })*/;
    }

    getParamBase(){
        let userData = this.dataService.getUser().getUserData();
        return {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit,
                "partNumber" : this.partNumber
        } 
    }
    
}

export default ChartController;
