'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridSelectRows, gridSaveEditData, initGridStateStoring, getToolBarConfig } from '../../grid/grid.controller';


class SmStatusUpdateController extends SupplierMasterController {
    constructor(smStatusUpdateService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location) {
        super('smStatusUpdate', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location);
        
        this.fromState = $stateParams.fromState;
        this.supplierMasterDomain = suppliermasterdomain;
        this.smStatusUpdateService = smStatusUpdateService;
        this.smSupplierStatusGridContainer = this.enums.SUPPLIER_STATUS_GRID_CONTAINER;
        this.smSupplierStatusGridGenericName = this.enums.SUPPLIER_STATUS_GRID_GENERIC_NAME;
        this.smSupplierStatusGridConfig = this.getListGridConfig();
        this.gridCanEdit = true;
        this.loadStatusCodeList();

        this.suppliermasterSelectedRow = this.supplierMasterDomain.getSmRecord();   
        if(this.suppliermasterSelectedRow){
            this.loadSupplierStatus();            
        } 
        let self = this;
        $scope.$on('SITE_CODE_CHANGED',function(event,arg){
            //self variable is a workaround to access scope variable in events
            if(self.suppliermasterSelectedRow){
                self.loadSupplierStatus();                
            }
        });     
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
            'editing.allowAdding': 'vm.gridcanedit'
        }
        gridConfig['customizeColumns'] = (columns) =>  {
                // $.each(columns, function (index, col) {
                //     if (col.dataField === 'status') {
                //         col.lookup = {
                //             dataSource: self.capabilityCodes,
                //             valueExpr: 'statusCode',
                //             displayExpr: 'statusCode'
                //         }
                //     }
                // });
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
            businessUnit : this.userData.businessUnit,
            masterBusinessUnit : this.userData.masterBusinessUnit,
            manageSupplierBySiteCode : this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true: false,
            defaultBusinessUnitSiteCode : this.userData.defaultSiteCode
        }
        this.smStatusUpdateService.loadSupplierStatus(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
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
        this.status = [];
        this.smStatusUpdateService.getSupplierStatusList(params)
            .then(data => {
                $log.info('Received: ', data);
                this.capabilityCodes = data.supplierStatusCodes;
        });
    }

    saveSupplierStatus(hideLoadPanel) {
        $log.info('saveTaskPlans');
        this.fillMemoText();
        let request = {
            loginId : this.userData.loginId,
            businessUnit: this.userData.businessUnit,
            supplierNumber: this.suppliermasterSelectedRow.supplier, 
            siteCode: this.suppliermasterSelectedRow.siteCode, 
            supplierStatus: this.smSupplierStatusGridData
        }
        return this.smStatusUpdateService.saveSupplierStatus(request, hideLoadPanel)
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
                    this.smSupplierStatusGridData = data.supplierSupplierStatus;
                }
        });
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.smSupplierStatusGridContainer);
        return rows[0];
    }

    clickPrevious() {
        $log.info('clickPrevious');
        if (this.selectedRowIndex <= 0) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(this.selectedRowIndex-1);
    }

    clickNext() {
        $log.info('clickNext');
        if (this.selectedRowIndex < 0 || this.selectedRowIndex >= (this.smSupplierStatusGridData.length-1)) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(this.selectedRowIndex + 1);
    }

    clickFirst() {
        $log.info('clickFirst');
        if (this.selectedRowIndex <= 0) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(0);     
    }

    clickLast() {
        $log.info('clickLast');
        if (this.selectedRowIndex < 0 || this.selectedRowIndex == (this.smSupplierStatusGridData.length-1)) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(this.smSupplierStatusGridData.length-1);     
    }
}

export default SmStatusUpdateController;
