'use strict';
import $log from 'hlog';
import PurchasingDetailController from '../purchasingDetail.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class GridViewController extends PurchasingDetailController{
    constructor(gridViewService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope){
        super(gridViewService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.gridViewService = gridViewService;   
        this.vari = this.dataService.returnLanguage();    
        
        this.routeCode = "";
        this.inspectionRequired = null;
        
        this.gridContainer = 'gridViewContainer';
        this.gridConfig = this.listGridConfig();
        this.gridcanedit = false;

        this.poDataList = this.gridViewService.poLineList;

        this.gridViewService.gridViewDataGrid =  getGridInstance(this.gridContainer);     
        $log.info('this.gridViewService.gridViewDataGrid', this.gridViewService.gridViewDataGrid);
        this.gridViewService.gridViewGridContainer = this.gridContainer;

        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });                             
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.gridViewService.getGridViewGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }

        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            
            this.updateHeaderSection(e.selectedRowsData[0]);
        }
        return gridConfig;   
    }

    updateHeaderSection(rowData){
      //  $log.info('rowData', rowData);
        this.gridViewService.purchaseData.poNumber = rowData.poNumber; 
        this.gridViewService.purchaseData.releaseNumber = rowData.releaseNumber;
        this.gridViewService.purchaseData.poLineNumber = rowData.poLine;
        this.gridViewService.purchaseData.shipmentNumber = rowData.shipmentNumber;
        this.gridViewService.purchaseData.businessUnit = rowData.businessUnit;

        this.gridViewService.getPurchaseLineData(rowData);
    }

    updatePOLines(){
        //TODO Do something 
        angular.element('#massUpdate').modal('hide');
    }

    massUpdatePopup(){
        angular.element('#massUpdate').modal('show');
    }

    
}

export default GridViewController;
