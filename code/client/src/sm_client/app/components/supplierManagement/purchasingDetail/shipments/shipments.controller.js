// LINT_TAG E6B8A0A176D1E8053B8DACCC893BF4BA01D338787A7EEBA69C2D9A78D31EE5F1
'use strict';
import $log from 'hlog';
import PurchasingDetailController from '../purchasingDetail.controller';
import GridController from '../../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class ShipmentsController extends PurchasingDetailController{
    constructor(shipmentsService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super(shipmentsService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.shipmentsService = shipmentsService;   
        this.vari = this.dataService.returnLanguage();    
                
        this.shipmentsList = this.shipmentsService.currentPOLine.shipments;

        this.gridContainer = 'gridContainer';
        this.shipmentsGenericName = this.enums.SUPPLIER_PURCHASE_SHIPMENTS_GENERIC_NAME;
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
        gridConfig['columns'] = this.shipmentsService.getShipmentsGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.shipmentsGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.shipmentsGenericName, this.gridConfigList, this.vari[0]);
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

export default ShipmentsController;
