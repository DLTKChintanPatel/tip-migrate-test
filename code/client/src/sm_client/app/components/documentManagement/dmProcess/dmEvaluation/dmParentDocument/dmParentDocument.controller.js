// LINT_TAG 9E9C264BC514C49F745C188FEA42BFAA6EB7B30EC45EC9D29E816A96FA0226AC
'use strict';
import $log from 'hlog';
//import dmProcessController from '../../dmProcess.controller';
import dmEvaluationController from '../dmEvaluation.controller';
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
import TreeListController from '../../../../treeList/treeList.controller';
import NodeViewController from '../../../../nodeView/nodeView.controller';

class DmParentDocumentController extends dmEvaluationController {
    constructor(dmParentDocumentService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window ) {
        super(dmParentDocumentService, dataService, $state, dmprocessdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, $http, $window);
        this.name = 'dmParentDocument';
        this.name = 'dmParentDocument';
        this.scope = $scope;
        this.state = $state;
        this.location = $location;
        this.dmParentDocumentService = dmParentDocumentService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$compile = $compile;
        this.$http = $http;
        this.fromState = $stateParams.fromState;
        this.dataService = dataService;
        this.domain = dmprocessdomain;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.keywordDmGridContainer = 'keywordDmGridContainer';
        this.dmDocumentToKeywordList = [];
        this.treeViewListGridContainer = 'treeViewListGridContainer';
        this.showChartView = "true";
        var self = this;
        this.loadUILayout(this.domain.dmData.dmRecord.dmTypeCode);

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

        $scope.$on('tip:download', () => {
            $log.info("dmParentDocument tip:download");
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
        this.setAccess();
    }

    activate() {
        super.activate();
        this.initAttachmentBars();
        this.loadFracasIdentifier();
        this.loadCommentData(this.domain.dmData.dmRecord);
        if(this.domain.dmData.keyword) {
            this.dmDocumentToKeywordList = this.domain.dmData.keyword;
        }
    }

    setAccess() {
        if (this.isFromDmUIConfig) {    
            // this.setIsStatusViewOnly(true);
        } else {
            let userCanEdit = (this.domain.userHasEditAccess && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dmStatus && (this.domain.dmData.dmRecord.dmDocumentPk == 0 || !this.domain.dmData.dmRecord.recordAlreadyLocked));
            this.canEditWithoutReverse = false;
            this.canEditThisStatus = false;
            if (userCanEdit) {
                this.canEditThisStatus = (this.domain.dmData.dmRecord.dmStatus == "WE");
                // if (!this.canEditThisStatus) {
                //     switch (this.domain.dmData.dmRecord.dmStatus) {
                //         case "VD":
                //             this.canEditWithoutReverse = false;
                //             break;
                //         case "REL":
                //             this.canEditWithoutReverse = (this.dmPwAdmin.alwEditWoRevCls == 'T') ? true : false;
                //             break;
                //         default:
                //             this.canEditWithoutReverse = (this.dmPwAdmin.alwEditWoRev == 'T') ? true : false;
                //     }
                // }
            }
            if (!userCanEdit || !this.canEditThisStatus) {
                this.screenIsViewOnly = true;
                this.setScreenViewOnly();
            }
        }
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
            if( self.dmDocumentToKeywordList.length > 0 ) {
                if (self.selectedRelationIndex  ) {
                    e.component.selectRowsByIndexes( self.selectedRelationIndex );
            }   else {
                    e.component.selectRowsByIndexes( 0 );
                }
                self.keyWordRow = angular.copy(self.dmDocumentToKeywordList[this.selectedRelationIndex]);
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
        params.createAttach = this.domain.dmData.attachedDocuments[0];
        if (this.isValidationPass()) {
            this.dataService.saveOrUpdateDmDocument(params).then(data => {
                if (data.data.message && data.data.message != "AUTO_PROCESS") {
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
                    if(data.data.message && data.data.message === "AUTO_PROCESS"){
                        this.scope.$emit("PROCESS_DM","PROCESS_DM");
                    }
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

    // downloadFile(data) {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'downloadDMDocument';
    //     var form = document.createElement("form");
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     var hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "dmsn");
    //     hiddenField.setAttribute("value", data.dmsn);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "docRev");
    //     hiddenField.setAttribute("value", data.docRev);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "fileName");
    //     hiddenField.setAttribute("value", data.filename);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "businessUnit");
    //     hiddenField.setAttribute("value", data.businessUnit);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "useDmDocument");
    //     hiddenField.setAttribute("value", true);
    //     form.appendChild(hiddenField);

    //     hiddenField = document.createElement("input");
    //     hiddenField.setAttribute("type", "hidden");
    //     hiddenField.setAttribute("name", "_csrf");
    //     hiddenField.setAttribute("value", this.xsrf);
    //     form.appendChild(hiddenField);

    //     document.body.appendChild(form);
    //     form.submit();
    //     document.body.removeChild(form);
    //     return form.data;
    // }

    downloadFile(data) {
        let self = this;
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'downloadDMDocument';
        let downloadFileParams = {}
        downloadFileParams.dmsn = data.dmsn;
        downloadFileParams.docRev = data.docRev;
        downloadFileParams.fileName = data.filename;
        downloadFileParams.businessUnit = data.businessUnit;
        downloadFileParams.useDmDocument = true;
        downloadFileParams._csrf = this.xsrf;
        this.dataService.updateRequests(false); //Show load panel
        return this.$http({
            method: 'POST',
            url: url,
            data:'dmsn='+data.dmsn+'&docRev='+data.docRev+'&fileName='+data.filename+'&businessUnit='+data.businessUnit+'&useDmDocument='+true+'&_csrf='+data._csrf,
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                'Accept': 'text/html, */*'
            },
            responseType: 'arraybuffer'
        }).then( function (resp, status) {
                self.dataService.updateReponses(false); //Hide load panel
                let respData = resp.data;
                console.log('success');
                let headers = new Headers();
        
                var filename = headers['x-filename'];
                var contentType = headers['content-type'];
        
                var linkElement = document.createElement('a');
                try {
                    var blob = new Blob([respData], { type: contentType });
                    var downloadUrl = window.URL.createObjectURL(blob);
        
                    linkElement.setAttribute('href', downloadUrl);
                    linkElement.setAttribute("download", data.filename);
        
                    var clickEvent = new MouseEvent("click", {
                        "view": window,
                        "bubbles": true,
                        "cancelable": false
                    });
                    linkElement.dispatchEvent(clickEvent);
                } catch (ex) {
                    console.log(ex);
                }
                return true;
            }, 
            function ( response ) {
                self.dataService.updateReponses(false);
                console.log('error');
                return false;
            } 
         );
    }

    checkIn(fileSelected) {
        if(fileSelected) {
            let params = this.checkInReqDto;
            params.checkIn = true;
            params.dmsn = this.domain.dmData.dmRecord.dmsn;
            params.businessUnit = this.domain.dmData.dmRecord.businessUnit;
            params.agingComments = this.agingCommentModel;
            params.loginId = this.userData.loginId;
            this.dataService.checkInCheckOutDmDocument(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular.element("#warningMess").modal("show");
                } else if(data.data.dmDocument) {
                    this.agingCommentModel = "";
                    this.domain.dmData.dmRecord = data.data.dmDocument;
                }
            });
        } else {
            this.selectFilesForCheckIn();
        }
    }

    checkOutPrepare(confirm) {
        if(!confirm) {
            let warningMessage = this.vari[0].DM_DOCUMENT_CHECK_OUT_WARNING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.checkOutPrepare(true);
                    }
                });
        } else {
            if(this.domain.dmData.dmType && this.domain.dmData.dmType.promptForCommentsStatus == 'T') {
                this.activateCheckOut = true;
                this.activateCheckIn = false;
                this.agingCommentModel = "";
                angular.element("#agingMess").modal("show");
            } else {
                this.checkOut();
            }
        }
    }

    checkInPrepare() {
        if(this.domain.dmData.dmType && this.domain.dmData.dmType.promptForCommentsStatus == 'T') {
            this.activateCheckIn = true;
            this.activateCheckOut = false;
            this.agingCommentModel = "";
            angular.element("#agingMess").modal("show");
        } else {
            this.checkIn();
        }
    }

    selectFilesForCheckIn () {
        this.attachedDocuments = [];
        this.documentNames = [];
        let self = this;
        // if ( this.checkInFileChooser == null ) {
            this.checkInFileChooser = document.createElement( "INPUT" );
            this.checkInFileChooser.setAttribute( "type", "file" );
            this.checkInFileChooser.setAttribute( "ng-model", "file" );
            this.checkInFileChooser.setAttribute( "ng-change", "checkInFileChecks()" );
            this.checkInFileChooser.addEventListener( 'change', function ( evt ) {
                let selectedFiles = evt.target.files;
                self.fileRef = selectedFiles[0];
                self.checkInFileChecks();
                evt.target.value = null; 
            }, false );
        // }
        this.checkInFileChooser.click();
    }

    checkInFileChecks () {
        //User presses cancel on the file dialog the fileRef can be null.
        if ( !this.fileRef ) {
            return;
        }
        if ( this.fileRef ) {
            this.disableSubmitBtn = false;
            // self.preparedCheckInFile( this.fileRef );
            this.validateDocument();
        }
    }

    preparedCheckInFile ( fileInfo ) {
        let attachmentUploadDTO = {};

        attachmentUploadDTO.filename = fileInfo.name;
        attachmentUploadDTO.businessUnit = this.userData.businessUnit;
        attachmentUploadDTO.documentStoredAs = "P";
        let self = this;
        //converting Base64
        var reader = new FileReader();
        reader.onload = ( function ( evt ) {
            var binary = '';
            var bytes = new Uint8Array( evt.target.result );
            var len = bytes.byteLength;
            for ( var i = 0; i < len; i++ ) {
                binary += String.fromCharCode( bytes[i] );
            }
            attachmentUploadDTO.attachment = window.btoa( binary );
            self.checkInReqDto = attachmentUploadDTO;
            self.checkIn(true);
        } );
        reader.readAsArrayBuffer( fileInfo );
        // this.documentNames.push(attachmentUploadDTO.filename);
    }

    validateDocument(){
        if(this.fileRef.name != this.domain.dmData.dmRecord.filename) {
            let warningMessage = this.vari[0].CHECK_IN_DOCUMENT_WARN_ON_NEW_DOC;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        //continue
                        // this.checkIn(true);
                        this.preparedCheckInFile( this.fileRef );
                    } else if(response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                        //Open file chooser
                        this.selectFilesForCheckIn();
                    }
                });
        } else {
            // this.checkIn(true);
            this.preparedCheckInFile( this.fileRef );
        }
    }

    agingCommentClickOk() {
        if(!this.agingCommentModel) {
            angular.element("#agingMess").modal("hide");
            let warningMessage = this.vari[0].ENTER_FILE_STATUS_COMMENT;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(response => {
                    if(response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                        angular.element("#agingMess").modal("show");
                    }
                });
        } else {
            angular.element("#agingMess").modal("hide");
            if(this.activateCheckOut) {
                this.checkOut();
            } else if(this.activateCheckIn) {
                this.checkIn();
            }
        }
    }

    checkOut( ) {
        this.downloadFile(this.domain.dmData.dmRecord).then(success => {
            if(success) {
                let params = {
                    checkIn: true,
                    dmsn: this.domain.dmData.dmRecord.dmsn,
                    businessUnit: this.domain.dmData.dmRecord.businessUnit,
                    agingComments: this.agingCommentModel,
                    checkOut: true,
                    loginId: this.userData.loginId
                }
                this.dataService.checkInCheckOutDmDocument(params).then(data => {
                    if (data.data.message) {
                        this.warningMessage = this.getVariMessage(data.data.message);
                        angular.element("#warningMess").modal("show");
                    } else if(data.data.dmDocument) {
                        this.agingCommentModel = "";
                        this.domain.dmData.dmRecord = data.data.dmDocument;
                    }
                });
            } else {
                this.warningMessage = this.getVariMessage('UNABLE_TO_CHECK_OUT_DUE_TO_UNKNOWN_ERROR');
                angular.element("#warningMess").modal("show");
            }
        })
        
    }

    allowCheckIn(){
        return (!this.screenIsViewOnly && this.domain.dmData.dmRecord && this.domain.dmData.dmRecord.dateCheckedout && this.domain.pwAdmin && this.domain.pwAdmin.allowChkinChkout == 'T');
    }

    allowCheckOut(){
        return (!this.screenIsViewOnly && this.domain.dmData.dmRecord && !this.domain.dmData.dmRecord.dateCheckedout && this.domain.pwAdmin && this.domain.pwAdmin.allowChkinChkout == 'T');
    }

    allowUndoCheckout(){

    }

    allowViewFamily(){

    }

    allowNc(){

    }

    allowTaskPlanning(){

    }

    undoCheckOut(){

    }

    viewDocFamily(){
        let params = {
            businessUnit: this.userData.businessUnit,
            dmsn: this.domain.dmData.dmRecord.dmsn
        }

        this.dataService.getDMFamilyViewerList(params)
            .then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.dmTreeGridList = data.data.documentFamilyTreeView;
                    if(this.dmTreeGridList.length > 0){
                        this.parentDmNumber = this.dmTreeGridList[0].dmsn;
                    }
                    this.dmNodeView = data.data.documentFamilyNodeView;
                    this.treeListOptions = this.getTreeListGridConfig();
                    let nodeView = new NodeViewController();
                    nodeView.nodeViewConfig(this.dmNodeView, this.state);

                    angular.element('#dmViewDocumentFamily').modal('show');
                }
            });
    }

    getTreeListGridConfig(){
        let gridConfig = new TreeListController().getGridDefaultConfig();
        gridConfig['columns'] = this.getIndentureGridColumns(this.vari[0]);
        gridConfig['height'] = 550
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
        }
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['keyExpr'] = "keyId";
        gridConfig['parentIdExpr'] = "parentId";
        gridConfig['showRowLines'] = true;    
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            let dmsn = e.data.dmsn;
            this.parentDmNumber = dmsn;
        }

        return gridConfig;   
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

    getIndentureGridColumns(lang){
        let columns = [
            {
                dataField: "dmsn",
                caption: lang.DOC_NUM,
                alignment: "center",
            },
            {
                dataField: "docRev",
                caption: lang.DM_REVISION,
                alignment: "center",
                "cellTemplate": function ( container, options ) {
                    if ( options.data.docSuperseded == 'T' ) {
                        container.addClass( 'tip-yellow-background' );
                    }else if(options.data.dmStatus == 'OBS'){
                        container.addClass( 'tip-red-background' );
                    } 
                    container[0].innerText = options.data.docRev ? options.data.docRev : "";
                },
            },
            {
                dataField: "dmStatus",
                caption: lang.DOC_STATUS,
                alignment: "center",
            },
            {
                dataField: "docTitle",
                caption: lang.DOC_TITLE,
                alignment: "center",
            },
            {
                dataField: "filename",
                caption: lang.DOCUMENT,
                alignment: "center",
            },
            {
                dataField: "ownedByParent",
                caption: lang.OWNED_BY_PARENT,
                alignment: "center",
            },
            {
                dataField: "docSuperseded",
                caption: lang.DOC_SUPERESED,
                alignment: "center",
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.docSuperseded == 'T' || data.docSuperseded == true)? true: false;
                    return cellvalue;
                },
            },
            {
                dataField: "documentRevision",
                caption: lang.DOCUMENT_REVISION,
                alignment: "center",
            },
            {
                dataField: "dmCategory",
                caption: lang.DM_CATEGORY_CODE,
                alignment: "center",
            },
            {
                dataField: "dmTypeCode",
                caption: lang.DM_TYPE_CODE,
                alignment: "center",
            },
            {
                dataField: "dmReferenceDoc",
                caption: lang.REFERENCE_DOCUMENT,
                alignment: "center",
            },
            {
                dataField: "documentIdentifier",
                caption: lang.IDENTIFIER,
                alignment: "center",
            }
        ]
        return columns;
    }

    loadUILayout(dmType) {
        //dm does not have type so default to 1 always get the latest config
        let params = {
            loginId: this.userData.loginId,
            screenName: this.name,
            typeCode: dmType,
            typeRev: 1,
            businessUnit: this.userData.businessUnit
        }
        super.loadUILayout(params).then(result => {
            if (result && angular.isString(result.layoutObject)) {
                this.defaultUiFields();
                let uiLayoutObj = angular.fromJson(result.layoutObject);
                if (uiLayoutObj) {
                    $log.info("Loading custom layout from server");
                    let allSavedElements = super.createAndLoadLookUpMap([uiLayoutObj.criticalView, uiLayoutObj.projectView, uiLayoutObj.classificationView, uiLayoutObj.linkView, uiLayoutObj.nonconfomView, uiLayoutObj.adminDrawerView]);
                    let allDefaultElements = super.createAndLoadLookUpMap([this.criticalView, this.projectView, this.classificationView, this.linkView, this.nonconfomView, this.adminDrawerView]);
                    if (uiLayoutObj.criticalView) {
                        this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
                    }
                    if (uiLayoutObj.projectView) {
                        this.projectView = this.mergeUiLayout(uiLayoutObj.projectView, this.projectView, allSavedElements, allDefaultElements);
                    }
                    if (uiLayoutObj.classificationView) {
                        this.classificationView = this.mergeUiLayout(uiLayoutObj.classificationView, this.classificationView, allSavedElements, allDefaultElements);
                    }
                    if (uiLayoutObj.linkView) {
                        this.linkView = this.mergeUiLayout(uiLayoutObj.linkView, this.linkView, allSavedElements, allDefaultElements);
                    }
                    if (uiLayoutObj.nonconfomView) {
                        this.nonconfomView = this.mergeUiLayout(uiLayoutObj.nonconfomView, this.nonconfomView, allSavedElements, allDefaultElements);
                    }
                    if (uiLayoutObj.adminDrawerView) {
                        this.adminDrawerView = this.mergeUiLayout(uiLayoutObj.adminDrawerView, this.adminDrawerView, allSavedElements, allDefaultElements);
                    }
                }
            }
            else {
                this.defaultUiFields();
                $log.info("using default UI Layout for screen:" + params.screenName + " type:" + dmType);
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
            let combinedArrayOfAllSection = [this.criticalView, this.projectView, this.classificationView, this.linkView, this.nonconfomView, this.adminDrawerView];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            this.assingViewDataSources(this.criticalView, this.projectView, this.classificationView, this.linkView, this.nonconfomView, this.adminDrawerView);
            this.setAccess();
            this.enableDisableFields();
            this.drawAsterisks();

            // if(this.$state.current.name.includes('amtypeuiconfig')){
            //     this.enableDisableTypeFields();
            // }
            //Updating datasource may fire on change event
            self = this;
            setTimeout(function(){ 
                self.dataChanged = false;
            }, 250);
        });
    }

    assingViewDataSources(criticalView, projectView, classificationView, linkView, nonconfomView, adminDrawerView) {
        this.assignUILayoutDataSources(criticalView);
        this.assignUILayoutDataSources(projectView);
        this.assignUILayoutDataSources(classificationView);
        this.assignUILayoutDataSources(linkView);
        this.assignUILayoutDataSources(nonconfomView);
        this.assignUILayoutDataSources(adminDrawerView);

    }
    
    setScreenViewOnly() {
        this.commentAttachmentSetting.isViewOnly = true;
        let combinedArrayOfAllSection = [];
        if ( this.criticalView ) {
            combinedArrayOfAllSection.push(this.criticalView);
        }
        if ( this.projectView ) {
            combinedArrayOfAllSection.push(this.projectView);
        }
        if ( this.classificationView ) {
            combinedArrayOfAllSection.push(this.classificationView);
        }
        if ( this.linkView ) {
            combinedArrayOfAllSection.push(this.linkView);
        }
        if ( this.nonconfomView ) {
            combinedArrayOfAllSection.push(this.nonconfomView);
        }
        super.setScreenViewOnly(combinedArrayOfAllSection);
    }

    enableDisableFields(){
        //toDo

    }

    drawAsterisks(){
        //toDo
    }

    defaultUiFields() {
        this.adminDrawerView = [];
        this.criticalView = [
            {
                id: 1,
                elementType: "input",
                displayLabelID: "TITLE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "docTitle",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 2,
                elementType: "input",
                displayLabelID: "PRIMARY_DOCUMENT",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "filename",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 3,
                elementType: "input",
                displayLabelID: "IDENTIFIER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "documentIdentifier",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 4,
                elementType: "input",
                displayLabelID: "DOCUMENT_REVISION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "documentRevision",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 5,
                elementType: "input",
                displayLabelID: "AUTHOR",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "docAuthor",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 7,
                elementType: "input",
                displayLabelID: "OWNER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "owner",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 8,
                elementType: "input",
                displayLabelID: "FACTORY_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "factoryCode",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 10,
                elementType: "input",
                displayLabelID: "DATE_CREATED",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "dateCreate",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 11,
                elementType: "input",
                displayLabelID: "PARENT_DOCUMENT",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "parentDocument",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 12,
                elementType: "input",
                displayLabelID: "CHECKED_OUT_BY",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "checkedoutBy",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 13,
                elementType: "input",
                displayLabelID: "CHECKED_OUT_LOCATION",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "docPath",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 14,
                elementType: "input",
                displayLabelID: "DATE_CHECKED_OUT",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "dateCheckedout",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 15,
                elementType: "input",
                displayLabelID: "LOCATION_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "location",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 16,
                elementType: "input",
                displayLabelID: "REFERENCE_DOCUMENT",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "dmReferenceDoc",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 17,
                elementType: "checkbox",
                displayLabelID: "TASK_PLAN_REQ",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "detailTaskPlanReq",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
        ];

        this.projectView = [
            {
                id: 18,
                elementType: "searchableinput",
                displayLabelID: "PROJECT",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                bindValue: "dmReferenceDoc",
                ngChangeEventName: "dataUpdated",
                ngClickEventName: "openProjectFindForm",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 19,
                elementType: "searchableinput",
                displayLabelID: "CONTRACT",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                bindValue: "contract",
                ngChangeEventName: "dataUpdated",
                ngClickEventName: "openContractFindForm",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 20,
                elementType: "input",
                displayLabelID: "PRIORITY_RATING",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "priorityRating",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 21,
                elementType: "dropdown",
                displayLabelID: "FRACAS_IDENTIFIER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                dropdownselection: "domain.fracasIdentifierList",
                ngChangeEventName: "dataUpdated",
                bindValue: "fracasIdentifier",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 22,
                elementType: "searchableinput",
                displayLabelID: "PRODUCT_GROUP",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                bindValue: "productGroup",
                ngChangeEventName: "dataUpdated",
                ngClickEventName: "openProductgroup",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 23,
                elementType: "searchableinput",
                displayLabelID: "PRODUCT_SUB_GROUP",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                bindValue: "productSubgroup",
                ngChangeEventName: "dataUpdated",
                ngClickEventName: "openProductSubgroup",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 23,
                elementType: "searchableinput",
                displayLabelID: "PROGRAM_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                bindValue: "programCode",
                ngChangeEventName: "dataUpdated",
                ngClickEventName: "openProgramFindForm",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
        ];
        this.classificationView = [
            {
                id: 24,
                elementType: "input",
                displayLabelID: "DM_TYPE_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "dmTypeCode",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 25,
                elementType: "searchableinput",
                displayLabelID: "DM_CATEGORY_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                bindValue: "dmCategory",
                ngChangeEventName: "dataUpdated",
                ngClickEventName: "openDmCategory",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 26,
                elementType: "searchableinput",
                displayLabelID: "DEPARTMENT_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                bindValue: "deptNumber",
                ngChangeEventName: "dataUpdated",
                ngClickEventName: "openDepartmentFindForm",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 27,
                elementType: "attachmentbarWithTextarea",
                displayLabelID: "COMMENTS", //"Standard Audit Objective",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "",
                bindValue: "commentsForType",
                ngChangeEventName: "commentChanged",
                attachmentSettingsName: "commentAttachmentSetting",
                attachmentSaveEventName: "commentAttachmentSaveEvent",
                zoomMemoEventName: "openZoomMemoForm",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
        ];
        this.linkView = [
            {
                id: 28,
                elementType: "input",
                displayLabelID: "MOBILE_CODE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "docLinkFrom",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 29,
                elementType: "input",
                displayLabelID: "PO_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "poNumber",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 30,
                elementType: "input",
                displayLabelID: "RELEASE_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "releaseNum",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 31,
                elementType: "input",
                displayLabelID: "SEQ_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "docLinkSn",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 32,
                elementType: "input",
                displayLabelID: "PO_LINE",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "poLine",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
        ];
        this.nonconfomView = [
            {
                id: 33,
                elementType: "input",
                displayLabelID: "NC_NUMBER",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "partNumber",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 34,
                elementType: "input",
                displayLabelID: "DATE_CREATED",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "ncDateCreate",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 35,
                elementType: "input",
                displayLabelID: "STATUS",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "ncStatus",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
            {
                id: 36,
                elementType: "input",
                displayLabelID: "DATE_CLOSED",
                isVisible: true,
                isReadOnly: false,
                dataSourceName: "domain.dmData.dmRecord",
                ngChangeEventName: "dataUpdated",
                bindValue: "ncDateClosed",
                isLockIconVisible:       false,
                isRequiredIconVisible:   false,
                isLookupIconVisible:     false,
                isNullIconVisible:       false,
                isValidationIconVisible: false
            },
        ];
    }   

}

export default DmParentDocumentController;
