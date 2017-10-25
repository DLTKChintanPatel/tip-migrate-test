'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey, gridSelectRows, gridSaveEditData, initGridStateStoring, getToolBarConfig, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';

class SmListController extends SupplierMasterController {
    constructor(smPartCertificationService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('smPartCertification', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);

        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.supplierMasterDomain = suppliermasterdomain;
        this.smPartCertificationService = smPartCertificationService;
        this.smPartCertificationGridContainer = 'smPartCertificationGridContainer';
        let self = this;
        this.suppliermasterSelectedRow = this.domain.getSmRecord(); 
        this.gridCanEdit = true;
        
        if (this.vari) {
            this.smPartCertificationGridConfig = this.getPartCertGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.smPartCertificationGridConfig = self.getPartCertGridConfig(self.vari);
            });
        }
        this.initAttachmentBars();
        this.loadSupplierCertification();

        this.partNumberList = [
            {
                partNumber:"DDD001"
            },
            {
                partNumber:"NJP001"
            },
            {
                partNumber:"ANDY001"
            },
            {
                partNumber:"BADRI001"
            }
        ]

        $scope.$on('SITE_CODE_CHANGED',function(event,arg){
            //self variable is a workaround to access scope variable in events
            if(self.suppliermasterSelectedRow){
                self.loadSupplierCertification();
            }
        });
        this.applyMenuItemAccess();

    }

    initAttachmentBars() {
        this.commentAttachSettings = {
            isViewOnly: false,
            moduleType: "G",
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

    getPartCertGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smPartCertificationService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] = {
            mode: 'cell'
        }

        gridConfig['bindingOptions'] = {
            dataSource: 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding': 'vm.gridcanedit',
        }

        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['scrolling'] = true;

        // gridConfig['onContentReady'] = (e) => {
        //     $log.info('onContentReady', e);
        //     var dataGrid = getGridInstance(this.smPartCertificationGridContainer);
        //     var keys = dataGrid.getSelectedRowKeys();
        //     if (keys.length == 0) {
        //         e.component.selectRowsByIndexes(0);
        //         this.smRowData = e.component.getSelectedRowsData(0)[0];
        //         if (this.smRowData) {
        //             let defer = this.getSM(this.smRowData);
        //             defer.then(data => {
        //                 if (!data.message) {
        //                     this.domain.setDomainData(data);
        //                     let rowData = data.smResults;
        //                     super.setHeaderInfo(rowData.revision, rowData.smStatus, rowData.whoModified, rowData.dateModified, rowData.smWhoResp, rowData.businessUnit, rowData.smnumber);

        //                 }
        //             });
        //         }
        //     }
        // }
        gridConfig['customizeColumns'] = (columns) =>  {
            $.each(columns, function (index, col) {
                if (col.dataField === 'partNumber') {
                    col.lookup = {
                        dataSource: [],
                        valueExpr: 'partNumber',
                        displayExpr: 'partNumber'
                    }
                }
            });
        }
        gridConfig["onEditorPreparing"] = (e) => {
            if (e.parentType == 'dataRow' && e.dataField == 'partNumber') {
                $log.info('editorPrepared partNumber'); 
                e.editorName = "dxLookup" ;
                let eObj = e;
                e.editorOptions.onOpened = function(e){
                    $(".dx-lookup-search-wrapper .dx-texteditor-input").on('input',function(args){
                        let partNumber = $(".dx-lookup-search-wrapper .dx-texteditor-input").val();
                        let params = {
                            partNumber: partNumber,
                            businessUnit: self.userData.businessUnit
                        }
                        self.smPartCertificationService.getPartNumberList(params).then(data =>{
                            if(data.message){
                                $log.info('error retriving partnumberList', e); 
                            }
                            else{
                                eObj.editorOptions.dataSource.store._array = []
                                for(let i =0 ;i<data.gItemMasterList.length;i++){
                                    eObj.editorOptions.dataSource.store.insert(data.gItemMasterList[i])
                                }
                                eObj.editorOptions.displayExpr = 'partNumber',
                                eObj.editorOptions.valueExpr = 'partNumber'
                            }
                        })
                    });
                }
            }
        }
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);  
            let currentRow = gridGetRowIndexByKey(this.smPartCertificationGridContainer, e.key);
            if(this.selectedRowIndex !== currentRow){
                gridSelectRows(this.smPartCertificationGridContainer, e.key, false);
            }
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            this.gridInstance = getGridInstance(this.smPartCertificationGridContainer);
            var keys = this.gridInstance.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
                this.selectedRowIndex = 0;
            }
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            // let rows = gridGetSelectedRowsDataAll(this.smPartCertificationGridContainer);
            // this.selectedRowIndex = gridGetRowIndexByKey(this.smPartCertificationGridContainer, rows[0]);     
            
            if(e.selectedRowsData.length > 0){
                let currentRow = gridGetRowIndexByKey(this.smPartCertificationGridContainer, e.selectedRowsData[0]);
                if((typeof this.selectedRowIndex != 'undefined') && (this.selectedRowIndex !== currentRow) && (currentRow != -1)){
                    let dataGrid = getGridInstance(this.smPartCertificationGridContainer);
                    let hasEditData = dataGrid.hasEditData();
                    console.log('hasEditData', dataGrid.hasEditData());
                    // let deferred = gridSaveEditData(this.smPartCertificationGridContainer);
                    self.selectedRowIndex = currentRow;
                    // deferred.done(function (result) {
                    //     self.saveProcessCapability(true);
                    //     self.selectedRowIndex = currentRow; 
                    // });  
                    // this.updateViews();                    
                }
            }
            if(e.selectedRowsData.length == 0 && e.currentDeselectedRowKeys.length > 0){
                e.component.selectRowsByIndexes(this.selectedRowIndex);
            }
        }
        gridConfig['onRowUpdating'] = (e) => {
            $log.info('onRowUpdating', e);
        }
        gridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            let currentRow = gridGetRowIndexByKey(this.smPartCertificationGridContainer, e.key);
            if(this.selectedRowIndex != currentRow) {
                this.savePartCertification(true);
            }
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        }
        gridConfig['onRowRemoved'] = (e) => {
            $log.info('onRowRemoved', e);    
            // gridSaveEditData(this.smPartCertificationGridContainer);
            // this.saveProcessCapability(true);        
        }
        // gridConfig['stateStoring'] = initGridStateStoring(this, this.smPartCertificationGridContainer, this.smProcessCapabilityGridGenericName);                                                    
        // gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smPartCertificationGridContainer, this.smProcessCapabilityGridGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    loadSupplierCertification() {
        if(!this.suppliermasterSelectedRow){
            return;
        }
        let params = {
            loginId : this.userData.loginId,
            supplierNumber : this.suppliermasterSelectedRow.supplier,
            siteCode : this.domain.getCurrentSiteCode()? this.domain.getCurrentSiteCode(): null,
            businessUnit : this.userData.businessUnit,
            masterBusinessUnit : this.userData.masterBusinessUnit,
            manageBySiteCode : this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true: false
        }
        this.smPartCertificationGridData = {};
        this.smPartCertificationService.getSMPartCertificationData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                }else{
                    this.smPartCertificationGridData = data.pnCertifications;
                    // this.assingViewDataSources(this.criticalView, this.ratingSummary, this.adminDrawerView);
                }
            });
    }

    savePartCertification(hideLoadPanel){
        $log.info('savePartCertification');
        // this.fillMemoText();
        let request = {
            loginId : this.userData.loginId,
            businessUnit: this.userData.businessUnit,
            supplierNumber: this.suppliermasterSelectedRow.supplier, 
            siteCode: this.suppliermasterSelectedRow.siteCode, 
            partCertifications: this.smPartCertificationGridData
        }
        return this.smPartCertificationService.savePartCertification(request, hideLoadPanel)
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
                        this.smPartCertificationGridData = data.pnCertifications;
                    }
                }else{
                    // this.smPartCertificationGridData = data.pnCertifications;
                }
        });
    }

    // fillMemoText() {
    //     let row = this.getSelectedRow();
    //     if(row != null){ 
    //         row.commentText = this.commentText;
    //     }
    // }
    updateViews() {
        let row = this.getSelectedRow();
        this.updateMemoText(row);
        this.commentAttachSettings.attachmentGrp =   row.pnCertAttachmentGrp;
        // this.selectedRowIndex = gridGetRowIndexByKey(this.smProcessCapabilityGridContainer, row); 
    }
    
    updateMemoText(rowData) {
        let commentTextReqDto = {
            moduleType: "G",
            rStatus: "A",
            mtsn: rowData.pnCertMtsn,
            businessUnit: this.userData.businessUnit
        };
        if (commentTextReqDto.mtsn != null && commentTextReqDto.mtsn != 0) {
            this.smPartCertificationService.getMemoText(commentTextReqDto)
                .then(data => {
                    this.commentText = data.text;
                });
        } else {
            this.commentText = '';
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
        this.isSmPartCertiViewOnly = true;
        this.gridCanEdit = false;
    }


    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.smPartCertificationGridContainer);
        return rows[0];
    }

    updateCommentsText() {
        let row = this.getSelectedRow();
        if(row != null){
            row.commentTextChanged = true;
            row.commentText = this.commentText;
        }
    }

    saveCommentAttachments(attachmentGrp){
        let row = this.getSelectedRow();
        if(row != null){ 
            row.pnCertAttachmentGrp = attachmentGrp;
        }
    }

}

export default SmListController;
