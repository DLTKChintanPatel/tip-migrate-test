// LINT_TAG 352F05886CCD7E11A78B199480C507D04C8C050A45EAEE2C39E7A998A348AB69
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
