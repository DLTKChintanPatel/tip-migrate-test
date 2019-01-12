'use strict';
import $log from 'hlog';
import DocumentManagementController from '../../documentManagement.controller'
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

class DmParentDocumentController extends DocumentManagementController {
    constructor(dmParentDocumentService, dataService, documentManagementdomain, $state, $stateParams, $q, $scope, $location, $timeout) {
        super('dmParentDocument', dataService, documentManagementdomain, dmParentDocumentService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.dmParentDocumentService = dmParentDocumentService;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.dataService = dataService;
        this.domain = documentManagementdomain;
        this.service = dmParentDocumentService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.todayDate = new Date();
        // this.standardDispoGridContainer = 'standardDispoGridContainer';
        this.keywordDmGridContainer = 'keywordDmGridContainer';
        // this.traceGridContainer = 'traceGridContainer';
        // this.assignGridContainer = 'assignGridContainer';
        this.dmDocumentToKeywordList = [];
        this.initMiscProperties();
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
            // self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        });

        $scope.$on('DM_PROCESS_SAVE', () => {
            this.process();
        });

        if( self.vari ) {
            self.serialAssignGridConfig = self.getSerialAssignGridConfig();
        }
        this.activate();

    }
    activate() {
        super.activate();
        this.initAttachmentBars();
        this.loadFracasIdentifier();
        this.setDocumentAsPerDmSetUp();
        this.userData = this.dataService.getUser().getUserData();
    }

    // revisionOk() {
    //     angular.element( '#DmRevisionSelect' ).modal( 'hide' );
    //     this.userData = this.dataService.getUser().getUserData();
    //     this.domain.documentBean = {};
    //     this.domain.setDefaults(this.userData, this.domain.dmTypeInDM);
    //     this.activate();
    // }

    loadFracasIdentifier() {
        let params = {
            rStatus: "A",
            businessUnit: 'PRD'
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
            'dmsn': this.domain.documentBean.dmsn,
            'businessUnit': this.domain.documentBean.businessUnit,
            'dmStatus': this.domain.documentBean.dmStatus
        }
        this.dataService.documentProcessToNextStatus(params)
        .then( data => {
            $log.info( 'Received: ', data );
            if ( data.message ) {
                this.$state.go( 'error', { "data": data.message } );
            } else {
                this.domain.setProcessEnabled(true);
                this.domain.documentBean = data.data.dmDocument;
                if (this.domain.documentBean.dmStatus === 'WA') {
                    this.$state.go("app.documentmanagement.dmapprovals");
                } else if (this.domain.documentBean.dmStatus === 'WR') {
                    this.$state.go("app.documentmanagement.dmrelease");
                } else if (this.domain.documentBean.dmStatus === 'REL'){
                    this.$state.go("app.documentmanagement.dmrelease");
                }
            }
        });
    }

    setDocumentAsPerDmSetUp() {
        this.domain.documentBean.dateCheckedout = this.dateToFrmtDate(this.todayDate);
        this.domain.documentBean.dateModified = this.dateToFrmtDate(this.todayDate);
        if (this.domain.documentBean.dateCheckedout) {

        }
        if (this.domain.dmTypeInDM) {
            if (this.domain.dmTypeInDM.autoAssignDocAuthor === "T") {
                this.domain.documentBean.docAuthor = this.userData.loginId;
            }

            if (this.domain.dmTypeInDM.autoAssignDocOwner === "T") {
                this.domain.documentBean.owner = this.userData.loginId;
            }
        }
    }

    initMiscProperties() {
        this.dataObject = {};
        this.userData = {};
    }


    /** initUISortingOptions sets the bootstrap ui-sortable options. these allow ui fields to be dragged and dropped. */
    initUISortingOptions() {
        this.sortableOptionsNCDrawer = {
            "connectWith": '#NCClosureId .tipitem',
            'ui-floating': true,
            "helper": 'clone',
        };
        this.sortableOptionsGeneralView = {
            "connectWith": '#NCClosureId .tipitem',
            'ui-floating': true,
            "helper": 'clone'
        };
        this.sortableOptionsStandardView = {
            "connectWith": '#NCClosureId .tipitem',
            'ui-floating': true,
            "helper": 'clone'
        };

        if (this.userData.isWebAdmin == false) {
            this.sortableOptionsNCDrawer = {
                "disabled": true
            };
            this.sortableOptionsGeneralView = {
                "disabled": true
            };
            this.sortableOptionsStandardView = {
                "disabled": true
            };
        }
    }

    initAttachmentBars() {
        this.clsAttachSettings = {
            "isViewOnly": false,
            "moduleType": "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.standardClosureAttachSettings = {
            "isViewOnly": true,
            "moduleType": "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize": 0,
            "allowProprietary": false,
            "canShowProprietary": false,
            "businessUnit": "",
            "attachmentGrp": 0,
            "viewingDoc": false
        };

        this.setupAttachBars(this.clsAttachSettings);
        this.setupAttachBars(this.standardClosureAttachSettings);
    }


    insertPartNumber() {
        // angular.element( '#partNumberQuery' ).modal( 'show' );
        // openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK(selectedRow) {
        // angular.element( '#partNumberQuery' ).modal( 'hide' );
        // this.dataObject.partNumber = selectedRow[0].partNumber;
    }

    openCustomerFindForm() {
        // angular.element( '#customerQuery' ).modal( 'show' );
        // openCustomerFindForm( this );
    }

    customerFindFormGridClickOK(selectedRow) {
        // angular.element( '#customerQuery' ).modal( 'hide' );
        // // this.dataObject.customer = selectedRow[0].customer;
    }

    openCaSupplierFindForm() {
        // angular.element( '#supplierQuery' ).modal( 'show' );
        // openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK(supplierRowData) {
        //To differentiate incase of mutiple supplier fields, set a flag and then assign the value
        // this.dataObject.supplier = supplierRowData.supplierNumber;
    }

    openProjectFindForm() {
        let findFormParams = {};
        // findFormParams.useProgramToProject = 'F'; // Need to discuss for this param //this.ncType.useProgramToProject;
        // findFormParams.programCode = this.dataObject.programCode;

        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this, findFormParams);
    }

    projectFindFormGridClickOK(selectedRow) {
        angular.element('#projectQuery').modal('hide');
        this.domain.documentBean.project = selectedRow[0].project;
        this.domain.documentBean.contract = selectedRow[0].contract;
        this.domain.documentBean.priorityRating = selectedRow[0].priorityRating;
    }

    openContractFindForm() {
        angular.element('#contractQuery').modal('show');
        openContractFindForm(this);
    }

    contractFindFormGridClickOK(selectedRow) {
        angular.element('#contractQuery').modal('hide');
        this.domain.documentBean.project = selectedRow[0].project;
        this.domain.documentBean.contract = selectedRow[0].contract;
        this.domain.documentBean.priorityRating = selectedRow[0].priorityRating;
    }

    openProgramFindForm() {
        let findFormParams = {};
        findFormParams.moduleType = "";
        findFormParams.useContractToProgram = 'F'; // Need to discuss for this param //this.ncType.useContractToProgram;
        findFormParams.contract = this.domain.documentBean.contract;
        findFormParams.useProjectToProgram = 'F'; // Need to discuss for this param //this.ncType.useProjectToProgram;
        findFormParams.project = this.domain.documentBean.project;

        angular.element('#programQuery').modal('show');
        openProgramFindForm(this, findFormParams);
    }

    programFindFormGridClickOK(selectedRow) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.domain.documentBean.programCode = selectedRow[0].programCode;
        this.dataModified();
    }

    openLocationForm() {
        // angular.element( '#locationQuery' ).modal( 'show' );
        // openLocationFindForm( this, null ); // Need to discuss for this param//enums.MODULE_NAME_NC
    }

    locationFindFormGridClickOK(selectedRow) {
        // this.dataObject.locationCode = selectedRow[0].locateCode;
        // angular.element( '#locationQuery' ).modal( 'hide' );
    }

    openFactoryFindForm() {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this, "" ); // Need to discuss for this param //"DM"
    }

    factoryFindFormGridClickOK(selectedRow) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.domain.documentBean.factoryCode = selectedRow[0].factoryCode;
    }

    openDepartmentFindForm() {
        angular.element( '#departmentQuery' ).modal( 'show' );
        openDepartmentFindForm( this );
    }

    departmentFindFormGridClickOK(selectedRow) {
        angular.element( '#departmentQuery' ).modal( 'hide' );
        this.domain.documentBean.deptNumber = selectedRow[0].deptNumber;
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

    }

    openProductgroup() {

    }

    openDmCategory() {
        angular.element('#dmCategoryQuery').modal('show');
        openDMCategoryFindForm(this);
    }

    dmCategoryFindFormGridClickOK(selectedRows) {
        this.domain.documentBean.dmCategory = selectedRows[0].dmCategory;
        angular.element('#dmCategoryQuery').modal('hide');
    }

    openKeyword() {
        angular.element('#keywordQueryDm').modal('show');
        openkeywordFindForm(this);
    }

    keywordFindFormGridClickOK(selectedRows) {
        this.domain.documentBean.dmCategory = selectedRows[0].dmCategory;
        angular.element('#keywordQueryDm').modal('hide');
    }

    addLoginIdlRelation() {
        let row ={     
            dmDocumentToKeywordPk: 0,
            "dmsn":               0,
            "keyword":             "",
            "businessUnit":        this.userData.businessUnit
        }
        this.dmDocumentToKeywordList.push(row);
        this.domain.documentBean.dmDocumentToKeywordList.push(row);
        this.selectedRelationIndex = this.dmDocumentToKeywordList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.keywordDmGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.dataChangedInGrid();
    }

    deleteLoginIdRelation() {
        
    }

    saveLoginIdRelation() {
        
    }
    
    rowCancelChanges() {
        
    }

    getSerialAssignGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmParentDocumentService.getSerialAssignGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 
            e.component.selectRowsByIndexes( 0 );
        };
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // if (angular.isObject(e) && angular.isObject(e.selectedRowsData[0])) {
            //     this.getStandardTextMemo(e.selectedRowsData[0]);
            // }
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
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openKeyword(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                }
            } );
        };
        return gridConfig;
    }
    loadSerialAssignGridWithData () {
        this.serialAssignGridConfig = this.getSerialAssignGridConfig();
        this.serialAssignGridData = [];
    }
    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        switch ( this.idSwitch ) {
            case 'author':
                this.dataObject.author = rowData[0].loginId;
                break;
            case 'owner':
                this.dataObject.owner = rowData[0].loginId;
                break;
            default:
        }
    }

    getPwadmin() {
 
    }

    saveData() {
        let params = angular.copy(this.domain.documentBean);
        if (this.isValidationPass()) {
            this.dataService.saveOrUpdateDmDocument(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.vari[0].data.message;
                    angular.element("#warningMess").modal("show");
                } else if(data.data.dmDocument) {
                    this.domain.documentBean = data.data.dmDocument;
                    this.domain.documentBean.revision = data.data.dmDocument.revision+1;
                    this.dmDocumentToKeywordList = this.domain.documentBean.dmDocumentToKeywordList;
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
        $('#commentsText').attr('contenteditable', !this.screenIsViewOnly);
        this.commentAttachmentSetting.attachmentGrp = dmType.attachmentGrp;
        if (dmType && dmType.commentsMtsn > 0) {
            let memoRequestDto = {
                "moduleType": "DM",
                "rStatus": "A",
                "mtsn": dmType.commentsMtsn,
                "businessUnit": dmType.businessUnit
            };
            if (memoRequestDto.mtsn != null && memoRequestDto.mtsn != 0) {
                this.dataService.getMemo(memoRequestDto)
                    .then(data => {
                        $("#commentsText").html(data.data.memoHtml);
                    });
            } else {
                $("#commentsText").html("");
            }
        }
        else {
            $("#commentsText").html("");
        }
    }

    commentAttachmentSaveEvent(attachmentGrp) {
        // this.domain.dmType.attachmentGrp = attachmentGrp;
        // this.domain.dmType.isAttachmentModified = "T";
        // this.dataModified();
    }

    commentChanged() {
        // this.domain.dmType.commentsMtsn = this.commentsForType;
        // this.domain.dmType.isCommentRevised = "T"
        // this.dataModified();
    }
    isValidationPass() {
        if (!this.domain.documentBean.docTitle) {
            this.warningMessage = this.vari[0].VALID_TITLE_DM;
                angular.element("#warningMess").modal("show");
                return false;
        }

        if (!this.domain.documentBean.documentIdentifier) {
            this.warningMessage = this.vari[0].VALID_IDENTIFIER_DM;
                angular.element("#warningMess").modal("show");
                return false;
        }

        if (!this.domain.documentBean.docAuthor) {
            this.warningMessage = this.vari[0].VALID_AUTHOR_DM;
                angular.element("#warningMess").modal("show");
                this.preventWarningMessageClickOk = function () {
                    setTimeout(function () {
                        $("#docAuthor").focus();
                    }, 300);
                }
                return false;
        }

        if (!this.domain.documentBean.owner) {
            this.warningMessage = this.vari[0].VALID_OWNER_DM;
                angular.element("#warningMess").modal("show");
                return false;
        }

        if (!this.domain.documentBean.factoryCode) {
            this.warningMessage = this.vari[0].VALID_FACTORY_DM;
                angular.element("#warningMess").modal("show");
                return false;
        }

        if (!this.domain.documentBean.dmCategory) {
            this.warningMessage = this.vari[0].VALID_CATEGORY_DM;
                angular.element("#warningMess").modal("show");
                return false;
        }
        return true;
    }

    // openZoomMemoForm ( element ) {
    //     this.zoomElement = element;
    //     angular.element( "#zoomMemo" ).modal( "show" );
    //     openZoomMemoForm( this );
    // }

}
export default DmParentDocumentController;
