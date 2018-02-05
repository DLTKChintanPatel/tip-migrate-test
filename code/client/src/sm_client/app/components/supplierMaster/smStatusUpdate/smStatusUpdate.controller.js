'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridAddRow, gridGetSelectedRowKeys , getGridInstance, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridSelectRows, gridSaveEditData, initGridStateStoring, getToolBarConfig } from '../../grid/grid.controller';


class SmStatusUpdateController extends SupplierMasterController {
    constructor(smStatusUpdateService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('smStatusUpdate', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);
        
        this.fromState = $stateParams.fromState;
        this.stateName = $state.current.name;
        this.supplierMasterDomain = suppliermasterdomain;
        this.smStatusUpdateService = smStatusUpdateService;
        this.smSupplierStatusGridContainer = this.enums.SUPPLIER_STATUS_GRID_CONTAINER;
        this.smSupplierStatusGridGenericName = this.enums.SUPPLIER_STATUS_GRID_GENERIC_NAME;
        this.statusCodes = [];
        if (this.vari) {
            this.smSupplierStatusGridConfig = this.getListGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.smSupplierStatusGridConfig = self.getListGridConfig(self.vari);
            });
        }
        if (!this.domain.accessMap.tsPartStatus7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { data: this.warningMessage });  
        } else if (this.domain.accessMap.tsPartStatus7 == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmStatusUpdateViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmStatusUpdateViewOnly;
        this.loadStatusCodeList();

        this.suppliermasterSelectedRow = this.supplierMasterDomain.getSmRecord();   
        if(this.suppliermasterSelectedRow){
            this.loadSupplierStatus();            
        } 

        let self = this;
        $scope.$on('SITE_CODE_CHANGED',function(event,arg){
            //self variable is a workaround to access scope variable in events
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit ) {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmStatusUpdateViewOnly = !self.userCanEdit;
                if ( self.isSmStatusUpdateViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, {reload: self.stateName});
                }
            }
            if(self.suppliermasterSelectedRow){
                self.loadSupplierStatus();                
            }
        });

        $scope.$on('SUPPLIER_CHANGED',function(event,arg){
            //self variable is a workaround to access scope variable in events
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit ) {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmStatusUpdateViewOnly = !self.userCanEdit;
                if ( self.isSmStatusUpdateViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    this.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, {reload: self.stateName});
                }
            }
            if(self.suppliermasterSelectedRow){
                self.loadSupplierStatus();                
            }
        });
        this.applyMenuItemAccess();     
    }
    
    getListGridConfig(){
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smStatusUpdateService.getSupplierStatusGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['editing'] =  {
            mode: 'cell'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit'
        }
        gridConfig['customizeColumns'] = (columns) =>  {
                $.each(columns, function (index, col) {
                    if (col.dataField === 'supplierStatus') {
                        col.lookup = {
                            dataSource: self.statusCodes,
                            valueExpr: 'supplierStatus',
                            displayExpr: 'supplierStatus'
                        }
                    }
                });
        }
        gridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing', e);            
            if(e.parentType == "dataRow"){
                e.editorOptions.disabled = !e.row.inserted;
            }
            if (e.dataField == "supplierStatus") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    self.onStatusCodeChange(args.value);
                }
            }
        }
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);  
            let currentRow = gridGetRowIndexByKey(this.smSupplierStatusGridContainer, e.key);
            if(this.selectedRowIndex !== currentRow){
                gridSelectRows(this.smSupplierStatusGridContainer, e.key, false);
            }
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            // this.gridInstance = getGridInstance(this.smSupplierStatusGridContainer);
            // var keys = this.gridInstance.getSelectedRowKeys();
            // if(keys.length == 0){
            //     e.component.selectRowsByIndexes(0);
            //     this.selectedRowIndex = 0;
            // }
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            // let rows = gridGetSelectedRowsDataAll(this.smSupplierStatusGridContainer);
            // this.selectedRowIndex = gridGetRowIndexByKey(this.smSupplierStatusGridContainer, rows[0]);     
            
            // if(e.selectedRowsData.length > 0){
            //     let currentRow = gridGetRowIndexByKey(this.smSupplierStatusGridContainer, e.selectedRowsData[0]);
            //     if((typeof this.selectedRowIndex != 'undefined') && (this.selectedRowIndex !== currentRow) && (currentRow != -1)){
            //         let dataGrid = getGridInstance(this.smSupplierStatusGridContainer);
            //         let hasEditData = dataGrid.hasEditData();
            //         console.log('hasEditDataaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa ', dataGrid.hasEditData());
            //         let deferred = gridSaveEditData(this.smSupplierStatusGridContainer);
            //         deferred.done(function (result) {
            //             self.saveSupplierStatus(true);
            //             self.selectedRowIndex = currentRow; 
            //         });  
            //         this.updateViews();                    
            //     }
            // }
            // if(e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0){
            //     e.component.selectRowsByIndexes(this.selectedRowIndex);
            // }
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        gridConfig['onRowRemoved'] = (e) => {
            $log.info('onRowRemoved', e);    
            gridSaveEditData(this.smSupplierStatusGridContainer);
            this.saveSupplierStatus(true);        
        }
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.data.loginid = this.userData.loginId;                
            e.data.businessUnit = this.userData.businessUnit;
            e.data.CDatetime = this.dateToFrmtDate(new Date());  
        }
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            let defer = $.Deferred();            
            this.validateNewStatus(e.data, defer);
            e.cancel = defer.promise();
        }
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.saveSupplierStatus(e.data);
        }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.smSupplierStatusGridContainer, this.smSupplierStatusGridGenericName);                                                    
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smSupplierStatusGridContainer, this.smSupplierStatusGridGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;   
    }

    loadSupplierStatus() {
        this.smSupplierStatusGridData = [];
        let request = {
            loginId : this.userData.loginId,
            supplierNumber : this.suppliermasterSelectedRow.supplier,
            siteCode : this.domain.getCurrentSiteCode()? this.domain.getCurrentSiteCode(): null,            
            businessUnit : this.domain.supplierBusinessUnit,
            masterBusinessUnit : this.userData.masterBusinessUnit,
            manageSupplierBySiteCode : this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true: false,
            defaultBusinessUnitSiteCode : this.userData.businessUnitObj.defaultSiteCode
        }
        // TODO wrong manageSupplierBySiteCode, should be from supplierBusinessUnit, not user
        this.smStatusUpdateService.loadSupplierStatus(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    if (data.message.indexOf("exception") >= 0) {
                        this.warningMessage = data.message;
                    } else {
                        this.warningMessage = this.vari[0][data.message];
                    }
                    this.$state.go('error', { data:  this.warningMessage });                    
                } else {
                    this.smSupplierStatusGridData = data.supplierStatusList;
                }
            });
    }

    loadStatusCodeList(){
        let params = {
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit,
            statusCodeType : 'SUPPLIER'
        }
        this.smStatusUpdateService.getSupplierStatusList(params)
            .then(data => {
                $log.info('Received: ', data);
                this.statusCodes = data.supplierStatusCodes;
        });
    }

    saveSupplierStatus(rowData) {
        rowData.VNumber = this.suppliermasterSelectedRow.supplier;
        rowData.siteCode = this.suppliermasterSelectedRow.siteCode;
        let request = {
            loginId : this.userData.loginId,
            businessUnit: this.userData.businessUnit,
            masterBusinessUnit: this.userData.masterBusinessUnit,
            supplierNumber: this.suppliermasterSelectedRow.supplier, 
            siteCode: this.suppliermasterSelectedRow.siteCode, 
            manageSupplierBySiteCode: this.userData.businessUnitObj.activateSupplierBySiteCode === 'T'? true:false, 
            defaultBusinessUnitSiteCode: this.userData.businessUnitObj.defaultSiteCode,
            supplierStatus: rowData
        }
        return this.smStatusUpdateService.saveSupplierStatus(request, true)
            .then(data => {
                $log.info('Received: ', data);
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    angular.element('#warningMess').modal('show');
                    if (data.messageType == 'INFO'){
                        this.smSupplierStatusGridData = data.supplierSupplierStatus;
                    }
                }else{
                    this.loadStatusCodeList();
                }
        });
    }

    clickAdd() {
        $log.info('clickAdd');
        
        gridAddRow(this.smSupplierStatusGridContainer);
        //this.smPartStatusGridConfig.gridAddRow(this.smPartStatusGridContainer);
        
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.smSupplierStatusGridContainer);
        return rows[0];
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

    onStatusCodeChange(val){
        var dataGrid = getGridInstance(this.smSupplierStatusGridContainer);
        let self = this;
        for (var i = 0; i < self.statusCodes.length; i++) { 
            var statusCodeDetails = self.statusCodes[i];
            if (statusCodeDetails.supplierStatus !== val) {
                continue;
            }
            dataGrid.cellValue(0, "supplierStatus", statusCodeDetails.supplierStatus);
            dataGrid.cellValue(0, "newStatus", statusCodeDetails.statusCode);
            dataGrid.cellValue(0, "statusDescription", statusCodeDetails.statusDesc); 
            break;
        }
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if(this.userData.restrictSupplier && this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V"){
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmStatusUpdateViewOnly = true;
        this.gridCanEdit = false;
    }

    validateNewStatus(rowData, defer){
        this.warningMessage = '';
        if(!rowData.supplierStatus){
            this.warningMessage = this.vari[0].SUPPLIER_STATUS_BLANK_WARN;
        }
        if(!rowData.creason){
            this.warningMessage = this.vari[0].REASON_STATUS_CHANGED_BLANK_WARN;
        }
        if(this.warningMessage){
            defer.reject(this.warningMessage);            
        }else{
            defer.resolve();
        }
        
        // return this.warningMessage? false : true;
    }

}

export default SmStatusUpdateController;
