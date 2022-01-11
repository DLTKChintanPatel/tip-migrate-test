// LINT_TAG BA22FA3D760AF81A7AA6D84CA1482DFE36BA661E0F4AF121C16865098509838E
'use strict';
import $log from 'hlog';
import InternalCustSerialNumRel from '../internalCustSerialNumRel.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../../grid/grid.controller';
import { openZoomMemoForm } from '../../../../common/zoomMemoForm/zoomMemoForm.controller';

class InternalCustSerialNumRelFormViewController extends InternalCustSerialNumRel {
    constructor(internalCustSerialNumRelFormViewService, dataService, $state, internalcustserialnumreldomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('internalCustSerialNumRelFormView', dataService, internalcustserialnumreldomain, internalCustSerialNumRelFormViewService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.timeout = $timeout;
        this.domain = internalcustserialnumreldomain;
        this.internalCustSerialNumRelFormViewService = internalCustSerialNumRelFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.historyListGridContainer = this.enums.INTERNAL_CUST_SN_REL_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = this.enums.INTERNAL_CUST_SN_REL_HISTORY_LIST_GENERIC_NAME;
        this.historyList = [];

        var self = this;
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");

        this.stdTextElement = {
            "id":            "tastdtext",
            "isReadOnly":    false,
            "ngChangeEvent": this.commentChanged,
            "dataSource":    this,
            "bindValue":     "snComments"
        };

        $scope.$on( 'tip:logout', () => {
            $log.info("internalCustSerialNumRelFormView tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.internalCustSerialNumRelViewOnly = self.isInternalCustSerialNumRelViewOnly();
            self.loadCommentData();
        });

        this.initAttachmentBars();
        this.internalCustSerialNumRelViewOnly = this.isInternalCustSerialNumRelViewOnly();
        this.loadCommentData();
    }

    initAttachmentBars () {
        this.snAttachmentSettings = {
            "isViewOnly":          false,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "isNotLegacy":         true
        };

        this.setupAttachBars( this.snAttachmentSettings );
        this.domain.allAttachmentBarSettings = [ this.snAttachmentSettings ];
    }

    loadCommentData() {
        if (this.domain.selectedListRow) {
            this.domain.selectedListRow.dateModifiedString = this.domain.selectedListRow ? this.frmtDateToDate(this.domain.selectedListRow.dateModified) : "";
        }
        this.loadCommentsTextData();
    }

    loadCommentsTextData() {
        this.snAttachmentSettings.attachmentGrp = 0;
        if (this.domain.selectedListRow) {
            this.snAttachmentSettings.attachmentGrp = this.domain.selectedListRow.custSnAttachmentGrp;
            this.snAttachmentSettings.isViewOnly = this.isInternalCustSerialNumRelViewOnly();
            let memoTextReqDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         this.domain.selectedListRow.custSnMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.internalCustSerialNumRelFormViewService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snComments = data.memoHtml;
                            this.domain.selectedListRow.commentsText = this.snComments;
                        } else {
                            this.snComments = "";
                        }
                    });
            } else {
                this.snComments = "";
            }
        } else {
            this.snComments = "";
        }
    }

    snAttachmentSaveEvent(attachmentGrp) {
        this.domain.selectedListRow.custSnAttachmentGrp = attachmentGrp;
        this.domain.selectedListRow.isCustSnAttachmentRevised = "T";
        this.dataModified();
    }

    openZoomMemoForm ( element ) {
        $log.info( 'this.openZoomMemoForm' );
        this.zoomElement = element;
        this.zoomElement.isReadOnly = this.internalCustSerialNumRelViewOnly;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    closeMemoFormPopUp() {
        this.commentChanged(this);
    }

    commentChanged(self) {
        self.domain.selectedListRow.commentsText = self.snComments;
        self.domain.selectedListRow.isCustSnTextRevised = "T";
        self.dataModified();
    }

    openLocationFindFormModal() {
        angular.element("#locationQuery").modal("show");
        openLocationFindForm(this, { "moduleType": "SN" }, false);
    }

    locationFindFormGridClickOK(selectedRows) {
        angular.element('#locationQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.locateCode = selectedRows[0].locateCode;
            this.dataModified();
        }
    }

    openProjectFindFormModal() {
        angular.element("#projectQuery").modal("show");
        openProjectFindForm(this, {}, false, false);
    }

    projectFindFormGridClickOK(selectedRows) {
        angular.element('#projectQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.project = selectedRows[0].project;
            this.domain.selectedListRow.contract = selectedRows[0].contract;
            this.domain.selectedListRow.priorityRating = selectedRows[0].priorityRating;
            this.dataModified();
        }
    }

    openContractFindFormModal() {
        angular.element("#contractQuery").modal("show");
        openContractFindForm(this, false);
    }

    contractFindFormGridClickOK(selectedRows) {
        angular.element('#contractQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.contract = selectedRows[0].contract;
            this.dataModified();
        }
    }

    openCustomerFindFormModal() {
        angular.element("#customerQuery").modal("show");
        openCustomerFindForm(this);
    }

    customerFindFormGridClickOK(selectedRows) {
        angular.element('#customerQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.customerNumber = selectedRows[0].customer;
            this.dataModified();
        }
    }

    openAuditTrail() {
        let params = {
            "partNumber":   this.domain.selectedListRow.partNumber,
            "serialnum":    this.domain.selectedListRow.serialnum,
            "businessUnit": this.domain.selectedListRow.businessUnit
        };
        this.internalcustserialnumrelservice.getGSerialAssignHistList(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMessTraceElementStatusQueryModal").modal("show");
            } else {
                angular.element("#internalCustSnRelAuditModal").modal("show");
                this.internalCustSnRelHistoryListGridConfig = this.getHistoryListGridConfig(this);
                this.historyList = data.gSerialAssignAuditList;
                getGridInstance(this.historyListGridContainer).refresh();
            }
        });
    }

    getHistoryListGridConfig (  ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.internalcustserialnumrelservice.getHistoryListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 300;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.historyListGridContainer, this.historyListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.historyListGridContainer, this.historyListGenericName, this.gridConfigList, this.vari[0], false );
        };
        return gridConfig;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.dataChanged ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#internalCustSerialNumRelFormViewWarningModal' ).modal( 'show' );
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.commentChanged(self);
                }
            });
        };
        // editorConfig.readOnly = vm.isInternalCustSerialNumRelViewOnly();
        editorConfig.bindingOptions = {
            "value":    'vm.snComments',
            "readOnly": 'vm.internalCustSerialNumRelViewOnly',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default InternalCustSerialNumRelFormViewController;
