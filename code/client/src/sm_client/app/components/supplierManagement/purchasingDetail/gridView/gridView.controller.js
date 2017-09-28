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

        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });   
        this.mapSource = new DevExpress.data.DataSource({
            store: this.poDataList,
            paginate: false
        });                          
    }

    listGridConfig(){
        let self = this;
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

        gridConfig['onContentReady'] = (e) => {    
            var dataGrid = getGridInstance(this.gridContainer);
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions = dataGrid.getDataSource().sort();
                
            this.mapSource.filter(filter ? filter: null);
            this.mapSource.sort(sortOptions ? sortOptions:null);
            self.gridViewService.sortedFilteredGpoLineList = this.mapSource.store()._array;

            self.gridViewService.anyPurchaseOrders =  self.gridViewService.sortedFilteredGpoLineList.length > 1;
            if (filter || sortOptions){
                    this.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);

                        self.gridViewService.sortedFilteredGpoLineList = items;
                        self.gridViewService.anyPurchaseOrders =  self.gridViewService.sortedFilteredGpoLineList.length > 1;
                    });
            }
        }

        return gridConfig;   
    }

    toggleSelection(){
        if (this.gridViewService.multipleSelection){
            $('#gridViewContainer').dxDataGrid('instance').option('selection.mode', 'multiple');            
        }
        else{
            $('#gridViewContainer').dxDataGrid('instance').option('selection.mode', 'single');            
        }
    }
    updateHeaderSection(rowData){
        this.gridViewService.opLineIndex = this.gridViewService.sortedFilteredGpoLineList.indexOf(rowData);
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
