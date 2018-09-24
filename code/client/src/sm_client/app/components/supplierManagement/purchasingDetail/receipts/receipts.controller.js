// LINT_TAG AF03C4D36F6024CAA5E2FCB3BE5D9625B3A3ECAF7C91C885A672EC47E874D28B
'use strict';
import $log from 'hlog';
import PurchasingDetailController from '../purchasingDetail.controller';
import GridController from '../../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class ReceiptsController extends PurchasingDetailController{
    constructor(receiptsService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super(receiptsService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.receiptsService = receiptsService;   
        this.vari = this.dataService.returnLanguage();    
                
        this.receiptsList = this.receiptsService.currentPOLine.receipts;

        this.gridContainer = 'gridContainer';
        this.purchaseReceiptsGenericName = this.enums.SUPPLIER_PURCHASE_RECEIPT_GENERIC_NAME;
        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        this.gridcanedit = false;
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });                             
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.receiptsService.getReceiptsGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.purchaseReceiptsGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.purchaseReceiptsGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;   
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

export default ReceiptsController;
