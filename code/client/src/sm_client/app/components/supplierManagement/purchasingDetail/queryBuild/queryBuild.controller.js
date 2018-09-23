// LINT_TAG BD1659B258614A142B6E0FF7B5531CF9E4C73166E2FEB567D67FD80C75A05E1F
'use strict';
import $log from 'hlog';
import PurchasingDetailController from '../purchasingDetail.controller';
import GridController from '../../../grid/grid.controller';

class QueryBuildController extends PurchasingDetailController{
    constructor(queryBuildService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super(queryBuildService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.queryBuildService = queryBuildService;   
        this.vari = this.dataService.returnLanguage();    
        
        this.purchaseData = this.queryBuildService.purchaseData;

        let self = this;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });          
        this.queryBuildService.shipFirst = false;
        this.queryBuildService.shipPrev = false;
        this.queryBuildService.shipNext = false;
        this.queryBuildService.shipLast = false;    
        
        if ( !this.queryBuildService.userCanEdit ) {
            if ( this.userData.suppliers ) {
                this.queryBuildService.getDefaultPurchaseData(this.userData);
            }
        }
    }

    getQueryData(){
        this.queryBuildService.opLineIndex = 0;
        this.queryBuildService.getPurchaseData(); 
    }

    clearFields(){
        this.queryBuildService.resetPurchaseDataFilters();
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

export default QueryBuildController;
