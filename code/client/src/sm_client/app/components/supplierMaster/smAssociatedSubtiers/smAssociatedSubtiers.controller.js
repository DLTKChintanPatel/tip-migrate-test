'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import ComponentController from '../../components.controller';

class SmAssociatedSubtiersController extends SupplierMasterController {
    constructor(smAssociatedSubtiersService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('smAssociatedSubtiers', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);
        
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.smAssociatedSubtiersService = smAssociatedSubtiersService;
        this.smAssociatedSubtiersGridContainer = 'smAssociatedSubtiersGridContainer';

        this.userData = this.dataService.getUser().getUserData();
        this.scope = {};
        this.smLineItem = {};
        this.currentIndex = 0;
        this.smDomainData =  {};
        this.smDomainData.smLine =  {};
        this.gridCanEdit = false;
    
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });   

        let self = this;                
        $scope.$on('SITE_CODE_CHANGED',function(event,arg){
            //self variable is a workaround to access scope variable in events
                self.loadSMAssociatedSubtiersGrid();    
                //self.domain.currentSupplierNumber = self.smAssociatedSubtiersGridData[0].supplierNumber;           
           });  
        
        if (!this.userData.menuAccessMap.SRtsSubtierlist7) {
            this.userCanEdit = false;
            this.warningMessage = "You are not authorized to access Associated Subtiers";
            this.$state.go('error', { data: this.warningMessage });  
        } else if (this.userData.menuAccessMap.SRtsSubtierlist7.accessType == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        $log.info("SRtsSubtierlist7: " + this.userData.menuAccessMap.SRtsSubtierlist7.accessType);
        
        if ( ! this.domain.currentSiteCode ) {
            this.userCanEdit = false;
        }

        this.subtAdd = true;
        this.subtDel = false;
        this.subtSave = false;
        this.subtCancel = false;
        this.checkPrerequisites();

        if (this.vari) {
            this.smAssociatedSubtiersGridConfig = this.getListGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.smAssociatedSubtiersGridConfig = self.getListGridConfig(self.vari);
            });
        }

        this.loadSMAssociatedSubtiersGrid();
        this.applyMenuItemAccess(); 
            
        this.smDomainData.smLine =  this.smAssociatedSubtiersGridData;
        
}
    
  getListGridConfig(vari){
    let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smAssociatedSubtiersService.getListGridColumns(this.vari[0]);
        gridConfig['selection'] =  { mode: 'single'};
        gridConfig['editing'] =  { mode: 'row', editEnabled: false};
        gridConfig['sorting'] = { mode: 'none'};
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': 'vm.gridcanedit'
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.smAssociatedSubtiersGridContainer);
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
                this.currentIndex = this.smAssociatedSubtiersGridData.indexOf(e.selectedRowsData[0]);
                if ( e.selectedRowsData[0].tier == 1 ) {
                    self.subtDel = true;
                } else {
                    self.subtDel = false;
                }
                
            }       
        }
        // gridConfig['onRowClick'] = (e) => {
        //     $log.info('onRowClick', e);
        //     self.domain.setDomainData(e.data);
        // }
        // gridConfig['customizeColumns'] = (columns) =>  {
        //     $.each(columns, function (index, col) {
        //         if (col.dataField === 'supplierStatus') {
        //             col.lookup = {
        //                 dataSource: self.supplierStatusList.supplierStatusCodes,
        //                 valueExpr: 'supplierStatus',
        //                 displayExpr: 'supplierStatus'
        //             }
        //         }
        //         if (col.dataField === 'commRefNum') {
        //             col.lookup = {
        //                 dataSource: self.commCodeList,
        //                 valueExpr: 'commRefNum',
        //                 displayExpr: 'commRefNum'
        //             }
        //         }
        //     });
        // }
        // gridConfig['onRowRemoving'] = (e) => {
        //     $log.info('onRowRemoving', e);            
        //     this.rowToDelete = e.data;
        //     let associatedSubtiersDeleteRequestDTO = {
        //         businessUnit: this.userData.businessUnit,
        //         commRefNum: this.rowToDelete.commRefNum,
        //         siteCode: this.rowToDelete.siteCode,
        //         supplierNumber: this.rowToDelete.supplierNumber
        //     }
        //     this.dataService.deleteAssociatedSubtiersStatus(associatedSubtiersDeleteRequestDTO)
        //     .then(data => {
        //         $log.info('Received: ', data);
        //         if (data.message) {
        //             this.$state.go('error', { data: data.message });                    
        //         }
        //         $log.info('row deleted');
        //     });    
    
        // }
        // gridConfig['onInitNewRow'] = (e) => {

        //     let newRow = {};
        //     $log.info('onInitNewRow', e);     
        //     e.data.businessUnit = this.userData.businessUnit;
        //     e.component.columnOption("businessUnit", "allowEditing", false);
        //     e.data.whoModified = this.userData.loginId;
        //     e.component.columnOption("owner", "allowEditing", false);
        //     e.data.dateModified = new Date();
        //     e.component.columnOption("dateModified", "allowEditing", false);
        
        //     this.newRow = e.data;
        //     this.newRow.supplierNumber = this.domain.currentSupplierNumber;
        //     this.newRow.siteCode = this.domain.currentSiteCode;
        //     this.newRow.isSmCreating = 'T';
        //     this.newRow.isSmUpdating = 'F';
        //     this.newRow.srAssociatedSubtiersStatusPk = null;

        //     this.newRow.dateModified = this.newRow.dateModified? this.dateToFrmtDate(this.newRow.dateModified) : null;
            
        // }

        // gridConfig['rowUpdating'] = (e) => {
        //         $.each(e, function (index, col) {
        //             if (col.dataField === 'hostOrganization') {
        //                 col.lookup = {
        //                     dataSource: this.hostOrganizationList,
        //                     valueExpr: 'pfCode',
        //                     displayExpr: 'pfCode'
        //                 }
        //             }
        //         }
        //     )
        // }
        return gridConfig;   
    }

     loadSMAssociatedSubtiersGrid() {
        let associatedSubtiersRequestDTO = {
            businessUnit: this.userData.businessUnit,
            supplierNumber: this.domain.currentSupplierNumber,
            siteCode: this.domain.currentSiteCode
        };
        this.smAssociatedSubtiersGridData = this.dataService.getSupplierSubtiersList(associatedSubtiersRequestDTO)
        .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
                    this.smAssociatedSubtiersGridData = data.data.subtiers;
                if (this.isSmViewOnly)
                {
                    this.setScreenViewOnly();
                }
            }
            });    

}
    
    clickAdd() {
        $log.info('clickAdd');
        this.shadowGrid = this.smAssociatedSubtiersGridData;
        this.gridInstance.addRow(this.smAssociatedSubtiersGridContainer);
        this.subtAdd = false;
        this.subtDel = false;
        this.subtSave = true;
        this.subtCancel = true;
    }

    clickDelete(deleteConfirmed) {
        if (deleteConfirmed) {
            angular.element('#confirmMess').modal('hide');
        }
        var self = this;
        var dataGrid = getGridInstance(this.smAssociatedSubtiersGridContainer);
        var rdata = dataGrid.getSelectedRowsData();
        $log.info('rdata length: ' + rdata.length);
        if (rdata.length == 1){
            // Check that tier == 1, if not error
            var tier = rdata[0].tier;
            if ( tier > 1 ) {
                this.warningMessage = this.vari[0].SUBTIER_LEVEL_FAILURE;
                angular.element('#warningMess').modal('show');
                return;
            } 
            // Confirm the delete
            if(!deleteConfirmed){
                this.confirmMessage =  this.vari[0].SUBTIER_DELETE_WARN;
                angular.element('#confirmMess').modal('show');
                $log.info("deleteConfirmed: " + this.confirmMessage);
                return;
            }
            // build params
            let delNum = rdata[0].supplierNumber;
            let SubtierSupplierDeleteDTO = {
                supplierNumber: this.domain.currentSupplierNumber,
                businessUnit: this.userData.businessUnit,
                siteCode: this.domain.currentSiteCode,
                delSubtierNumber: delNum
            };
            // make call to delete the subtier relationship
            // this.smAssociatedSubtiersGridData = 
            this.dataService.delSupplierSubtier(SubtierSupplierDeleteDTO)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.data.message) {
                        let tmp = data.data.message;
                        $log.info('message: ' + tmp);
                        this.warningMessage = this.vari[0][tmp];
                        if ( !this.warningMessage ) {
                            this.warningMessage = tmp;
                        } 
                        angular.element('#warningMess').modal('show');
                        return;           
                    }else{
                        this.smAssociatedSubtiersGridData = data.data.subtiers;
                    }
                });   
            this.subtAdd = true;
            this.subtDel = false;
            this.subtSave = false;
            this.subtCancel = false;
        }

    }

    clickSave() {
        var dataGrid = getGridInstance(this.smAssociatedSubtiersGridContainer);
        $log.info('saveSubtier'); 
        // Validate that a supplier number was provided
        var newNum = dataGrid.cellValue(0, "supplierNumber");
        if ( ! newNum ) {
            this.warningMessage = this.vari[0].SUPPLIER_NUMBER_REQUIRED;
            angular.element('#warningMess').modal('show');
            $log.info('warn: ', this.warningMessage);
            this.subtAdd = false;
            this.subtDel = false;
            this.subtSave = true;
            this.subtCancel = true;
            return;
        }
        if ( ! this.domain.currentSiteCode ) {
            this.warningMessage = this.vari[0].SUBTIER_PRIMARY_SITE;
            angular.element('#warningMess').modal('show');
            dataGrid.cancelEditData();
            this.subtAdd = false;
            this.subtDel = false;
            this.subtSave = false;
            this.subtCancel = false;
            return;
        }
        // build dto for create request
        let SubtierSupplierAddDTO = {
            supplierNumber: this.domain.currentSupplierNumber,
            businessUnit: this.userData.businessUnit,
            siteCode: this.domain.currentSiteCode,
            newSubtierNumber: newNum
        };
        // call to create
        //this.smAssociatedSubtiersGridData = 
        this.dataService.addSupplierSubtier(SubtierSupplierAddDTO)
            .then(data => {
                $log.info('Received: ', data);
                if ( data.data.message ) {
                    // this.$state.go('error', { data: data.message });
                    let tmp = data.data.message;
                    $log.info('message: ' + tmp);
                    this.warningMessage = this.vari[0][tmp];
                    if ( !this.warningMessage ) {
                        this.warningMessage = tmp;
                        dataGrid.cancelEditData();
                        this.subtAdd = true;
                        this.subtDel = false;
                        this.subtSave = false;
                        this.subtCancel = false;
                    } else {
                        this.subtAdd = false;
                        this.subtDel = false;
                        this.subtSave = true;
                        this.subtCancel = true
                    }
                    angular.element('#warningMess').modal('show');
                    ;
                    return;                  
                } else {
                    dataGrid.cancelEditData();
                    this.smAssociatedSubtiersGridData = data.data.subtiers;
                }
            });   
        this.subtAdd = true;
        this.subtDel = false;
        this.subtSave = false;
        this.subtCancel = false;
    }

    clickCancel() {
        var dataGrid = getGridInstance(this.smAssociatedSubtiersGridContainer);
        $log.info('cancelAddSubtier'); 
        dataGrid.cancelEditData();
        this.subtAdd = true;
        this.subtDel = true;
        this.subtSave = false;
        this.subtCancel = false;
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
        if (this.currentIndex < 0 || this.currentIndex >= (this.smAssociatedSubtiersGridData.length-1)) {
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
        if (this.currentIndex < 0 || this.currentIndex == (this.smAssociatedSubtiersGridData.length-1)) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(this.smAssociatedSubtiersGridData.length-1);     
    }

    setDomainData(result){
        this.smRecords = result;
    }

    getDomainData(){
        return this.smRecords;
    }

    // rowValidation(){
        
    //     if (!this.newRow.commRefNum){
    //         this.warningMessage = this.vari[0].ENTER_COMM_CODE;
    //         angular.element('#warningMess').modal('show');
    //     }
        
    //     if (!this.newRow.supplierStatus){
    //         this.warningMessage = this.vari[0].ENTER_SUUPLIER_STATUS;
    //         angular.element('#warningMess').modal('show');
    //     }        
    //     return true;
    // }

    // saveData(){
    //     this.gridInstance.saveEditData();

    //     let obj = this.shadowGrid.find(o => o.commRefNum === this.newRow.commRefNum && o.commDesc );
     
    //     if (!this.newRow.commRefNum){
    //         this.warningMessage = this.vari[0].ENTER_COMM_CODE;
    //         angular.element('#warningMess').modal('show');
    //     } else if (obj) {
    //         this.warningMessage = this.vari[0].DUPLICATE;
    //         angular.element('#warningMess').modal('show');
    //     } else if (!this.newRow.supplierStatus){
    //         this.warningMessage = this.vari[0].ENTER_SUPPLIER_STATUS;
    //         angular.element('#warningMess').modal('show');
    //     } else {
    //         this.smAssociatedSubtiersGridData = this.dataService.saveAssociatedSubtiersStatus(this.newRow)
    //         .then(data => {
    //             $log.info('Received: ', data);
    //             if (data.message) {
    //                 this.$state.go('error', { data: data.message });                    
    //                 angular.element('#warnMess').modal('show');
    //             }   
    //         this.loadSMAssociatedSubtiersGrid();
    //         }); 
            
    //     }   
                
    // }

    checkPrerequisites() {
        if (angular.isObject(this.domain.currentSiteCode)) {
            this.subtAdd = true;
            this.$state.go('error', { data: "SITE_CODE not set" });                    
            angular.element('#warnMess').modal('show');
        }
        if (angular.isObject(this.domain.currentSupplierNumber)) {
            this.$state.go('error', { data: "SUPPLIER not set" });                    
            angular.element('#warnMess').modal('show');
        }
    }

    // dateToFrmtDate(dateObj) {
    //     if(dateObj){
    //         let date = new Date(dateObj);
    //         let frmtDate = (date.getMonth() + 1) + '/' + date.getDate() + '/' +  date.getFullYear();
    //         return frmtDate;
    //     }else{
    //         return null;
    //     }
    // }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if(this.userData.restrictSupplier && this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V"){
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmAssocSubViewOnly = true;
        this.smAssociatedSubtiersgridCanEdit = false;
    }
    
    clickHideWarning() {
        angular.element('#warningMess').modal('hide');
    }

    clickDeleteConfirm() {
        this.deleteConfirmed = true;
        angular.element('#confirmMess').modal('hide');
    }

}

export default SmAssociatedSubtiersController;
