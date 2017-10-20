'use strict';
import $log from 'hlog';
import 'angular-ui';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import ComponentController from '../../components.controller';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

class SmAssociatedDocumentsController extends SupplierMasterController {
    constructor(smAssociatedDocumentsService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $uibModal) {
        super('smAssociatedDocuments', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $uibModal);
        
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.smAssociatedDocumentsService = smAssociatedDocumentsService;
        this.smAssociatedDocumentsGridContainer = 'smAssociatedDocumentsGridContainer';
        this.smAssociatedDocumentsGridConfig = this.getListGridConfig();
        
        this.userData = this.dataService.getUser().getUserData();
        this.scope = {};
        this.smLineItem = {};
        this.currentIndex = 0;
        this.smDomainData =  {};
        this.smLineItem = {};
        this.smRecord = {};
        this.smDomainData.smLine =  {};
        this.gridCanEdit = true;
        var thisScope = $scope;
        this.$uibModal = $uibModal;
        
        
    
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });   

        let self = this;                
        $scope.$on('SITE_CODE_CHANGED',function(event,arg){
            //self variable is a workaround to access scope variable in events
                self.loadSMAssociatedDocumentsGrid();    
                //self.domain.currentSupplierNumber = self.smAssociatedDocumentsGridData[0].supplierNumber;
                //self.setupAttachBars(this.resultAttachSettings);           
           });  


        this.checkPrerequisites();
        this.smAssociatedDocumentsGridConfig = this.getListGridConfig();

        this.loadSMAssociatedDocumentsGrid();
            
        this.smDomainData.smLine =  this.smAssociatedDocumentsGridData;
        this.loadUILayout();
        this.initAttachmentBars();

        this.resultAttachSettings = {
            isViewOnly: false,
            moduleType: "DM",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            siteCode: "",
            supplierNumber: "",
            viewingDoc: false
        };

        this.setupAttachBars(this.resultAttachSettings);  
        
        
        //this.loadGetMaxDmRepository();
        //this.loadGetMaxDmDocument();
        //this.addDmDocument();
        
}

loadGetMaxDmRepository() {
    let associatedDocumentsRequestDTO = {
        businessUnit: this.userData.businessUnit
    };
    this.jeff = this.dataService.getMaxDmRepository(associatedDocumentsRequestDTO)
    .then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.$state.go('error', { data: data.message });                    
            }else{
                this.jeff = data.data;
            if (this.isSmViewOnly)
            {
                this.setScreenViewOnly();
            }
        }
        });    

}

loadGetMaxDmDocument() {
    let associatedDocumentsRequestDTO = {
        businessUnit: this.userData.businessUnit
    };
    this.crump = this.dataService.getMaxDmDocument(associatedDocumentsRequestDTO)
    .then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.$state.go('error', { data: data.message });                    
            }else{
                this.crump = data.data;
            if (this.isSmViewOnly)
            {
                this.setScreenViewOnly();
            }
        }
        });    

}

addDmDocument() {
    let associatedDocumentsRequestDTO = {
        businessUnit: this.userData.businessUnit,
        filename: 'JeffCrumpDataFile.txt',
        document: null,
        supplier: '1001',
        siteCode: 'DANBURY',
        docRev: '1A',
        dmStatus: 'REL',
        docAuthor: 'jmc',
        owner: 'jmc',
        dmCategory: 'Dev Stuff',
        deptNumber: '1001'
    };
    this.crump = this.dataService.addDmDocument(associatedDocumentsRequestDTO)
    .then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.$state.go('error', { data: data.message });                    
            }else{
                this.crump = data.data;
            if (this.isSmViewOnly)
            {
                this.setScreenViewOnly();
            }
        }
        });    

}

setupAttachBars(settings) {
    let user = this.getUser();
    let userData = user.getUserData();
    settings.canInsertAttachment = (userData.businessUnitObj.attachmentInsert == "T");
    settings.maxAttachmentSize = userData.setupObj.maxAttachmentSize;
    settings.allowProprietary = (userData.consolidatedSecurityGroup.allowProprietaryAttachments == "T");
    settings.canShowProprietary = (userData.businessUnitObj.proprietaryAttachments == "T");
    settings.businessUnit = userData.businessUnit;
    settings.siteCode = this.domain.currentSiteCode;
    settings.supplierNumber = this.domain.currentSupplierNumber;
    
}

    
  getListGridConfig(){
    let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smAssociatedDocumentsService.getListGridColumns(this.vari[0]);
        gridConfig['selection'] =  { mode: 'single'};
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
            let dmDocumentDownloadRequestDTO = {
                dmsn: e.data.dmsn,
                docRev: e.data.docRev,
                fileName:e.data.documentIdentifier,
                businessUnit: this.userData.businessUnit
            };
            this.showDocument(dmDocumentDownloadRequestDTO);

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
            e.data.docAuthor = this.userData.loginId;
            e.component.columnOption("docAuthor", "allowEditing", false);
            e.data.owner = this.userData.loginId;
            e.component.columnOption("owner", "allowEditing", false);
            e.data.dateModified = new Date();
            e.component.columnOption("dateModified", "allowEditing", false);
            e.data.dmStatus = 'REL';
            e.component.columnOption("dmStatus", "allowEditing", false);
            e.data.dmTypeCode = 'DM';
            e.component.columnOption("dmTypeCode", "allowEditing", false);
            
            this.newRow = e.data;
            this.newRow.supplierNumber = this.domain.currentSupplierNumber;
            this.newRow.siteCode = this.domain.currentSiteCode;
            this.newRow.isSmCreating = 'T';
            this.newRow.isSmUpdating = 'F';
            this.newRow.srAssociatedDocumentsStatusPk = null;

            this.newRow.dateModified = this.newRow.dateModified? this.dateToFrmtDate(this.newRow.dateModified) : null;
            this.gridInstance.saveEditData();
            
            this.setupAttachBars(this.resultAttachSettings);
                
    }

    gridConfig['onRowInserting'] = (e) => {
        $log.info('onRowInserting', e);
 
        let associatedDocumentsRequestDTO = {
            businessUnit: this.userData.businessUnit,
            fieldName: 'DMSN',
            tableName: 'DM_DOCUMENT',
        };
        this.crump = this.dataService.getZNextId(associatedDocumentsRequestDTO)
        .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
                    e.data.dmsn = data.data.nextId;
                    //this.resultAttachSettings.dmsn = data.data.dmsn;
                    this.resultAttachSettings.supplier = e.data.supplierNumber;
                    this.resultAttachSettings.siteCode = e.data.siteCode;
                    this.resultAttachSettings.docRev = e.data.docRev;
                    this.resultAttachSettings.dmStatus = e.data.dmStatus;
                    this.resultAttachSettings.dmTypeCode = e.data.dmTypeCode;
                    this.resultAttachSettings.docAuthor = e.data.docAuthor;
                    this.resultAttachSettings.owner = e.data.owner;
                    this.resultAttachSettings.dmCategory = e.data.dmCategory;
                    this.resultAttachSettings.deptNumber = e.data.deptNumber;
                if (this.isSmViewOnly)
                {
                    this.setScreenViewOnly();
                }
            }
            });    
           //this.setupAttachBars(this.resultAttachSettings); 
        this.resultAttachSettings.dmsn = e.data.dmsn;
        this.resultAttachSettings.supplier = e.data.supplierNumber;
        this.resultAttachSettings.siteCode = e.data.siteCode;
        this.resultAttachSettings.docRev = e.data.docRev;
        this.resultAttachSettings.dmStatus = e.data.dmStatus;
        this.resultAttachSettings.dmTypeCode = e.data.dmTypeCode;
        this.resultAttachSettings.docAuthor = e.data.docAuthor;
        this.resultAttachSettings.owner = e.data.owner;
        this.resultAttachSettings.dmCategory = e.data.dmCategory;
        this.resultAttachSettings.deptNumber = e.data.deptNumber;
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
        this.smAssociatedDocumentsGridData = this.dataService.getDmDocumentList(associatedDocumentsRequestDTO)
        .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
                    this.smAssociatedDocumentsGridData = data.data.resultList;
                if (this.isSmViewOnly)
                {
                    this.setScreenViewOnly();
                }
            }
            });    

}
    
    clickAdd() {
        $log.info('clickAdd');
        this.setupAttachBars(this.resultAttachSettings);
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

    getDefaultModalSettings() {
    
        return {
            modalHeader: "Warning:",
            modalMessage: "",
            canShowCancel: false,
            modalOkText: "Ok",
            modalCancelText: "Cancel"        
        };
    }
    
    showModal(modalSettings) {
        
        var modalController = function (thisScope, $uibModalInstance) {
            thisScope.modalHeader = modalSettings.modalHeader;
            thisScope.modalMessage = modalSettings.modalMessage;
            thisScope.canShowCancel = modalSettings.canShowCancel;
            thisScope.modalOkText = modalSettings.modalOkText;
            thisScope.modalCancelText = modalSettings.modalCancelText;
            
            thisScope.ok = function() {
                $uibModalInstance.close('ok');
            };

            thisScope.cancel = function() {
                $uibModalInstance.dismiss('cancel');
            };
        };
        
        modalController.$inject = ['$scope', '$uibModalInstance'];        
        
        return this.$uibModal.open({
            animation: true,
            templateUrl: 'modalMessage.html',
            controller: modalController,
            size: 'sm',
            backdrop: 'static'
        });
        
    }

    showDocument(data) {
        var message = '?';
    
        
        var modalSettings = this.getDefaultModalSettings();
        modalSettings.modalHeader = "Warning:";
        modalSettings.canShowCancel = true;
        
        if (message != '') {
            message = message + '\n\nDo you wish to open and view this document?';
            modalSettings.modalMessage = message;
            let modalInstance = this.showModal(modalSettings);
        
            modalInstance.result.then(() => {
                this.docData = this.downloadFile(data);
            }, () => {
                angular.element('#docData').modal('show');
            });
        } else {
            this.downloadFile(data);    
        }
      }

      downloadFile(data) {
        //let service = this.getService();
        var url = "http://localhost:8080/TipQAWeb/" + "downloadDMDocument";
                    
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";
    
        var hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "dmsn");
        hiddenField.setAttribute("value", data.dmsn);
        form.appendChild(hiddenField);
        
        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "docRev");
        hiddenField.setAttribute("value", data.docRev);
        form.appendChild(hiddenField);
        
        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "fileName");
        hiddenField.setAttribute("value", data.fileName);
        form.appendChild(hiddenField);
        
        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "businessUnit");
        hiddenField.setAttribute("value", data.businessUnit);
        form.appendChild(hiddenField);
        
        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "_csrf");
        hiddenField.setAttribute("value", this.xsrf);
        form.appendChild(hiddenField);
    
        document.body.appendChild(form);
        form.submit();
        document.body.removeChild(form);
        return form.data;
      }; 

      getDocData(){
        $log.info('SupplierAssociatedDocumentsController.getData()');
        let dmDocumentDownloadRequestDTO = {
            dmsn: 2,
            docRev: '1A',
            fileName:'Supplier Rating Calculations.doc',
            businessUnit: 'ORA'
        };
        
        return this.dataService.getDMDocumentGET(dmDocumentDownloadRequestDTO);
      }

      getData(){
        $log.info('SupplierAssociatedDocumentsController.getData()');
        return this.getService().getSupplierAssociatedDocuments(this.getUser());
      }

    /** bindDataToScreen binds the SM information to the UI: Fields, grids and the SM Objective attachment bar. */
    bindDataToScreen() {
            this.loadUILayout();
        }

    assingViewDataSources(quantityView) {
        this.assignUILayoutDataSources(quantityView);
    }

    loadUILayout(){
        let params = {
            loginId : this.userData.loginId,
            screenName : 'smSurveyResults',
            businessUnit: this.userData.businessUnit
        }
        super.loadUILayout(params).then(result =>{
            if(result && angular.isString(result.layoutObject)){
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if(uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    if(uiLayoutObj.quantityView) {
                        this.quantityView = uiLayoutObj.quantityView;
                    }
                } else {
                    this.defaultUiFields();                
                }
            }
            else{
                this.defaultUiFields();
                //$log.info("using default UI Layout for screen:"+params.screenName+" type:"+smType);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            this.assingViewDataSources(this.quantityView);
            let combinedArrayOfAllSection = [this.quantityView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            });  
    }


    defaultUiFields() {
        this.quantityView = [
            {
                id: "comments",
                elementType: "documentbar",
                displayLabelID: "DOCUMENT",
                isVisible: true,
                isReadOnly: false,
                isRequired: false,
                drawRedBorder: false,
                dataSourceName: "smRecord",
                bindValue: "comments",
                width: "col-xs-12 col-sm-12 col-md-12",
                attachmentSettingsName: "commentsAttachSettings",
                attachmentSaveEventName: "saveCommentsAttachments",
                ngChangeEventName: "updateCommentsText" 
            }
        
        ];    
    }

    initAttachmentBars() {
        this.commentsAttachSettings = {
            isViewOnly: false,
            moduleType: "SR",
            canInsertAttachment: true,
            maxAttachmentSize: 50000000,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: this.smRecord.attachmentGrp,
            viewingDoc: false
        };
        this.standardTextAttachSettings = {
            isViewOnly: true,
            moduleType: "SR",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.setupAttachBars(this.commentsAttachSettings);
        this.setupAttachBars(this.standardTextAttachSettings);
    }

    saveCommentsAttachments(attachmentGrp) {
        this.smRecord.attachmentGrp = attachmentGrp;
        this.smRecord.isAttachmentRevised = 'T';
    }

    updateCommentsText() {
        console.log("updateCommentsText");
        this.smRecord.isCommentsRevised = "T";
        
    }

}


export default SmAssociatedDocumentsController;


