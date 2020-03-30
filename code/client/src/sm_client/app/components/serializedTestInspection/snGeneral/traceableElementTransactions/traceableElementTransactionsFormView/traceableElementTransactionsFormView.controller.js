// LINT_TAG CCC4EA851DE4EA690DE57B3A2F1B191D8A78D7ADB5C58E294EEE994656E76EB6
'use strict';
import $log from 'hlog';
import traceableElementTransactionsController from '../traceableElementTransactions.controller';
import GridController from '../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, activatePivotGrid } from '../../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFind/workCenterFind.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';
import { openDefectCodeFindForm } from '../../../../common/defectCodeFindForm/defectCodeFindForm.controller';
import { openWorkShiftFindForm } from '../../../../common/workShiftFindForm/workShiftFindForm.controller';

class traceableElementTransactionsFormViewController extends traceableElementTransactionsController {
    constructor(traceableElementTransactionsFormViewService, dataService, $state, traceableelementtransactionsdomain, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain) {
        super('traceableElementTransactionsFormView', dataService, traceableelementtransactionsdomain, traceableElementTransactionsFormViewService, $state, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain);

        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = traceableelementtransactionsdomain;
        this.traceableElementTransactionsFormViewService = traceableElementTransactionsFormViewService;
        this.userData = this.dataService.getUser().getUserData();
        this.isFromSfe = this.$state.current.name.includes("sfetransaction");

        this.historyListGridContainer = this.enums.TRACE_ELEMENT_TRANS_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = this.enums.TRACE_ELEMENT_TRANS_HISTORY_LIST_GENERIC_NAME;
        this.historyList = [];

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        var self = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on( 'RECORD_CHANGED', function (event, arg) {
            self.loadData();
        } );

        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.commentsHistAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.snSpecInstAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "attachmentGrpList":   null,
            "viewingDoc":          false
        };

        this.visibleAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false,
            "attachmentGrpList":   null,
            "insertFileOnly":      true
        };

        this.overrideAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(self.commentsAttachSettings);
        this.setupAttachBars(self.snSpecInstAttachSettings);
        this.setupAttachBars(self.visibleAttachmentSettings);
        this.setupAttachBars(self.commentsHistAttachSettings);
        this.setupAttachBars(self.overrideAttachSettings);

        $scope.checkBoxToggled = function (e) {
            $log.info(e);
            if (e.value == undefined) {
                /**
                 * Return - in this case, else we get into a loop
                 *  and go out of stack.
                 */
                return;
            }
            if (e.previousValue) {
                /** Handles the case when the previous value is true */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": false
                });
            } else {
                if (e.previousValue === false) {
                    /** Handles the case when the previous value is defined and is false */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": undefined
                    });
                } else {
                    /** Handles the case when the previous value is undefined */
                    $("#" + e.element.context.id).dxCheckBox({
                        "value": true
                    });
                }
            }
        };

        $scope.$on('tip:logout', () => {
            $log.info("traceableElementTransactionsFormView tip:logout");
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

        this.loadData();
    }

    loadData() {
        this.isSfeReadOnly = false;
        if (this.domain.selectedGridRow) {
            this.record = this.domain.selectedGridRow;
            this.commentsAttachSettings.attachmentGrp = this.record.attachmentGrp;
            this.convertDate(this.record);
        } else {
            this.record = {};
            this.commentsAttachSettings.attachmentGrp = 0;
        }
        if (this.domain.isShopFloorTransaction) {
            this.isSfeReadOnly = true;
        }
        this.commentsAttachSettings.isViewOnly = this.isSfeReadOnly || this.isTraceElemTransactionsViewOnly();
        if (this.record.overrideBy) {
            this.overrideAttachSettings.attachmentGrp = this.record.overrideAttachmentGrp;
        } else {
            this.overrideAttachSettings.attachmentGrp = 0;
        }
        this.loadCommentsData();
        this.loadOverrideTextData();
        this.loadSpecInsData();
    }

    convertDate(record) {
        this.dateUidConfirmed = this.dateToFrmtDateDetailed( record.dateUidConfirmed );
        this.dateModifiedString = this.dateToFrmtDateDetailed(record.dateModified) ;
        this.record.opdatetime = this.frmtDateToDate( record.opdatetime );
    }

    loadCommentsData() {
        if (this.record) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.record.transHistMtsn,
                "businessUnit": this.record.businessUnit
            };

            if (this.record.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableElementTransactionsFormViewService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snComments = data.memoHtml;
                            this.record.commentText = this.snComments;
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

    loadOverrideTextData() {
        if (this.record && this.record.overrideBy) {
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.record.overrideMtsn,
                "businessUnit": this.record.businessUnit
            };

            if (this.record.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableElementTransactionsFormViewService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.record.overrideText = data.text;
                        } else {
                            this.record.overrideText = "";
                        }
                    });
            } else {
                this.record.overrideText = "";
            }
        } else {
            this.record.overrideText = "";
        }
    }

    snCommentAttachmentSaveEvent(attachmentGrp) {
        this.record.attachmentGrp = attachmentGrp;
        this.dataModified();
    }

    commentChanged() {
        this.record.commentText = this.snComments;
        this.record.isCommentRevised = "T";
        this.dataModified();
    }

    loadSpecInsData() {
        this.snSpecInstAttachSettings.attachmentGrpList = 0;
        this.visibleAttachmentSettings.attachmentGrpList = 0;
        if (this.record && this.record.snsn && this.record.businessUnit) {
            let params = {
                "revision":     this.record.revision,
                "businessUnit": this.record.businessUnit,
                "snsn":         this.record.snsn
            };
            this.traceableElementTransactionsFormViewService.getSnSpecInstructionsForSnTransHist(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    angular.element( "#traceElementTransFormViewWarningModal" ).modal( "show" );
                } else {
                    let specInsData = data ? data : null;
                    this.loadSnSpecInstructionsData(specInsData);
                }
            });
        }
    }

    loadSnSpecInstructionsData(specInsData) {
        if (specInsData) {
            this.snSpecInstAttachSettings.attachmentGrpList = specInsData.attachmentGrpList;
            this.visibleAttachmentSettings.attachmentGrpList = specInsData.attachmentGrpViewableList;
            this.snSpecInstText = specInsData.snSpecTextHtml;
        }
    }

    openAuditTrail() {
        if (this.domain.selectedGridRow) {
            let params = {
                "snsn":         this.domain.selectedGridRow.snsn,
                "businessUnit": this.domain.selectedGridRow.businessUnit
            };
            this.traceableElementTransactionsFormViewService.getTraceElementTransactionsAuditTrail(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#traceElementTransFormViewWarningModal").modal("show");
                } else {
                    angular.element("#traceElementTransAuditModal").modal("show");
                    this.commentsHistAttachSettings.attachmentGrp = 0;
                    this.snCommentsHist = "";
                    this.traceElementTransHistoryListGridConfig = this.getHistoryListGridConfig();
                    this.historyList = data.snTransHistAuditList || [];
                    getGridInstance(this.historyListGridContainer).refresh();
                }
            });
        }
    }

    getHistoryListGridConfig (  ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.traceableElementTransactionsFormViewService.getListGridColumns( this.vari[0] );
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
        gridConfig.onRowClick = ( e ) => {
            this.selectedHistRec = e.data ? e.data : null;
            this.loadHistCommentsData();
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.historyListGridContainer, this.historyListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.historyListGridContainer, this.historyListGenericName, this.gridConfigList, this.vari[0], false );
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, this.historyList );
        };
        return gridConfig;
    }

    loadHistCommentsData() {
        this.commentsHistAttachSettings.attachmentGrp = 0;
        if (this.selectedHistRec) {
            this.commentsHistAttachSettings.attachmentGrp = this.selectedHistRec.attachmentGrp;
            let memoTextReqDto = {
                "moduleType":   "SN",
                "rStatus":      "A",
                "mtsn":         this.selectedHistRec.transHistMtsn,
                "businessUnit": this.selectedHistRec.businessUnit
            };

            if (this.record.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.traceableElementTransactionsFormViewService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.snCommentsHist = data.memoHtml;
                        } else {
                            this.snCommentsHist = "";
                        }
                    });
            } else {
                this.snCommentsHist = "";
            }
        } else {
            this.snCommentsHist = "";
        }
    }

    openPartNumberFindFormModal(fldName) {
        this.fldName = fldName;
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRows) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            if (this.fldName == "PN") {
                this.record.partNumber = selectedRows[0].partNumber;
                this.fldName = "";
                this.dataModified();
            } else if ( this.fldName == "COMP") {
                this.record.component = selectedRows[0].partNumber;
                this.fldName = "";
                this.dataModified();
            }
        }
    }

    openWorkOrderFindFormModal(fldName) {
        this.fldName = fldName;
        angular.element("#WorkOrderFind").modal("show");
        openWorkOrderFindForm(this, null, null);
    }

    selectWorkOrderFind(selectedListRow) {
        angular.element("#WorkOrderFind").modal("hide");
        if (selectedListRow) {
            if (this.fldName == "WO") {
                this.record.workOrder = selectedListRow.workOrder;
                this.fldName = "";
                this.dataModified();
            } else if ( this.fldName == "PWO") {
                this.record.prevWorkOrder = selectedListRow.workOrder;
                this.fldName = "";
                this.dataModified();
            }
        }
    }

    openOperationFindFormModal(fldName) {
        this.fldName = fldName;
        angular.element("#OperationFind").modal("show");
        let params = {
            "appliesTo": []
        };
        openOperationFindForm(this, params, false);
    }

    selectOperationFind(selectedListRows) {
        if (selectedListRows && selectedListRows.length > 0) {
            if (this.fldName == "OC") {
                this.record.operationCode = selectedListRows[0].operationCode;
                this.fldName = "";
                this.dataModified();
            } else if ( this.fldName == "NOC") {
                this.record.nextOperationCode = selectedListRows[0].operationCode;
                this.fldName = "";
                this.dataModified();
            }
        }
    }

    openLocationFindFormModal() {
        angular.element("#locationQuery").modal("show");
        openLocationFindForm(this, { "moduleType": "SN" }, false);
    }

    locationFindFormGridClickOK(selectedRows) {
        angular.element('#locationQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.record.locateCode = selectedRows[0].locateCode;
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
            this.record.project = selectedRows[0].project;
            this.dataModified();
        }
    }

    openWorkCenterFindFormModal() {
        openWorkCenterFindForm(this);
    }

    openWorkShiftForm() {
        angular.element("#workShiftFind").modal("show");
        openWorkShiftFindForm(this);
    }

    workShiftFindFormGridClickOK(selectedRows) {
        angular.element('#workShiftFind').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.record.workShift = selectedRows[0].workShift;
            this.dataModified();
        }
    }

    workCenterFindFormGridClickOK(selectedListRow) {
        angular.element('#workCenterQuery').modal('hide');
        if (selectedListRow) {
            this.record.workCenter = selectedListRow.workCenter;
            this.dataModified();
        }
    }

    openFactoryFindFormModal() {
        openFactoryFindForm(this, "SN", false);
    }

    factoryFindFormGridClickOK(selectedRows) {
        angular.element('#factoryQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.record.factoryCode = selectedRows[0].factoryCode;
            this.dataModified();
        }
    }

    openDefectCodeFindFormModal() {
        openDefectCodeFindForm(this, null, false);
    }

    defectCodeFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.record.defectnum = selectedRows[0].defectCode;
            this.dataModified();
        }
    }

    openSupplierFindFormModal() {
        angular.element("#supplierQuery").modal("show");
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        if (supplierRowData) {
            this.record.compvend = supplierRowData.supplierNumber;
            this.dataModified();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.record && this.record.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.record.supplier
            };
            this.traceableElementTransactionsFormViewService.validateSupplier(params).then(data => {
                this.domain.siteCodeList = data.siteCodeList || [];
                this.record.siteCode = "";
                if (this.domain.siteCodeList && this.record.siteCode && this.domain.siteCodeList.indexOf(this.record.siteCode) < 0) {
                    this.record.siteCode = "";
                }
            });
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.selectedGridRow) {
                    if (this.domain.dataChanged ) {
                        event.preventDefault();
                        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        angular.element( '#traceElementTransFormViewWarningModal' ).modal( 'show' );
                    }
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getEditorConfigSnComm() {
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
        editorConfig.readOnly = 'vm.isCommentsReadOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.snComments',
            "readOnly": 'vm.isCommentsReadOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isCommentsReadOnly() {
        return this.isSfeReadOnly || this.isTraceElemTransactionsViewOnly();
    }

    getEditorConfigSpecIns() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.snSpecInstText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigCommHist() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.snCommentsHist',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default traceableElementTransactionsFormViewController;
