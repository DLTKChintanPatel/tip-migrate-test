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

        if (!this.userData.menuAccessMap.SRfrmViewMonthly3) {
            this.userCanEdit = false;
            this.warningMessage = "You are not authorized to access View Monthly Results";
            this.$state.go('error', { data: this.warningMessage });  
        } else if (this.userData.menuAccessMap.SRfrmViewMonthly3.accessType == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        $log.info("SRfrmViewMonthly3: " + this.userData.menuAccessMap.SRfrmViewMonthly3.accessType);
        
        if (this.userData.restrictSupplier) {
            this.userCanEdit = false;
        }
       
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });      
        
        if ( !this.userCanEdit ) {
            this.service.getDefaultMonthlyResultsData(this.userData.suppliers);
        }
    }

    selectPOLine(rowData){
        this.service.resultsFilters.supplierHeader = rowData.supplier; 
        this.service.resultsFilters.supplierNameHeader = rowData.supplierName;  
        //this.service.resultsFilters.businessUnitHeader = rowData.businessUnit;  
        $log.info('rowData', rowData); 
        this.service.getSelectedSupplierMonthlyResults(rowData.supplier);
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
