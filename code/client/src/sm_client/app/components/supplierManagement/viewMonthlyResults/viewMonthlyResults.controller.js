'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys,gridGetSelectedRowsDataAll , getGridInstance } from '../../grid/grid.controller';

class ViewMonthlyResultsController extends SupplierManagementController{
    constructor(viewMonthlyResultsService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout) {
        super('viewMonthlyResults', dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;   
        this.parent = SupplierManagementController;
        this.service = viewMonthlyResultsService;   
        this.vari = this.dataService.returnLanguage();  
        
        this.currentShipmentIndex = 0;
        this.purchaseData = this.service.purchaseData;

        this.gridViewDataGrid = this.service.gridViewDataGrid;
       
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
    }

    selectPOLine(rowData){
        this.service.resultsFilters.supplierHeader = rowData.supplier; 
        this.service.resultsFilters.supplierNameHeader = rowData.supplierName;  
        //this.service.resultsFilters.businessUnitHeader = rowData.businessUnit;  
        $log.info('rowData', rowData); 
        this.service.getSelectedSupplierMonthlyResutls(rowData.supplier);
    }
    moveToFirst(){
        this.service.supplierIndex = 0;
        this.selectPOLine(this.service.sortedFilteredSupplierList[this.service.supplierIndex]); 
    }
    movePrev(){
        if (this.service.supplierIndex > 0){
            this.service.supplierIndex--;            
        }
        this.selectPOLine(this.service.sortedFilteredSupplierList[this.service.supplierIndex]);                
    }
    moveNext(){
        if (this.service.supplierIndex < this.service.sortedFilteredSupplierList.length-1){
            this.service.supplierIndex++;            
        }
        this.selectPOLine(this.service.sortedFilteredSupplierList[this.service.supplierIndex]);        
    }
    moveToLast(){
        this.service.supplierIndex = this.service.sortedFilteredSupplierList.length-1;
        this.selectPOLine(this.service.sortedFilteredSupplierList[this.service.supplierIndex]); 
    }
}

export default ViewMonthlyResultsController;
