'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import ComponentController from '../../components.controller';

class SmAssociatedDocumentsController extends SupplierMasterController {
    constructor(smAssociatedDocumentsService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('smAssociatedDocuments', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);
        
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.smAssociatedDocumentsService = smAssociatedDocumentsService;
        this.smAssociatedDocumentsGridContainer = 'smAssociatedDocumentsGridContainer';
        
        this.userData = this.dataService.getUser().getUserData();
        this.scope = {};
        this.smLineItem = {};
        this.currentIndex = 0;
        this.smDomainData =  {};
        this.smDomainData.smLine =  {};
        this.gridCanEdit = true;
    
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });   

        let self = this;                
        $scope.$on('SITE_CODE_CHANGED',function(event,arg){
            //self variable is a workaround to access scope variable in events
                self.loadSMAssociatedDocumentsGrid();    
                //self.domain.currentSupplierNumber = self.smAssociatedDocumentsGridData[0].supplierNumber;           
           });  


        this.checkPrerequisites();
        if (this.vari) {
            this.smAssociatedDocumentsGridConfig = this.getListGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.smAssociatedDocumentsGridConfig = self.getListGridConfig(self.vari);
            });
        }
            
        this.smDomainData.smLine =  this.smAssociatedDocumentsGridData;
}
    
  getListGridConfig(){
    let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smAssociatedDocumentsService.getListGridColumns(this.vari[0]);
        gridConfig['selection'] =  { mode: 'multiple'};
        gridConfig['editing'] =  { mode: 'row', editEnabled: true};
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit'
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.smAssociatedDocumentsGridContainer);
            this.gridInstance = e.component;
            e.component.selectRowsByIndexes(0);
            var keys = this.gridInstance.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
                this.smRowData = e.component.getSelectedRowsData(0)[0];
                if(this.smRowData){
                    let rowData = this.smRowData;
                    super.setHeaderInfo(rowData.revision, rowData.smStatus, rowData.whoModified, rowData.dateModified, rowData.smWhoResp, rowData.businessUnit, rowData.smnumber);
                } 
            }        
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);           
            if(e.selectedRowsData.length){
                this.currentIndex = this.smAssociatedDocumentsGridData.indexOf(e.selectedRowsData[0]);
            }       
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            self.domain.setDomainData(e.data);
        }
        gridConfig['customizeColumns'] = (columns) =>  {
            $.each(columns, function (index, col) {
                if (col.dataField === 'supplierStatus') {
                    col.lookup = {
                        dataSource: self.supplierStatusList.supplierStatusCodes,
                        valueExpr: 'supplierStatus',
                        displayExpr: 'supplierStatus'
                    }
                }
                if (col.dataField === 'commRefNum') {
                    col.lookup = {
                        dataSource: self.commCodeList,
                        valueExpr: 'commRefNum',
                        displayExpr: 'commRefNum'
                    }
                }
            });
    } 
    gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);            
            this.rowToDelete = e.data;
            let associatedDocumentsDeleteRequestDTO = {
                businessUnit: this.userData.businessUnit,
                commRefNum: this.rowToDelete.commRefNum,
                siteCode: this.rowToDelete.siteCode,
                supplierNumber: this.rowToDelete.supplierNumber
            }
            this.dataService.deleteAssociatedDocumentsStatus(associatedDocumentsDeleteRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                $log.info('row deleted');
            });    
    
        }
    gridConfig['onInitNewRow'] = (e) => {

            let newRow = {};
            $log.info('onInitNewRow', e);     
            e.data.businessUnit = this.userData.businessUnit;
            e.component.columnOption("businessUnit", "allowEditing", false);
            e.data.whoModified = this.userData.loginId;
            e.component.columnOption("owner", "allowEditing", false);
            e.data.dateModified = new Date();
            e.component.columnOption("dateModified", "allowEditing", false);
        
            this.newRow = e.data;
            this.newRow.supplierNumber = this.domain.currentSupplierNumber;
            this.newRow.siteCode = this.domain.currentSiteCode;
            this.newRow.isSmCreating = 'T';
            this.newRow.isSmUpdating = 'F';
            this.newRow.srAssociatedDocumentsStatusPk = null;

            this.newRow.dateModified = this.newRow.dateModified? this.dateToFrmtDate(this.newRow.dateModified) : null;
            
    }

    gridConfig['rowUpdating'] = (e) => {
                $.each(e, function (index, col) {
                    if (col.dataField === 'hostOrganization') {
                        col.lookup = {
                            dataSource: this.hostOrganizationList,
                            valueExpr: 'pfCode',
                            displayExpr: 'pfCode'
                        }
                    }
                }
            )}
        return gridConfig;   
    }

     loadSMAssociatedDocumentsGrid() {
        let associatedDocumentsRequestDTO = {
            businessUnit: this.userData.businessUnit,
            supplierNumber: this.domain.currentSupplierNumber,
            siteCode: this.domain.currentSiteCode
        };
        //this.smAssociatedDocumentsGridData = this.dataService.getAssociatedDocumentsStatusList(associatedDocumentsRequestDTO)
        this.smAssociatedDocumentsGridData = this.dataService.getCommodityStatusList(associatedDocumentsRequestDTO)
        .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
                    this.smAssociatedDocumentsGridData = data.data.associatedDocumentsStatusResponseDTO;
                if (this.isSmViewOnly)
                {
                    this.setScreenViewOnly();
                }
            }
            });    

}
    
    clickAdd() {
        $log.info('clickAdd');
        this.shadowGrid = this.smAssociatedDocumentsGridData;
        this.gridInstance.addRow(this.smAssociatedDocumentsGridContainer);
    }
    
    clickPrevious() {
        $log.info('clickPrevious');
        if (this.currentIndex <= 0) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(--this.currentIndex);
    }
    
    clickNext() {
        $log.info('clickNext');
        if (this.currentIndex < 0 || this.currentIndex >= (this.smAssociatedDocumentsGridData.length-1)) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(++this.currentIndex);
        
    }
    
    clickFirst() {
        $log.info('clickFirst');
        if (this.currentIndex <= 0) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(0);     
    }

    clickLast() {
        $log.info('clickLast');
        if (this.currentIndex < 0 || this.currentIndex == (this.smAssociatedDocumentsGridData.length-1)) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(this.smAssociatedDocumentsGridData.length-1);     
    }

    setDomainData(result){
        this.smRecords = result;
    }

    getDomainData(){
        return this.smRecords;
    }

    rowValidation(){
        
        if (!this.newRow.commRefNum){
            this.warningMessage = this.vari[0].ENTER_COMM_CODE;
            angular.element('#warningMess').modal('show');
        }
        
        if (!this.newRow.supplierStatus){
            this.warningMessage = this.vari[0].ENTER_SUUPLIER_STATUS;
            angular.element('#warningMess').modal('show');
        }        
        return true;
    }

    saveData(){
        this.gridInstance.saveEditData();

        let obj = this.shadowGrid.find(o => o.commRefNum === this.newRow.commRefNum && o.commDesc );
     
        if (!this.newRow.commRefNum){
            this.warningMessage = this.vari[0].ENTER_COMM_CODE;
            angular.element('#warningMess').modal('show');
        } else if (obj) {
            this.warningMessage = this.vari[0].DUPLICATE;
            angular.element('#warningMess').modal('show');
        } else if (!this.newRow.supplierStatus){
            this.warningMessage = this.vari[0].ENTER_SUPPLIER_STATUS;
            angular.element('#warningMess').modal('show');
        } else {
            this.smAssociatedDocumentsGridData = this.dataService.saveAssociatedDocumentsStatus(this.newRow)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                    angular.element('#warnMess').modal('show');
                }   
            this.loadSMAssociatedDocumentsGrid();
            }); 
            
        }   
                
    }

    checkPrerequisites() {
        if (angular.isObject(this.domain.currentSiteCode)) {
            this.$state.go('error', { data: "SITE_CODE not set" });                    
            angular.element('#warnMess').modal('show');
        }
        if (angular.isObject(this.domain.currentSupplierNumber)) {
            this.$state.go('error', { data: "SUPPLIER not set" });                    
            angular.element('#warnMess').modal('show');
        }
    }

    dateToFrmtDate(dateObj) {
        if(dateObj){
            let date = new Date(dateObj);
            let frmtDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' +  date.getFullYear();
            return frmtDate;
        }else{
            return null;
        }
    }
    
    clickHideWarning() {
        angular.element('#warningMess').modal('hide');
    }

}

export default SmAssociatedDocumentsController;
