'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';

class LetterDistributionController extends SupplierManagementController{
    constructor(letterDistributionService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $location) {
        super('letterDistribution', dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $location);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;   
        this.parent = SupplierManagementController;
        this.letterDistributionService = letterDistributionService;   
        this.vari = this.dataService.returnLanguage();  
    
        this.month = "";
        this.year = "";
        this.limitRating = false;
        this.includeMonth = false;
        this.useSupplier = false;
        this.setupType = "";
        this.includeGraphic = true;

        this.supplier = "";
        this.supplierType = "";
        this.destGroup = "";
        this.mrpStatus = "";
        this.srCatagory = "";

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
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }

    getParamBase(){
        let userData = this.dataService.getUser().getUserData();
        return {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit,
                "supplierList" : [],
                "caNumberList" : [],
                "refNumberList": [],
                "docTypeLIst" : []
        } 
    }
    
}

export default LetterDistributionController;
