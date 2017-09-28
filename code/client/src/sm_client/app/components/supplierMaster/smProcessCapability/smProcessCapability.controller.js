'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridSelectRows, gridSaveEditData } from '../../grid/grid.controller';

class SmProcessCapabilityController extends SupplierMasterController {
    constructor(smProcessCapabilityService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location) {
        super('smProcessCapability', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location);
        
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.supplierMasterDomain = suppliermasterdomain;
        this.smProcessCapabilityService = smProcessCapabilityService;
        this.smProcessCapabilityGridContainer = 'smProcessCapabilityGridContainer';
        this.smTypeListGridContainer = 'smTypeListGridContainer';
        this.smProcessCapabilityGridConfig = this.getListGridConfig();
        this.gridCanEdit = true;
        this.initAttachmentBars();
        this.loadCapabilityList();

        this.suppliermasterSelectedRow = this.supplierMasterDomain.getSmRecord();        
        this.loadProcessCapabilities(this.suppliermasterSelectedRow);
    }

    initAttachmentBars() {
        this.commentAttachSettings = {
            isViewOnly: false,
            moduleType: "CA",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        super.setupAttachBars(this.commentAttachSettings);
    }
        
  getListGridConfig(){
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smProcessCapabilityService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'cell'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',  
            'editing.allowDeleting': 'vm.gridcanedit', 
            'editing.allowAdding': false, 
        }
        gridConfig['customizeColumns'] = (columns) =>  {
                $.each(columns, function (index, col) {
                    if (col.dataField === 'status') {
                        col.lookup = {
                            dataSource: self.capabilityCodes,
                            valueExpr: 'statusCode',
                            displayExpr: 'statusCode'
                        }
                    }
                });
        }
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);  
            let currentRow = gridGetRowIndexByKey(this.smProcessCapabilityGridContainer, e.key);
            if(this.selectedRowIndex !== currentRow){
                gridSelectRows(this.smProcessCapabilityGridContainer, e.key, false);
            }
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.smProcessCapabilityGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
                this.selectedRowIndex = 0;
            }
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            // let rows = gridGetSelectedRowsDataAll(this.smProcessCapabilityGridContainer);
            // this.selectedRowIndex = gridGetRowIndexByKey(this.smProcessCapabilityGridContainer, rows[0]);     
            
            if(e.selectedRowsData.length > 0){
                let currentRow = gridGetRowIndexByKey(this.smProcessCapabilityGridContainer, e.selectedRowsData[0]);
                if((typeof this.selectedRowIndex != 'undefined') && (this.selectedRowIndex !== currentRow) && (currentRow != -1)){
                    let dataGrid = getGridInstance(this.smProcessCapabilityGridContainer);
                    let hasEditData = dataGrid.hasEditData();
                    console.log('hasEditDataaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa ', dataGrid.hasEditData());
                    let deferred = gridSaveEditData(this.smProcessCapabilityGridContainer);
                    deferred.done(function (result) {
                        self.saveProcessCapability(true);
                        self.selectedRowIndex = currentRow; 
                    });  
                    this.updateViews();                    
                }
            }
            if(e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0){
                e.component.selectRowsByIndexes(this.selectedRowIndex);
            }
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        gridConfig['onRowRemoved'] = (e) => {
            $log.info('onRowRemoved', e);    
            gridSaveEditData(this.smProcessCapabilityGridContainer);
            this.saveProcessCapability(true);        
        }

        return gridConfig;   
    }

    loadProcessCapabilities(params) {
        this.smProcessCapabilityGridData = [];
        this.store = [];
        this.smProcessCapabilityService.loadProcessCapabilities(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
                    this.smProcessCapabilityGridData = data.supplierProcessCapability;
                }
            });
    }

    loadCapabilityList(){
        let params = {
            loginId : this.userData.loginId,
            businessUnit : this.userData.businessUnit
        }
        this.capabilityCodes = [];
        this.smProcessCapabilityService.getCapabilities(params)
            .then(data => {
                $log.info('Received: ', data);
                this.capabilityCodes = data.capabilityCodes;
        });
    }

    saveProcessCapability(hideLoadPanel) {
        $log.info('saveTaskPlans');
        this.fillMemoText();
        let request = {
            loginId : this.userData.loginId,
            businessUnit: this.userData.businessUnit,
            // supplierNumber: this.suppliermasterSelectedRow.supplier, 
            // siteCode: this.suppliermasterSelectedRow.siteCode, 
            supplierNumber: '9',            
            siteCode: 'MFG SITE1',
            processCapabilities: this.smProcessCapabilityGridData
        }
        return this.smProcessCapabilityService.saveProcessCapability(request, hideLoadPanel)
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
                }else{
                    this.smProcessCapabilityGridData = data.supplierProcessCapabilities;
                    // this.resetRevisionFlag();
                    // this.updateViews();
                }
        });
    }

    updateCommentsText() {
        let row = this.getSelectedRow();
        if(row != null){
            row.commentsRevised = true;
            row.commentsText = this.commentsText;
        }
    }

    fillMemoText() {
        let row = this.getSelectedRow();
        if(row != null){ 
            row.commentsText = this.commentsText;
        }
    }

    updateViews() {
        let row = this.getSelectedRow();
        this.updateMemoText(row);
        this.commentAttachSettings.attachmentGrp =   row.attachmentGrp;
        // this.selectedRowIndex = gridGetRowIndexByKey(this.smProcessCapabilityGridContainer, row); 
    }
    

    updateMemoText(rowData) {
        let commentTextReqDto = {
            moduleType: "G",
            rStatus: "A",
            mtsn: rowData.processMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (commentTextReqDto.mtsn != null && commentTextReqDto.mtsn != 0) {
            this.smProcessCapabilityService.getMemoText(commentTextReqDto)
                .then(data => {
                    this.commentsText = data.text;
                });
        } else {
            this.commentsText = '';
        }
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.smProcessCapabilityGridContainer);
        return rows[0];
    }

    saveCommentAttachments(attachmentGrp){
        let row = this.getSelectedRow();
        if(row != null){ 
            row.attachmentGrp = attachmentGrp;
        }
    }
}

export default SmProcessCapabilityController;
