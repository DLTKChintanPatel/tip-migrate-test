'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';

class BodytextController extends SupplierCommAdminController{
    constructor(bodytextService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope){
        super(bodytextService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.bodytextService = bodytextService;   
        this.vari = this.dataService.returnLanguage();  
             
        this.showTrendsPara = false;
        this.trendsPara = '';
        this.showDevWindow = false;
        this.showCurrMonthDetail = false;
        this.showYearMonth = false;
        this.showCorrAction = false;
        this.showNonconSumm = false;
        this.showBlendedRating = false;
        this.showMonthRating = false;
        this.showRecDetails = false;
        this.showPODetails = false;
        this.addGoals = false;

        this.yearMonth = "";
        this.correctAction = "";
        this.nonconSummary = "";
        this.monthRating = "";
        this.blendedRating = "";
        this.recDetails = "";
        this.poDetails = "";

        this.yearMonthValues = this.bodytextService.getAvailablePeriods();

        $log.info(this.dd);
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }

    getSupplierInfo(suppliers){
        let params = this.getParamBase();
        params.supplierList = suppliers;
       /* this.supplierBidsAndData = this.bodytextService.getSupplierData(params)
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

export default BodytextController;
