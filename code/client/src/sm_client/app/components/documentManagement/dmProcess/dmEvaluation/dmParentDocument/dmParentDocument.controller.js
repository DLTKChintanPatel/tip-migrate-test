// LINT_TAG 40288AC16F2C517CECB73DDF27FFB22F725C41944991ADA86DBE365E1C5EEC40
'use strict';
import $log from 'hlog';
import dmProcessController from '../../dmProcess.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openProgramFindForm } from '../../../../common/programFindForm/programFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openDepartmentFindForm } from '../../../../common/departmentFindForm/departmentFindForm.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openZoomMemoForm } from '../../../../common/zoomMemoForm/zoomMemoForm.controller';
import { openDMCategoryFindForm } from '../../../../common/dmCategoryFindForm/dmCategoryFindForm.controller';
import { openProductGroupFindForm } from '../../../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openkeywordFindForm } from '../../../../common/keywordFindForm/keywordFindForm.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';

class DmParentDocumentController extends dmProcessController {
    constructor(dmParentDocumentService, dataService, $state, documentManagementdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService ) {
        super(dmParentDocumentService, dataService, $state, documentManagementdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.dmParentDocumentService = dmParentDocumentService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$compile = $compile;
        this.fromState = $stateParams.fromState;
        this.dataService = dataService;
        this.domain = documentManagementdomain;
        this.service = dmParentDocumentService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.keywordDmGridContainer = 'keywordDmGridContainer';
        this.dmDocumentToKeywordList = [];
        var self = this;

        $scope.$on('tip:logout', () => {
            $log.info("dmParentDocument tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('DM_PROCESS_SAVE', () => {
            this.process();
        });

        if( self.vari ) {
            self.keywordDmGridConfig = self.getKeywordDmGridConfig();
        }

        this.activate();

    }

    activate() {
        super.activate();
        this.initAttachmentBars();
        this.loadFracasIdentifier();
        this.loadCommentData(this.domain.dmData.dmRecord);
        this.dmDocumentToKeywordList = this.domain.dmData.keyword;
    }

    loadFracasIdentifier() {
        let params = {
            rStatus: "A",
            businessUnit: this.userData.businessUnit
        }
        if (this.domain.fracasIdentifierList && this.domain.fracasIdentifierList.length <= 0) {
            return this.dataService.getFracasIdentifierList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.fracasIdentifierList = data.data.fracasIdentifierStringList;
                }
            });
        }
    }

    process() {
        let params = {
            'dmsn': this.domain.dmData.dmRecord.dmsn,
            'businessUnit': this.domain.dmData.dmRecord.businessUnit,
            'dmStatus': this.domain.dmData.dmRecord.dmStatus
        }
        this.dataService.documentProcessToNextStatus(params)
        .then( data => {
            $log.info( 'Received: ', data );
            if ( data.message ) {
                this.$state.go( 'error', { "data": data.message } );
            } else {
                this.domain.setProcessEnabled(true);
                this.domain.dmData.dmRecord = data.data.dmDocument;
                if (this.domain.dmData.dmRecord.dmStatus === 'WA') {
                    this.$state.go("app.documentmanagement.dmapprovals");
                } else if (this.domain.dmData.dmRecord.dmStatus === 'WR') {
                    this.$state.go("app.documentmanagement.dmrelease");
                } else if (this.domain.dmData.dmRecord.dmStatus === 'REL'){
                    this.$state.go("app.documentmanagement.dmrelease");
                }
            }
        });
    }

    setDocumentAsPerDmSetUp() {
        if (this.domain.dmTypeInDM) {
            if (this.domain.dmTypeInDM.autoAssignDocAuthor === "T") {
                this.domain.dmData.dmRecord.docAuthor = this.userData.loginId;
            }

            if (this.domain.dmTypeInDM.autoAssignDocOwner === "T") {
                this.domain.dmData.dmRecord.owner = this.userData.loginId;
            }
        }
    }

    initAttachmentBars() {
        this.commentAttachmentSetting = {
            "isViewOnly": false,
            "moduleType": "DM",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };
        this.setupAttachBars(this.commentAttachmentSetting);
    }

    openProjectFindForm() {
        let findFormParams = {};
        // findFormParams.useProgramToProject = 'F'; // Need to discuss for this param //this.ncType.useProgramToProject;

        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this, findFormParams);
    }

    projectFindFormGridClickOK(selectedRow) {
        angular.element('#projectQuery').modal('hide');
        this.domain.dmData.dmRecord.project = selectedRow[0].project;
        this.domain.dmData.dmRecord.contract = selectedRow[0].contract;
        this.domain.dmData.dmRecord.priorityRating = selectedRow[0].priorityRating;
        this.recordEdited();
    }

    openContractFindForm() {
        angular.element('#contractQuery').modal('show');
        openContractFindForm(this);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        this.domain.dmData.dmRecord.project = selectedRow[0].project;
        this.domain.dmData.dmRecord.contract = selectedRow[0].contract;
        this.domain.dmData.dmRecord.priorityRating = selectedRow[0].priorityRating;
        this.recordEdited();
    }

    openProgramFindForm() {
        let findFormParams = {};
        findFormParams.moduleType = "";
        findFormParams.useContractToProgram = 'F'; // Need to discuss for this param //this.ncType.useContractToProgram;
        findFormParams.contract = this.domain.dmData.dmRecord.contract;
        findFormParams.useProjectToProgram = 'F'; // Need to discuss for this param //this.ncType.useProjectToProgram;
        findFormParams.project = this.domain.dmData.dmRecord.project;

        angular.element('#programQuery').modal('show');
        openProgramFindForm(this, findFormParams);
    }

    programFindFormGridClickOK(selectedRow) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.domain.dmData.dmRecord.programCode = selectedRow[0].programCode;
        this.recordEdited();
    }

    openLocationForm() {
        angular.element( '#locationQuery' ).modal( 'show' );
        openLocationFindForm( this, null ); // Need to discuss for this param//enums.MODULE_NAME_NC
    }

    locationFindFormGridClickOK(selectedRow) {
        this.domain.dmData.dmRecord.location = selectedRow[0].locateCode;
        angular.element( '#locationQuery' ).modal( 'hide' );
        this.recordEdited();
    }

    openFactoryFindForm() {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this ); // Need to discuss for this param //"DM"
    }

    factoryFindFormGridClickOK(selectedRow) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.domain.dmData.dmRecord.factoryCode = selectedRow[0].factoryCode;
        this.recordEdited();
    }

    openDepartmentFindForm() {
        angular.element( '#departmentQuery' ).modal( 'show' );
        openDepartmentFindForm( this );
    }

    departmentFindFormGridClickOK(selectedRow) {
        angular.element( '#departmentQuery' ).modal( 'hide' );
        this.domain.dmData.dmRecord.deptNumber = selectedRow[0].deptNumber;
        this.recordEdited();
    }

    openAuthorFindForm() {
        this.idSwitch = 'author';
        openLoginIdFindForm(this);
        angular.element('#loginIdQuery').modal('show');
    }

    openOwnerFindForm() {
        this.idSwitch = 'owner';
        openLoginIdFindForm(this);
        angular.element('#loginIdQuery').modal('show');
    }

    openProductSubgroup() {
        angular.element('#productSubGroupQuery').modal('show');
        openProductSubGroupFindForm(this);
    }

    productSubGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productSubGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].productSubgroup) {
            this.domain.dmData.dmRecord.productSubgroup = selectedRow[0].productSubgroup;
            this.recordEdited();
        }
    }

    openProductgroup() {
        angular.element('#productGroupQuery').modal('show');
        openProductGroupFindForm(this)
    }

    productGroupFindFormGridClickOK(selectedRow) {
        angular.element('#productGroupQuery').modal('hide');
        if (selectedRow && selectedRow[0].productGroup) {
            this.domain.dmData.dmRecord.productGroup = selectedRow[0].productGroup;
            this.recordEdited();
        }
    }

    openDmCategory() {
        angular.element('#dmCategoryQuery').modal('show');
        openDMCategoryFindForm(this);
    }

    dmCategoryFindFormGridClickOK(selectedRows) {
        this.domain.dmData.dmRecord.dmCategory = selectedRows[0].dmCategory;
        this.recordEdited();
        angular.element('#dmCategoryQuery').modal('hide');
    }

    openKeyword() {
        angular.element('#keywordQueryDm').modal('show');
        openkeywordFindForm(this);
    }

    keywordFindFormGridClickOK(selectedRows) {
        this.dmDocumentToKeywordList[this.selectedRelationIndex].keyword = selectedRows[0].keyword
        this.recordEdited();
        angular.element('#keywordQueryDm').modal('hide');
    }

    addKeywordRelation() {
        let row ={     
            "dmDocumentToKeywordPk": 0,
            "dmsn":               this.domain.dmData.dmRecord.dmsn,
            "keyword":             "",
            "businessUnit":        this.userData.businessUnit
        }
        this.keywordGridEdited = true;
        this.keywordGridNew = true;
        this.dmDocumentToKeywordList.push(row);
        this.selectedRelationIndex = this.dmDocumentToKeywordList.length - 1;
        let dataGrid = getGridInstance(this.keywordDmGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.domain.dmData.dmRecord.keywordsUpdated = true;
        this.recordEdited();
    }

    deleteKeywordRelation(confirm) {
        if(confirm){
            this.dmDocumentToKeywordList.splice(this.selectedRelationIndex,1);
            if(this.selectedRelationIndex != 0){
                this.selectedRelationIndex--;
            }
            let dataGrid = getGridInstance(this.keywordDmGridContainer);
            dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            this.domain.dmData.dmRecord.keywordsUpdated = true;
            this.recordEdited();
        } else {
            let warningMessage = this.vari[0].DELETE_REC_YES_NO;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.deleteKeywordRelation(true);
                    }
                });
        }
    }

    saveKeywordRelation() {
        if(this.dmDocumentToKeywordList[this.selectedRelationIndex].keyword !== null && this.dmDocumentToKeywordList[this.selectedRelationIndex].keyword !== ''){
            this.keywordGridEdited = false;
            this.keywordGridNew = false;
        } else {
            this.warningMessage = this.vari[0].ENTER_KEYWORD;
            angular.element("#warningMess").modal("show");
        }
    }
    
    cancelKeywordChanges() {
        if(this.keywordGridNew){
            this.dmDocumentToKeywordList.splice(-1,1);
            if(this.dmDocumentToKeywordList.length > 0){
                this.selectedRelationIndex = this.dmDocumentToKeywordList.length - 1;
                let dataGrid = getGridInstance(this.keywordDmGridContainer);
                dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
            }
        } else{
            this.dmDocumentToKeywordList[this.selectedRelationIndex] = angular.copy(this.keyWordRow);
        }
        this.keywordGridEdited = false;
        this.keywordGridNew = false;
    }

    getKeywordDmGridConfig () {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getSerialAssignGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);  
            var dataGrid = getGridInstance(self.keywordDmGridContainer);  
            if( this.dmDocumentToKeywordList.length > 0 ) {
                if (this.selectedRelationIndex  ) {
                    e.component.selectRowsByIndexes( this.selectedRelationIndex );
            }   else {
                    e.component.selectRowsByIndexes( 0 );
                }
                this.keyWordRow = angular.copy(this.dmDocumentToKeywordList[this.selectedRelationIndex]);
            }     
        };
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };
        gridConfig.height = 300;
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            var dataGrid = getGridInstance(self.keywordDmGridContainer);   
            this.selectedRelationIndex = this.dmDocumentToKeywordList.indexOf(e.data);
            this.keyWordRow = angular.copy(e.data);
            e.component.selectRowsByIndexes( this.selectedRelationIndex );
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            // if ( e.column.dataField == "measure" ) {
            //     if ( e.data.measurementType === 'A' ) {
            //         e.cancel = true;
            //     }
            // }
            this.selectedRelationIndex = this.dmDocumentToKeywordList.indexOf(e.data);
            this.keyWordRow = angular.copy(e.data);
            e.component.selectRowsByIndexes( this.selectedRelationIndex );
        };
        gridConfig.onRowUpdated = ( e ) => {
            $log.info( 'onRowUpdated', e );
            this.domain.dmData.dmRecord.keywordsUpdated = true;
        };
        gridConfig.export = {
            "enabled": false
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, ( index, col ) => {
                if(col.dataField === 'keyword') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.keyword) {
                            container.append(`${options.data.keyword} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (this.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openKeyword(${options.rowIndex})"></i>`)(self.Scope));
                        }
                    };
                }
            } );
        };
        return gridConfig;
    }

    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        switch ( this.idSwitch ) {
            case 'author':
                this.domain.dmData.dmRecord.author = rowData[0].loginId;
                this.recordEdited();
                break;
            case 'owner':
                this.domain.dmData.dmRecord.owner = rowData[0].loginId;
                this.recordEdited();
                break;
            default:
        }
    }

    saveData() {
        let params = angular.copy(this.domain.dmData.dmRecord);
        params.dmDocumentToKeywordList = this.dmDocumentToKeywordList;
        params.keywordsUpdated = this.domain.dmData.dmRecord.keywordsUpdated;
        if (this.isValidationPass()) {
            this.dataService.saveOrUpdateDmDocument(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular.element("#warningMess").modal("show");
                } else if(data.data.dmDocument) {
                    this.domain.dmData.dmRecord = data.data.dmDocument;
                    this.dmDocumentToKeywordList = data.data.dmDocumentToKeywordList;
                    //Original copy for use
                    this.domain.dmData.keyword = angular.copy(this.dmDocumentToKeywordList);
                    this.domain.createNewDisable = false;
                    this.domain.deleteDisable = false;
                    this.domain.saveDataDisable = true;
                }
            });
        }
    }

    initAttachmentBars() {
        this.commentAttachmentSetting = {
            "isViewOnly": this.screenIsViewOnly,
            "moduleType": "DM",
            "canInsertAttachment": false,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false,
            'useDmTemplate': false
        }
        this.setupAttachBars(this.commentAttachmentSetting);
    }

    loadCommentData(dmType) {
        this.commentsForType = undefined;
        $('#commentsText').attr('contenteditable', !this.screenIsViewOnly);
        this.commentAttachmentSetting.attachmentGrp = dmType.attachGrpEval;
        if (dmType && dmType.evalMtsn > 0) {
            let memoRequestDto = {
                "moduleType": "DM",
                "rStatus": "A",
                "mtsn": dmType.evalMtsn,
                "businessUnit": dmType.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.dataService.getMemo(memoRequestDto)
                    .then(data => {
                        //$("#commentsText").html(data.data.memoHtml);
                        this.commentsForType = angular.copy(data.data.text);
                    });
            } else {
                $("#commentsText").html("");
                this.commentsForType = "";  
            }
        }
        else {
            $("#commentsText").html("");
            this.commentsForType = "";  
        }
    }

    commentAttachmentSaveEvent(attachmentGrp) {
        this.domain.dmData.dmRecord.attachGrpEval = attachmentGrp;
        this.recordEdited();
    }

    commentChanged() {
        this.domain.dmData.dmRecord.evalStringMtsn = this.commentsForType;
        this.domain.dmData.dmRecord.evalMtsnEdited = true;
        this.recordEdited();
    }

    isValidationPass() {
        if (this.domain.dmData.dmType && this.domain.dmData.dmType.titleValidate == "T" && !this.domain.dmData.dmRecord.docTitle) {
            this.warningMessage = this.vari[0].VALID_TITLE_DM;
                angular.element("#warningMess").modal("show");
                this.focusId = "docTitle2";
                return false;
        }

        if (this.domain.dmData.dmType && this.domain.dmData.dmType.identifierValidate == "T" && !this.domain.dmData.dmRecord.documentIdentifier) {
            this.warningMessage = this.vari[0].VALID_IDENTIFIER_DM;
                angular.element("#warningMess").modal("show");
                this.focusId = "documentIdentifier";
                return false;
        }

        if (this.domain.dmData.dmType && this.domain.dmData.dmType.referencedocValidate == "T" && !this.domain.dmData.dmRecord.dmReferenceDoc) {
            this.warningMessage = this.vari[0].VALID_REFERENCE_DM;
                angular.element("#warningMess").modal("show");
                this.focusId = "dmReferenceDoc";
                return false;
        }

        if (this.domain.dmData.dmType && this.domain.dmData.dmType.documentrevValidate == "T" && !this.domain.dmData.dmRecord.documentRevision) {
            this.warningMessage = this.vari[0].VALID_REVISION_DM;
                angular.element("#warningMess").modal("show");
                this.focusId = "documentRevision";
                return false;
        }

        if (!this.domain.dmData.dmRecord.docAuthor) {
            this.warningMessage = this.vari[0].VALID_AUTHOR_DM;
                angular.element("#warningMess").modal("show");
                this.focusId = "docAuthor";
                return false;
        }

        if (!this.domain.dmData.dmRecord.owner) {
            this.warningMessage = this.vari[0].VALID_OWNER_DM;
                angular.element("#warningMess").modal("show");
                this.focusId = "owner";
                return false;
        }

        //Only based on validation tab params
        // if (!this.domain.dmData.dmRecord.factoryCode) {
        //     this.warningMessage = this.vari[0].VALID_FACTORY_DM;
        //         angular.element("#warningMess").modal("show");
        //         this.focusId = "factoryCode";
        //         return false;
        // }
        // if (!this.domain.dmData.dmRecord.dmCategory) {
        //     this.warningMessage = this.vari[0].VALID_CATEGORY_DM;
        //         angular.element("#warningMess").modal("show");
        //         this.focusId = "dmCategory";
        //         return false;
        // }
        return true;
    }

    recordEdited(){
        this.domain.saveDataDisable = false;
    }

    cancelChanges(){
        this.domain.saveDataDisable = true;
        this.domain.resetDmData();
        this.dmDocumentToKeywordList = this.domain.dmData.keyword;

        if(this.dmDocumentToKeywordList.length > 0){
            this.selectedRelationIndex = 0;
        } else {
            this.selectedRelationIndex = null;
        }
        this.keywordGridEdited = false;
        this.keywordGridNew = false;
        this.loadCommentData(this.domain.dmData.dmRecord);
    }

    warningClickOk() {
        this.doFocus();
    }

    doFocus() {
        if (this.focusId) { //set focus for validation.
            let self = this;
            setTimeout(function () {
                $('#' + self.focusId).focus();
                self.focusId = "";
            }, 300);
        }
    }

    clickDownload() {
        this.downloadFile(this.domain.dmData.dmRecord);
    }

    downloadFile(data) {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'downloadDMDocument';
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
        hiddenField.setAttribute("value", data.filename);
        form.appendChild(hiddenField);

        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "businessUnit");
        hiddenField.setAttribute("value", data.businessUnit);
        form.appendChild(hiddenField);

        hiddenField = document.createElement("input");
        hiddenField.setAttribute("type", "hidden");
        hiddenField.setAttribute("name", "useDmDocument");
        hiddenField.setAttribute("value", true);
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
    }

    allowCheckIn(){

    }

    allowCheckOut(){

    }

    allowUndoCheckout(){

    }

    allowViewFamily(){

    }

    allowNc(){

    }

    allowTaskPlanning(){

    }

    checkIn(){
        
    }

    checkIn(){

    }

    undoCheckOut(){

    }

    viewDocumentFamily(){

    }

    generateNc(){

    }

    showTaskPlanning(){

    }

    getSerialAssignGridColumns(lang){
        let columns = [
          {
                alignment: 'center',
                dataField: 'keyword',
                caption: lang.KEYWORD,
                "allowEditing": true,
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly',
            }
            
        ];
        return columns;
    }


}
export default DmParentDocumentController;
