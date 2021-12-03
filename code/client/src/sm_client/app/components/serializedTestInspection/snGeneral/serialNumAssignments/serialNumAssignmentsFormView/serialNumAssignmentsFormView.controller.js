// LINT_TAG 7EC1DEFFAE5D1A7D2E50038459283A7CDE51E6E05ED503C9C91B100DF23BEE86
'use strict';
import $log from 'hlog';
import SerialNumAssignments from '../serialNumAssignments.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openUidForm } from '../../../../common/uidForm/uidForm.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll } from '../../../../grid/grid.controller';

class SerialNumAssignmentsFormViewController extends SerialNumAssignments {
    constructor(serialNumAssignmentsFormViewService, dataService, $state, serialnumassignmentsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('serialNumAssignmentsFormView', dataService, serialnumassignmentsdomain, serialNumAssignmentsFormViewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.timeout = $timeout;
        this.domain = serialnumassignmentsdomain;
        this.serialNumAssignmentsFormViewService = serialNumAssignmentsFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.historyListGridContainer = this.enums.SN_SERIAL_ASSIGNS_HIST_LIST_GRID_CONTAINER;
        this.historyListGenericName = this.enums.SN_SERIAL_ASSIGNS_HIST_LIST_GENERIC_NAME;
        this.historyList = [];
        this.itemStatus = {};
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("serialNumAssignmentsFormView tip:logout");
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
            self.loadCommentData();
            self.updateItemStatus();
        });

        this.initAttachmentBars();

        this.serialNumAssignmentsHistoryListGridConfig = this.getHistoryListGridConfig(this);

        this.timeout(() => {
            this.loadCommentData();
            this.updateItemStatus();
        }, 0);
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
        $('#snComments').attr('contenteditable', !this.isSerialNumAssignmentsViewOnly());
        this.loadCommentsTextData();
    }

    loadCommentsTextData() {
        this.snComments = "";
        this.snAttachmentSettings.attachmentGrp = 0;
        if (this.domain.selectedListRow) {
            this.snAttachmentSettings.attachmentGrp = this.domain.selectedListRow.custSnAttachmentGrp;
            this.snAttachmentSettings.isViewOnly = this.isSerialNumAssignmentsViewOnly();
            let memoTextReqDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         this.domain.selectedListRow.custSnMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.serialNumAssignmentsFormViewService.getMemoText(memoTextReqDto)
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
            $('#snComments').attr('contenteditable', false);
        }
    }

    snAttachmentSaveEvent(attachmentGrp) {
        this.domain.selectedListRow.custSnAttachmentGrp = attachmentGrp;
        this.domain.selectedListRow.isCustSnAttachmentRevised = "T";
        this.dataModified();
    }

    commentChanged() {
        this.domain.selectedListRow.commentsText = this.snComments;
        this.domain.selectedListRow.isCustSnTextRevised = "T";
        this.dataModified();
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

    openWorkOrderFindFormModal() {
        angular.element("#WorkOrderFind").modal("show");
        openWorkOrderFindForm(this, null, null);
    }

    selectWorkOrderFind(selectedListRow) {
        angular.element("#WorkOrderFind").modal("hide");
        if (selectedListRow) {
            this.domain.selectedListRow.workOrder = selectedListRow.workOrder;
            this.dataModified();
        }
    }

    openPartNumberFindFormModal() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRows) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.partNumber = selectedRows[0].partNumber;
            this.dataModified();
        }
    }

    openAuditTrail() {
        let params = {
            "partNumber":   this.domain.selectedListRow.partNumber,
            "serialnum":    this.domain.selectedListRow.serialnum,
            "businessUnit": this.domain.selectedListRow.businessUnit
        };
        this.serialNumAssignmentsFormViewService.getGSerialAssignHistList(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMessSerialNumAssignmentsQueryModal").modal("show");
            } else {
                angular.element("#serialNumAssignmentsAuditModal").modal("show");
                this.internalCustSnRelHistoryListGridConfig = this.getHistoryListGridConfig(this);
                this.historyList = data.gSerialAssignAuditList;
                getGridInstance(this.historyListGridContainer).refresh();
            }
        });
    }

    getHistoryListGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.serialNumAssignmentsFormViewService.getHistoryListGridColumns( this.vari[0] );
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
                    angular.element( '#warningMessSerialNumAssignmentsQueryModal' ).modal( 'show' );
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
                    self.commentChanged();
                }
            });
        };
        editorConfig.readOnly = 'vm.isSerialNumAssignmentsViewOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.snComments',
            "readOnly": 'vm.isSerialNumAssignmentsViewOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    updateItemStatus () {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "partNumber":    this.domain.queryObject.partNumber,
            "serialNumber":  this.domain.selectedListRow.serialnum,
            "workOrder":     this.domain.queryObject.workOrder,
            "lastOperation": this.domain.queryObject.lastOperation,
            "operator":      this.domain.queryObject.operator,
        };
        return this.dataService.getTraceElementStatusQueryResult(params).then(results => results.data).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMessTraceElementStatusQueryModal").modal("show");
            } else {
                this.itemStatus = data.traceElementStatusList[0] || {};
            }
        });
    }

    openUidForm () {
        let rows = [ {
            "partNumber":      this.domain.selectedListRow.partNumber,
            "serialNumber":    this.domain.selectedListRow.serialnum,
            "storedUid":       this.domain.selectedListRow.storedUid,
            "rawUid":          this.domain.selectedListRow.rawUid,
            "concatenatedUid": this.domain.selectedListRow.concatenatedUid,
            "isViewOnly":      this.isSerialNumAssignmentsViewOnly()
        } ];

        openUidForm(this, rows, false);
    }

    uidFormGridClickOK () {
    }

    saveUidRow (row) {
        this.updateUidRows([ row ]);
    }

    updateUidRows (rows) {
        this.domain.selectedListRow.storedUid = rows[0].storedUid;
        this.domain.selectedListRow.rawUid = rows[0].rawUid;
        this.domain.selectedListRow.concatenatedUid = rows[0].concatenatedUid;
        this.saveDataToDb(false, false);
    }
}

export default SerialNumAssignmentsFormViewController;
