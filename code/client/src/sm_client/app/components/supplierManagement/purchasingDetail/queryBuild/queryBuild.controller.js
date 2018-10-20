// LINT_TAG 7D6BE094A195B27EB8C7643407B0FC0F19E3984B2B2EDC3CEE617E8C428C64BF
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

        if (this.vari) {
            this.setLanguageAfterInit();
        }
        else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
                self.setLanguageAfterInit();
        });          
        }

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

    setLanguageAfterInit() {
        this.poLineStatus = {
            "": this.vari[0].BLANK,
            "O": this.vari[0].OPEN,
            "C": this.vari[0].CLOSE,
            "V": this.vari[0].VD
        };
        this.purchaseType = {
            "": this.vari[0].BLANK,
            "O": this.vari[0].PURCHASE_ORDER,
            "S": this.vari[0].PURCHASE_SCHEDULE,
        };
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
