'use strict';
import $log from 'hlog';
import PurchasingDetailController from '../purchasingDetail.controller';
import GridController from '../../../grid/grid.controller';

class ReceiptsController extends PurchasingDetailController{
    constructor(receiptsService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope){
        super(receiptsService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.receiptsService = receiptsService;   
        this.vari = this.dataService.returnLanguage();    
                
        this.receiptsList = this.receiptsService.currentPOLine.receipts;

        this.gridContainer = 'gridContainer';
        this.gridConfig = this.listGridConfig();
        this.gridcanedit = false;

        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });                             
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.receiptsService.getReceiptsGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }

        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.getItemSpecificRemarks(rowIdentifier);
        }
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
