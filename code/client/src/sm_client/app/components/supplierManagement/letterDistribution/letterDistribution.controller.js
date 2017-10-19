'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';

class LetterDistributionController extends SupplierManagementController{
    constructor(letterDistributionService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('letterDistribution', dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, $location);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;   
        this.parent = SupplierManagementController;
        this.letterDistributionService = letterDistributionService;   
        this.vari = this.dataService.returnLanguage();  

        this.letterSetupTypeList = [];
        this.supplierTypeList = [];
        this.srCategoryList = [];
        this.mrpStatusList = ['', 'A', 'U', 'D']
    
        this.clear();
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
         
        this.getSetupData();
    }

    getSetupData(){
        let params = this.getParamBase();
     /*   this.letterSetupTypeList = this.letterDistributionService.getLetterSetupTypes(params)
           .then(data => {
               $log.info('Received: ', data);
               if (data.message) {
                   this.$state.go('error', { data: data.message });                    
               }
               this.letterSetupTypeList = data.letterSetupTypeList;
               $log.info('RESULTS: ', this.letterSetupTypeList);
           });
*/
           this.supplierTypeList = this.letterDistributionService.getSupplierTypeList(params)
           .then(data => {
               $log.info('Received: ', data);
               if (data.message) {
                   this.$state.go('error', { data: data.message });                    
               }
               this.supplierTypeList = data.srVendorTypeList;
               $log.info('RESULTS: ', this.supplierTypeList);
           });

           this.srCategoryList = this.letterDistributionService.getsrCategoryList(params)
           .then(data => {
               $log.info('Received: ', data);
               if (data.message) {
                   this.$state.go('error', { data: data.message });                    
               }
               this.srCategoryList = data.srCategoryList;
               $log.info('RESULTS: ', this.srCatagoryList);
           });
    }

    sendRequestForReport(){
        let params = this.prepParamsForReport();

        this.reportObj = this.letterDistributionService.getReport(params)
        .then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.$state.go('error', { data: data.message });                    
            }
            this.reportObj = data.report;
            $log.info('RESULTS: ', this.reportObj);
        });
    }

    send(){
        this.sendRequestForReport()
        .then(//TODO
        );
    }

    preview(){
        this.sendRequestForReport()
        .then(
            //TODO
        );
    }

    download(){
        this.sendRequestForReport()
        .then(
            //TODO
        );
    }

    clear(){
        this.reportObj = null;

        this.month = "";
        this.year = "";
        this.limitRating = false;
        this.includeMonth = false;
        this.useSupplier = false;
        this.setupType = "";
        this.includeGraphic = true;
        this.reportOption = "supplier";

        this.supplier = "";
        this.supplierType = "";
        this.destGroup = "";
        this.mrpStatus = "";
        this.srCategory = "";

        this.qualOneMonth = "";
        this.delOneMonth = "";
        this.overallOneMonth = "";
        this.qualThreeMonth = "";
        this.delThreeMonth = "";
        this.overallThreeMonth = "";
        this.qualSixMonth = "";
        this.delSixMonth = "";
        this.overallSixMonth = "";
        this.qualTwelveMonth = "";
        this.delTwelveMonth = "";
        this.overallTwelveMonth = "";
    }

    prepParamsForReport(){
        let params = {};
        params.month = this.month;
        params.year = this.year;
        params.limitRating = this.limitRating ;
        params.includeMonth = this.includeMonth;
        params.useSupplier = this.useSupplier;
        params.setupType = this.setupType;
        params.includeGraphic = this.includeGraphic;
        params.reportOption = this.reportOption;

        params.supplier = this.supplier;
        params.supplierType = this.supplierType;
        params.destGroup = this.destGroup;
        params.mrpStatus = this.mrpStatus;
        params.srCategory = this.srCategory;

        params.qualOneMonth = this.qualOneMonth;
        params.delOneMonth = this.delOneMonth;
        params.overallOneMonth = this.overallOneMonth;
        params.qualThreeMonth = this.qualThreeMonth;
        params.delThreeMonth = this.delThreeMonth;
        params.overallThreeMonth = this.overallThreeMonth;
        params.qualSixMonth = this.qualSixMonth;
        params.delSixMonth = this.delSixMonth;
        params.overallSixMonth = this.overallSixMonth;
        params.qualTwelveMonth = this.qualTwelveMonth;
        params.delTwelveMonth = this.delTwelveMonth;
        paramsoverallTwelveMonth = this.overallTwelveMonth;

        return params;
    }



    getParamBase(){
        let userData = this.dataService.getUser().getUserData();
        return {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit,
                "moduleType" : "SR"
        } 
    }
    
}

export default LetterDistributionController;
