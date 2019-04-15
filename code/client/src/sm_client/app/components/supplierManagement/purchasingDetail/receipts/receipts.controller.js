// LINT_TAG 126BAE09C512521CFD6794761AE83F3822EDF4667D38B51006BCBABD8971C070
'use strict';
import $log from 'hlog';
import PurchasingDetailController from '../purchasingDetail.controller';
import GridController from '../../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class ReceiptsController extends PurchasingDetailController{
    constructor(receiptsService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super(receiptsService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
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
