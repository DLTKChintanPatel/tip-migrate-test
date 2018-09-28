// LINT_TAG 19CEA2D012CDB19F6BFC03E4353B3C965B5C7F78DEDA4837EB6E9F6389F377F0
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
