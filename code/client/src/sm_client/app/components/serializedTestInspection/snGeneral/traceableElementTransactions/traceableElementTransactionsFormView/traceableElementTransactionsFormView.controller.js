// LINT_TAG CAF4F3D970D726E9EE91EF6783B171A5E9ACEB49550EE4116F2B2658C1379613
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
import { openLinkedNcCreationPrompt } from '../../../../common/linkedNcCreationPrompt/linkedNcCreationPrompt.controller';
import { showInfoDrilldown } from '../../../../common/infoDrilldownForm/infoDrilldownForm.controller';
import lodash from 'lodash';

class traceableElementTransactionsFormViewController extends traceableElementTransactionsController {
    constructor(traceableElementTransactionsFormViewService, dataService, $state, traceableelementtransactionsdomain, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain) {
        super('traceableElementTransactionsFormView', dataService, traceableelementtransactionsdomain, traceableElementTransactionsFormViewService, $state, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain);

        this.dataService = dataService;
        this.scope = $scope;
        this.$scope = $scope;
        this.$compile = $compile;
        this.$stateParams = $stateParams;
        this.timeout = $timeout;
        this.domain = traceableelementtransactionsdomain;
        this.traceableElementTransactionsFormViewService = traceableElementTransactionsFormViewService;
        this.userData = this.dataService.getUser().getUserData();
        this.isFromSfe = this.$state.current.name.includes("sfetransaction");

        this.historyListGridContainer = this.enums.TRACE_ELEMENT_TRANS_HISTORY_LIST_GRID_CONTAINER;
        this.historyListGenericName = this.enums.TRACE_ELEMENT_TRANS_HISTORY_LIST_GENERIC_NAME;
        this.sfeTimeLapseInfoGridContainer = this.enums.SFE_TIME_LAPSE_INFO_GRID_CONTAINER;
        this.sfeTimeLapseInfoGridGenericName = this.enums.SFE_TIME_LAPSE_INFO_GRID_GENERIC_NAME;
        this.shopToolsGridContainer = "shopToolsGridContainer";
        this.historyList = [];
        this.shopToolsGridData = [];
        this.toolNumEntry = this.getToolNumEntry();
        this.tempPercent = 100.00

        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.findFormLoaded = {};
        var self = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on( 'RECORD_CHANGED', function (event, arg) {
            self.loadData();
        } );

        $scope.$on( 'OPERATION_CHANGED', ( ) => {
            if (this.domain.isShopFloorTransaction) {
                this.$state.go('app.shopfloorexecution.sfetransactions.sfetraceableelementtransactionslist');
            }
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
        this.domain.allAttachmentBarSettings = [
            this.commentsAttachSettings,
            // this.snSpecInstAttachSettings,
            // this.visibleAttachmentSettings,
            // this.commentsHistAttachSettings,
            // this.overrideAttachSettings
        ];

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

        if ($stateParams.ncsn && this.$stateParams.ncsn > 0 && this.$state.previousState.name.includes("app.nonconformance")) {
            self.loadData();
            this.updateRecordAndSave($stateParams.ncsn);
        }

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
        if (this.record.partNumber) {
            this.getItemType(this.record.partNumber);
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
            this.customDataCaptureInstView = specInsData.elements;
            this.customRecordDetail = specInsData.customRecordDetail;
            // Set ModuleFk and ModuleRev
            if (this.customRecordDetail) {
                this.setHasCustomElementData(this.customRecordDetail.moduleFk, this.customRecordDetail.moduleRev, this.customRecordDetail.moduleName);
            } else {
                this.setHasCustomElementData(0, 0, "SNS"); // No custom Element
            }
            this.getSavedElementsInstData(this.record.snsn);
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
            'dataSource': 'vm.results'
        };
        gridConfig.editing = {
            'allowUpdating': false,
            'allowDeleting': false,
            'allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
        };
        gridConfig.onRowClick = ( e ) => {
            this.selectedHistRec = e.data ? e.data : null;
            if (e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.loadHistCommentsData();
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.historyListGridContainer, this.historyListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.historyListGridContainer, this.historyListGenericName, this.gridConfigList, this.vari[0], false );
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
        this.findFormLoaded.tipPartNumberFindForm = true;
        this.timeout(() => {
            this.fldName = fldName;
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRows) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            if (this.fldName == "PN") {
                this.record.partNumber = selectedRows[0].partNumber;
                this.record.itemType = selectedRows[0].itemType;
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
        this.findFormLoaded.tipWorkOrderFindForm = true;
        this.timeout(() => {
            this.fldName = fldName;
            angular.element("#WorkOrderFind").modal("show");
            openWorkOrderFindForm(this, null, null);
        }, 0);
    }

    selectWorkOrderFind(selectedListRow) {
        angular.element("#WorkOrderFind").modal("hide");
        if (selectedListRow) {
            if (this.fldName == "WO") {
                this.record.workOrder = selectedListRow.workOrder;
                this.record.partNumber = selectedListRow.partNumber;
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
        this.findFormLoaded.tipOperationFindForm = true;
        this.timeout(() => {
            this.fldName = fldName;
            angular.element("#OperationFind").modal("show");
            let params = {
                "appliesTo": []
            };
            openOperationFindForm(this, params, false);
        }, 0);
    }

    selectOperationFind(selectedListRows) {
        if (selectedListRows && selectedListRows.length > 0) {
            if (this.fldName == "OC") {
                this.record.operation = selectedListRows[0].operationCode;
                this.record.opControlInspection = selectedListRows[0].opControlInspection;
                this.record.opControlManufacturing = selectedListRows[0].opControlManufacturing;
                this.record.opControlOsp = selectedListRows[0].opControlOsp;
                this.fldName = "";
                this.dataModified();
            } else if ( this.fldName == "NOC") {
                this.record.operation = selectedListRows[0].operationCode;
                this.fldName = "";
                this.dataModified();
            }
        }
    }

    openLocationFindFormModal() {
        this.findFormLoaded.tipLocationFindForm = true;
        this.timeout(() => {
            angular.element("#locationQuery").modal("show");
            openLocationFindForm(this, { "moduleType": "SN" }, false);
        }, 0);
    }

    locationFindFormGridClickOK(selectedRows) {
        angular.element('#locationQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.record.locateCode = selectedRows[0].locateCode;
            this.dataModified();
        }
    }

    openProjectFindFormModal() {
        this.findFormLoaded.tipProjectFindForm = true;
        this.timeout(() => {
            angular.element("#projectQuery").modal("show");
            openProjectFindForm(this, {}, false, false);
        }, 0);
    }

    projectFindFormGridClickOK(selectedRows) {
        angular.element('#projectQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.record.project = selectedRows[0].project;
            this.record.contract = selectedRows[0].contract;
            this.record.priorityRating = selectedRows[0].priorityRating;
            this.dataModified();
        }
    }

    openWorkCenterFindFormModal() {
        this.findFormLoaded.tipWorkCenterFind = true;
        this.timeout(() => {
            openWorkCenterFindForm(this);
        }, 0);
    }

    openWorkShiftForm() {
        this.findFormLoaded.tipWorkShiftFindForm = true;
        this.timeout(() => {
            angular.element("#workShiftFind").modal("show");
            openWorkShiftFindForm(this);
        }, 0);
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
        this.findFormLoaded.tipFactoryFindForm = true;
        this.timeout(() => {
            openFactoryFindForm(this);
        }, 0);
    }

    factoryFindFormGridClickOK(selectedRows) {
        angular.element('#factoryQuery').modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.record.factoryCode = selectedRows[0].factoryCode;
            this.dataModified();
        }
    }

    openDefectCodeFindFormModal() {
        this.findFormLoaded.tipDefectCodeFindForm = true;
        this.timeout(() => {
            openDefectCodeFindForm(this, null, false);
        }, 0);
    }

    defectCodeFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.record.defectnum = selectedRows[0].defectCode;
            this.dataModified();
        }
    }

    openSupplierFindFormModal() {
        this.findFormLoaded.tipSupplierFindForm = true;
        this.timeout(() => {
            angular.element("#supplierQuery").modal("show");
            openSupplierFindForm(this);
        }, 0);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        if (supplierRowData) {
            this.record.compvend = supplierRowData.supplierNumber;
            this.updateSiteCode();
            this.dataModified();
        }
    }

    updateSiteCode () {
        if (this.record.compvend) {
            this.siteCodeList = [];
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.record && this.record.compvend) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.record.compvend
            };
            this.dataService.getSupplierName(params).then(data => {
                this.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
                if (this.siteCodeList && this.record.siteCode && this.siteCodeList.indexOf(this.record.siteCode) < 0) {
                    this.record.siteCode = "";
                }
                this.siteCodeList.sort();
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
                super.cleanup("unloadHandler");
                break;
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

    setSpecInst() {
        if (document.getElementById('opInstDiv')) {
            document.getElementById('opInstDiv').innerHTML = "";
        }

        const div = document.createElement('div');
        div.className = 'col-md-12';
        div.innerHTML = angular.copy(this.snSpecInstText);
        if (document.getElementById('opInstDiv')) {
            document.getElementById('opInstDiv').innerHTML = "";
            //$("#opInstDiv").html("");
            document.getElementById('opInstDiv').appendChild(div);
        }
    }

    buildCustomDataElements() {
        this.setSpecInst();
        let addedData = [];
        if (this.customDataCaptureInstView != null) {
            this.customDataCaptureInstView.forEach(element => {
                if (addedData.includes(element.elementId)) {
                    return;
                }
                addedData.push(element.elementId);
                element.embeddedHtml = true;
                element.id = element.elementId;
                element.isRequired = element.isRequired === "T" ? true : false;
                element.mruCapable = element.mruCapable === "T" ? true : false;
                if (this.domain.sfeViewOnly || this.recordIsViewOnly) {
                    element.isReadOnly = true;
                } else {
                    element.isReadOnly = false;
                }
                element.isVisible = true;
                element.canDelete = false;
                element.startStampClickEventName = 'stampClickEvent';
                element.stopStampClickEventName = 'stopStampEvent';
                element.ngChangeEventName = 'customeElementDataInstUpdated';
                element.dataSourceName = 'customElementInstData';
                if (element.elementType === 'datetime') {
                    element.showStampUnStampButton = true;
                }
                element.bindValue = element.elementId;
                element.bindValue2 = element.elementId + 'ev2';
                element.bindValue3 = element.elementId + 'ev3';

                if (element.elementType === 'datetime') {
                    element.showStampUnStampButton = true;
                }
                //Convert String to JSON object
                if (element.attributes &&
                                element.elementType != 'timeLapseEvent') {
                    let lData = JSON.parse(element.attributes);
                    lData.tempNumMaxValue = angular.copy(lData.numMaxValue);
                    lData.tempNumMinValue = angular.copy(lData.numMinValue);
                    lData.numMaxValue = null;
                    lData.numMinValue = null;
                    for (let key in lData) {
                        element[key] = lData[key];
                    }
                }
                if (element.defaultSelectedOption) {
                    this.customElementInstData[element.bindValue] = element.defaultSelectedOption;
                }
                if (element.maxLimitTc) {
                    element.minLimitTc = element.minLimitTc ? element.minLimitTc : 0;
                //this.customElementData[element.bindValue4] = element.maxLimitTc;
                }
                if (element.elementType === 'attachmentbarWithTextarea') {
                    element.attachmentSettings = this.getAttachmentSettings();
                }
                if (element.elementType === 'spcDataEntry') {
                    element.startSessionEventName = 'startSessionEvent';
                    element.viewPastResultsEventName = 'viewPastResultsEvent';
                    if (element.method == '%') {
                        element.methodDesc = this.vari[0].PERCENTAGE;
                    } else {
                        element.methodDesc = this.vari[0].FIXED_SIZE;
                    }
                    let sampleSize = element.sampleSize > 1 ? element.sampleSize : 1;
                    if (element.method === '%') {
                        element.sampleQty = Math.ciel((this.domain.selectedWorkOrderData.orderQty * 100) / sampleSize);
                    } else {
                        element.sampleQty = sampleSize;
                    }
                    element.showSpcDataEntryGrid = element.showSpcDataEntryGrid || false;
                    element.spcDataEntryListContainer = this.enums.SPC_DATA_ENTRY_LIST_CONTAINER + element.label;
                    element.spcDataEntryGenericName = this.enums.SPC_DATA_ENTRY_GENERIC_NAME + element.label;
                    element.spcDataEntryList = element.spcDataEntryList || [];
                    element.spcDataEntryListConfig = this.getSpcDataEntryGridConfig(element);
                    element.spcDataEntryCanEdit = this.sfeDomain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C';
                }

                if (element.elementType === 'timeLapseEvent') {
                    if (this.isFromSfe && this.sfeDomain.currentOperationInfo) {
                        var dataFetchParams = {
                            "businessUnit":   this.userData.businessUnit,
                            "gOperationPk":   this.sfeDomain.currentOperationInfo.operation.goperationPk,
                            "gUiElementPk":   element.guiElementsPk,
                            "opCodeRevision": this.sfeDomain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                            "workOrder":      this.sfeDomain.selectedWorkOrderData.workOrder,
                            "snsn":           this.elementIdSn,
                            "screenName":     "specificInstructions"
                        };
                        this.traceableElementTransactionsFormViewService.getTimeLapseInfoGridData(dataFetchParams).then(data => {
                            // if (data.message) {
                            //     this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            //     angular.element('#sfeWarningMess').modal('show');
                            // } else {
                            //     var endTime = this.customElementData[element.bindValue];
                            //     element.dateTimeRow = data.dateTimeRow;
                            //     if (data.completionDate) {
                            //         element.dateTimeRow.completionDate = this.frmtDateToDate(data.completionDate);
                            //     }
                            //     this.setTimeLapseAttributeValuesToGridRows(data.gridRows, data.attribute);
                            //     if (endTime) {
                            //         this.setTimeLapseGridDuration(data.gridRows, endTime, this.frmtDateToDate(data.completionDate));
                            //     }
                            //     //element.infoGridData = data.gridRows || [];
                            //     this.timeLapseInfoGridDataCollection[element.elementId] = data.gridRows || [];
                            // }

                            if (data.message) {
                                this.warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.message] : data.message;
                                angular.element('#sfeInstWarningMess').modal('show');
                            } else {
                                if (data.timeLapseOperationDataList && data.timeLapseOperationDataList.length > 0) {
                                    this.domain.timeLapseOperationBatchData = data;
                                    this.domain.isTimeLapseElementInStep = true;
                                    this.domain.timeLapseElementIndex = this.customDataCaptureInstView.indexOf(element);
                                    this.domain.timeLapseBatchSelectGridData = data.timeLapseBatchSelectList;
                                    this.setStatusTimeLapseBatchSelectList(data.timeLapseOperationDataList, data.timeLapseBatchSelectList);
                                    this.updateTimeLapseView();
                                }
                            }
                        });
                    }
                }
                if (element.elementType === 'customDataCalculation') {
                    element.dataFetched = false;
                    element.gridGenerated = false;
                    let customDataCalcGridMaintData = element.customGrid ? element.customGrid : [];
                    this.customDataCalcGridData[element.id] = customDataCalcGridMaintData;
                    var gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData[element.id]);
                    let customJson = {
                        "customGrid": gridData
                    };
                    let gridString = JSON.stringify(customJson);
                    let snCustomDataCalc = {
                        "customDataCalc": gridString,
                        "businessUnit":   this.userData.businessUnit,
                        "opCodePk":       this.domain.currentOperationInfo.operation.goperationPk,
                        "gUiElementsFk":  element.guiElementsPk,
                        "elementId":      element.elementId,
                        "moduleName":     "SN"
                    };
                    this.currentSnCustomData[element.id] = snCustomDataCalc;
                    this.customDataCalcGridData[element.id] = angular.copy(gridData);
                    this.currentCustomGrid[element.id] = angular.copy(this.customDataCalcGridData[element.id]);
                    this.editCustomDataRow[element.id] = false;
                    this.numOfCustomRows[element.id] = this.currentCustomGrid[element.id].length;
                    this.customDataCalculationElements.push(element);
                    this.elementIdtoCustomElement[element.id] = this.customDataCalculationElements.length - 1;
                }
                if (element.elementType === 'recordAsset') {
                    let getAssetSpecParam = {
                        "GUiCustomRecordsPk": this.customRecordDetail.guiCustomRecordsPk,
                        "GUiElementsId":      element.elementId,
                        "screenName":         "specificInstructions",
                        "businessUnit":       this.userData.businessUnit
                    };
                    this.dataService.getGUiAssetSpecData(getAssetSpecParam).then(data => {
                        if (data.data.message) {
                            let message = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                            this.domain.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.groupNoToAssetVal = [];
                            this.groupToRequiredAssetValMap = {};
                            if (data.data.assetSpecData && data.data.assetSpecData.length > 0) {
                                this.domain.recordAssetGroupsGridData = data.data.assetSpecData;
                            } else {
                                this.domain.recordAssetGroupsGridData = element.recordAssetGroupsGrid ? element.recordAssetGroupsGrid : [];
                            }
                            let subElements = [];
                            if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
                                let groupNames = [];
                                let groupsToShow = [];
                                this.domain.recordAssetGroupsGridData.forEach(record => {
                                    if (!groupNames.includes(record.groupName)) {
                                        this.groupToRequiredAssetValMap[record.groupNo] = [];
                                        this.groupToRequiredAssetValMap[record.groupNo].push(record.assetValue);
                                        groupNames.push(record.groupName);
                                        groupsToShow.push(record);
                                    } else {
                                        if (this.isNullOrUndefined(this.groupToRequiredAssetValMap[record.groupNo])) {
                                            this.groupToRequiredAssetValMap[record.groupNo] = [];
                                        }
                                        this.groupToRequiredAssetValMap[record.groupNo].push(record.assetValue);
                                    }
                                });
                                for (let j = 0; j < groupsToShow.length; j++) {
                                    let elem = angular.copy(element);
                                    elem.required = groupsToShow[j].isRequired == 'T' ? true : false;
                                    element.isRequired = element.isRequired || elem.required;
                                    elem.drawRedBorder = elem.required;
                                    let label;
                                    if (element.assetInputType == 'assetNumber') {
                                        label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED;
                                    } else if (element.assetInputType == 'assetFamily') {
                                        label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED;
                                    }
                                    elem.label = label.replace('%1%', groupsToShow[j].groupName ?  groupsToShow[j].groupName : '');
                                    elem.id = element.id + "-" + j;
                                    elem.ngBlurEventName = 'assetNumberLostFocus';
                                    elem.ngfocusEventName = 'assetNumberGotFocus';
                                    elem.maxlength = 32;
                                    elem.hasValidInput = true;
                                    elem.labelOrig = elem.label;
                                    elem.groupNo = groupsToShow[j].groupNo;
                                    elem.bindValue = this.formKeyForRecordAssetDataSegment(element.elementId, groupsToShow[j].groupNo);
                                    subElements.push(elem);
                                }
                            } else {
                                let elem = angular.copy(element);
                                elem.required = element.required == 'T';
                                elem.label = '""';
                                subElements.push(element);
                            }
                            this.assignUILayoutDataSources(subElements);
                            element.subElements = subElements;
                        }
                    });
                    // element.ngBlurEventName = 'assetNumberLostFocus';
                    // element.ngfocusEventName = 'assetNumberGotFocus';
                    // element.maxlength = 32;
                    // element.hasValidInput = true;
                    // element.labelOrig = element.label;
                    // let label = "";
                    // let spec = '';
                    // if (element.assetInputType === "assetNumber" ) {
                    //     element.assetNumber = element.assetNumber || element.elementSpecInputValue || '';
                    //     label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED.replace('%1%', element.assetNumber || '');
                    //     spec = '-an-' + element.assetNumber;
                    // } else if (element.assetInputType === 'assetFamily') {
                    //     element.assetFamily = element.assetFamily || element.elementSpecInputValue || '';
                    //     label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED.replace('%1%', element.assetFamily || '');
                    //     spec = '-af-' + element.assetFamily;
                    // } else {
                    //     label = '""';
                    // }
                    // element.label = label;
                    // if (!isNaN(element.id)) {
                    //     element.id = element.id + spec;
                    // }
                }
            });
            //this.assignUILayoutDataSources(this.customDataCaptureInstView);
            let self = this;
            var fillElements = document.getElementsByClassName("customElement");
            for (var n = 0; n < fillElements.length; n++) {
                if (fillElements[n].id != 0) {
                    let html = angular.element(`<span ng-repeat="element in vm.customDataCaptureInstView | filter:{elementId:${fillElements[n].id}}"><tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span>`);
                    //let element = document.getElementById(fillElements[n].id);
                    if (isNaN(fillElements[n].id)) {
                        html = angular.element(`<span ng-repeat="element in vm.customDataCaptureInstView | filter:{id:'${fillElements[n].id}'}:true">
                        <button class="btn btn-primary" ng-if="element.toleranceValidation == 'P'" ng-click="vm.getDataSegmentSupOverrideList(element, true)">{{vm.vari[0].VIEW_OVERRIDE}}</button><br>
                        <tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span>`);
                    }
                    let element = fillElements[n];
                    element = angular.element(element);
                    element.append(html);
                    html = self.$compile(html)(self.$scope);
                }
            }
            this.domain.customElementsUpdated = false;
            this.assignUILayoutDataSources(this.customDataCaptureInstView);
        }
    }

    extraElementArguments() {
        let string = `
        <div class="margin-btn-rows" style="margin:5px;" ng-if="element.elementType === 'timeLapseEvent'">
            <div class="row">
                <div class="col-sm-9">
                    <h3><strong>{{vm.vari[0].TIME_LAPSE_EVENT}}</strong></h3>
                </div>
                <div class="col-sm-3">
                    <div class="row">
                        <label>{{vm.vari[0].BATCH_NUMBER}}</label>
                    </div>
                    <div class="row">
                        <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.opCollectionBatchNumber" />
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <label ng-focus="vm.helpModalListener(vm.vari[0].OPERATION_CODE, 'Operation_Code', 'Operation_Code_1')" ng-mouseleave="vm.cleanHelpTimer(vm.timer)">{{vm.vari[0].OPERATION_CODE}}</label>
                </div>
                <div class="col-sm-2" style="padding: 0px">
                    <div class="col-sm-6">
                        <label ng-focus="vm.helpModalListener(vm.vari[0].STEP_ORDER, 'Step_Order_Sub_Step_Order', 'Step_Order_Sub_Step_Order_1')" ng-mouseleave="vm.cleanHelpTimer(vm.timer)">{{vm.vari[0].STEP_ORDER}}</label>
                    </div>
                    <div class="col-sm-6">
                        <label>{{vm.vari[0].SUB_DASH_STEP_ORDER}}</label>
                    </div>
                </div>
                <div class="col-sm-3">
                    <label>{{vm.vari[0].SEGMENT_NAME}}</label>
                </div>
                <div class="col-sm-4">
                    <label>{{vm.vari[0].COMPLETION_DATE_TIME}}</label>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.operationCode" />
                </div>
                <div class="col-sm-2" style="padding: 0px">
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.stepOrder" />
                    </div>
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.subStepOrder" />
                    </div>
                </div>
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.segmentName" />
                </div>
                <div class="col-sm-4">
                    <input class="col-sm-12" type="datetime-local" placeholder="dd/mm/yy hh:mm:ss AM/PM" ng-readonly="true" ng-model="element.dateTimeRow.completionDate" />
                </div>
            </div>
            <hr class="sqm-hr">
            <div class="row">
                <div class="col-sm-8">
                    <div class="row">
                        <div class="col-sm-12">
                            <label ng-mouseenter="vm.openHelpInfo('End_Time', vm)" ng-mouseleave="vm.cleanHelpTimer(vm.timer)">{{vm.vari[0].END_TIME}}</label>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-sm-6">
                            <input class="col-sm-12" type="datetime-local" placeholder="dd/mm/yy hh:mm:ss AM/PM" ng-readonly="!element.dateTimeRow.completionDate" ng-model="vm.customElementInstData[element.id]" />
                        </div>
                        <div class="col-sm-1">
                            <button class="btn btn-default btn-sm" ng-if="!vm.customElementInstData[element.id]" ng-disabled="vm.isTimeLapseEndTimeStampDisabled() || !element.dateTimeRow.completionDate" ng-click="element.startStampClickEvent(element)">
                                {{vm.vari[0].STAMP}}
                            </button>
                            <button class="btn btn-default btn-sm" ng-if="vm.customElementInstData[element.id]" ng-disabled="vm.isTimeLapseEndTimeStampDisabled()" ng-click="element.startStampClickEvent(element)">
                                {{vm.vari[0].UN_STAMP}}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row" style="padding-top: 5px;">
                <div class='col-xs-12 col-sm-12 margin-btn-rows'>
                    <!--+ element.id-->
                    <tipgrid 
                        gridcontainer="vm.sfeTimeLapseInfoGridContainer + element.id"
                        gridconfig="vm.timeLapseInfoGridConfig"
                        results="vm.timeLapseInfoGridDataCollection[element.id]" 
                        gridcanedit="false"
                        stategenericname="vm.sfeTimeLapseInfoGridGenericName" 
                        lang="vm.vari[0]" 
                        pagescope="vm">
                    </tipgrid>
                </div>
            </div>
        </div>`;
        return string;
    }

    getTimeLapseInfoGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.traceableElementTransactionsFormViewService.getTimeLapseInfoGridColumns(this.vari[0]);
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig.filterRow = {
            "visible": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.height = 150;
        return gridConfig;
    }

    setStatusTimeLapseBatchSelectList(timeLapseOperationDataList, timeLapseBatchSelectList) {
        timeLapseBatchSelectList.forEach(row => {
            row.startDateTime = this.frmtDateToDate(row.startDateTime);
            let index = timeLapseOperationDataList.findIndex(x => x.opCollectionBatchNumber === row.batchNumber);
            if (row.status === "C" && index > -1) {
                row.status = "Complete";
            } else {
                row.status = "Open";
            }
        });
    }

    updateTimeLapseView() {
        this.timeLapseInfoGridDataCollection =  {};
        this.timeLapseInfoGridConfig = this.getTimeLapseInfoGridConfig();
        if (this.sfeDomain.copyOfSelectedTimeLapseBatchRec) {
            this.sfeDomain.currentSelectedTimeLapseBatchRecord = angular.copy(this.sfeDomain.copyOfSelectedTimeLapseBatchRec);
            this.sfeDomain.copyOfSelectedTimeLapseBatchRec = null;
        }
        let tempTimeLapseBatchData = null;
        if (this.sfeDomain.currentSelectedBatch && this.sfeDomain.currentSelectedBatch.batchNumber) {
            tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData.timeLapseOperationDataList.find(x => x.batchNumber === this.sfeDomain.currentSelectedBatch.batchNumber);
        }
        if (!tempTimeLapseBatchData) {
            tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData.timeLapseOperationDataList[0];
        }
        this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow = tempTimeLapseBatchData.dateTimeRow;
        if (tempTimeLapseBatchData.completionDate) {
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = this.frmtDateToDate(tempTimeLapseBatchData.completionDate);
        }
        if (this.sfeDomain.currentSelectedTimeLapseBatchRecord) {
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber = this.sfeDomain.currentSelectedTimeLapseBatchRecord.batchNumber;
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = this.frmtDateToDate(this.sfeDomain.currentSelectedTimeLapseBatchRecord.startDateTime);
            this.sfeDomain.currentSelectedBatch.quantity = this.sfeDomain.currentSelectedTimeLapseBatchRecord.quantity;
            this.sfeDomain.currentSelectedTimeLapseBatchRecord = null;
        }
        this.setTimeLapseAttributeValuesToGridRows(tempTimeLapseBatchData.gridRows, this.domain.timeLapseOperationBatchData.attribute);
        this.timeLapseInfoGridDataCollection[this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId] = [];

        //if same operation code and same time lapse segment combination being used in multiple instructions, then there will be multiple
        //opTimeLapseData record which needs to be filtered out
        if (tempTimeLapseBatchData.gridRows) {
            let timeLapseGridRow = tempTimeLapseBatchData.gridRows.find(record => record.stepOrder == this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrder
                && record.subStepOrder == this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub
                && (this.isNullOrEmpty(record.batchNumber) || record.batchNumber == this.domain.currentSelectedBatch.batchNumber));
            if (!this.objectIsEmpty(timeLapseGridRow)) {
                this.timeLapseInfoGridDataCollection[this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId].push(timeLapseGridRow);
            }
        }
        //After rendering time lapse element, need to populate fields with already saved data value
        if (this.sfeDomain.customElementsInstDataFromDb && this.sfeDomain.currentSelectedBatch
            && this.sfeDomain.currentSelectedBatch.batchNumber && this.customElementInstData) {
            let timeLapseDataSavedValue = this.sfeDomain.customElementsInstDataFromDb.find(item => item.elementId == this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId && item.batchNumber == this.sfeDomain.currentSelectedBatch.batchNumber);
            if (timeLapseDataSavedValue) {
                this.populateTimeLapseSegmentFieldsWithSavedValue(timeLapseDataSavedValue, this.customDataCaptureInstView[this.domain.timeLapseElementIndex], this.customElementInstData);
            }
        }
    }

    populateTimeLapseSegmentFieldsWithSavedValue(timeLapseDataSavedValue, timeLapseElement, savedDataObject) {
        var endDate = this.frmtDateToDate(timeLapseDataSavedValue.dateValue);
        savedDataObject[timeLapseDataSavedValue.elementId] = endDate;
        if (timeLapseElement.dateTimeRow && timeLapseElement.dateTimeRow.completionDate) {
            this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[timeLapseDataSavedValue.elementId], endDate, timeLapseElement.dateTimeRow.completionDate);
        }
    }

    getTimeLapseDuration (endTime, completionDate) {
        if (endTime != null && completionDate != null) {
            return Math.round((endTime - completionDate) / (1000 * 60));
        }
        return null;
    }

    setTimeLapseGridDuration(gridData, endTime, completionDate) {
        var duration = this.getTimeLapseDuration(endTime, completionDate);
        if (duration !== null && duration < 1) {
            duration = 1;
        }
        gridData.forEach(row => {
            row.duration = duration;
        });
    }

    setTimeLapseAttributeValuesToGridRows(list, eventAttribute) {
        list = list.sort((a, b) => a.operationTimeLapseDataPk > b.operationTimeLapseDataPk ? -1 : 1);
        var eventGridRows = JSON.parse(eventAttribute);
        if (eventGridRows.length > 1 && list != null) {
            for (var i = 0; i < list.length; i++) {
                var item = list[i];
                if (i < eventGridRows.length - 1) {
                    item.minDuration = eventGridRows[i + 1].minDuration || null;
                    item.maxDuration = eventGridRows[i + 1].maxDuration || null;
                    item.warnMinutes = eventGridRows[i + 1].warnMinutes || null;
                }
            }
        }
    }

    getMinStepSn(groupManagementInfo) {
        let stepSn = this.objectIsEmpty(groupManagementInfo) ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn : groupManagementInfo.stepSn;
        if (stepSn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "stepSn":       !this.objectIsEmpty(groupManagementInfo) ? groupManagementInfo.stepSn : this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn
            };
            return this.traceableElementTransactionsFormViewService.getMinStepSn(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#traceElementTransFormViewWarningModal').modal('show');
                } else {
                    return data.stepSn;
                }
            });
        }
    }

    getSavedElementsInstData(snTransHistSn) {
        let elementIdList = [];
        if (this.customDataCaptureInstView) {
            for (let key in this.customDataCaptureInstView) {
                if (this.customDataCaptureInstView[key] && this.customDataCaptureInstView[key].elementId) {
                    elementIdList.push(this.customDataCaptureInstView[key].elementId);
                }
            }
        }

        if ((this.isFromSfe && this.sfeDomain.currentOperationInfo.woOperationStepRecord && this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn)
        || (!this.isFromSfe && this.record.operationStepSn)) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "stepSn":       this.isFromSfe ? this.sfeDomain.currentOperationInfo.woOperationStepRecord.stepSn : this.record.operationStepSn
            };
            return this.traceableElementTransactionsFormViewService.getMinStepSn(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#sfeWarningMess').modal('show');
                } else {
                    this.elementIdSn = data.stepSn;
                    return this.getSavedElementsInstDataByMinStepSn(data.stepSn, elementIdList, snTransHistSn); // ModuleSn
                }
            });
        } else {
            this.setSpecInst();
        }
    }

    getSavedElementsInstDataByMinStepSn(minStepSn, elementIdList, snTransHistSn) {
        if (minStepSn) {
            let params = {
                "elementId":     elementIdList,
                "moduleSn":      minStepSn,
                "snTransHistSn": snTransHistSn,
                "businessUnit":  this.userData.businessUnit,
                "screenName":    "specificInstructions"
            };
            return this.traceableElementTransactionsFormViewService.getSavedCustomElementDataForSn(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#sfeInstWarningMess').modal('show');
                } else {
                    $log.info('customElementsData', data.customElementsData);
                    if (data.customElementsData) {
                        // this.customDataCaptureInstView = data.customElementsData;
                        if (data.assetCustomData && data.assetCustomData.length > 0) {
                            this.domain.recordAssetSavedData = data.assetCustomData;
                        }
                        this.customElementInstData = {};
                        this.buildCustomDataElements();
                        this.updateInstView(data.customElementsData);
                        //this.updateInstView(this.instructionData.instructionData[this.currentIndex].customElementsData);
                    } else {
                        this.setSpecInst();
                    }
                }
            });
        }
    }

    getItemType (partNumber) {
        if (partNumber) {
            let params = {
                "partNumber":   partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params).then(data => {
                if (data.data.itemMaster) {
                    this.record.itemType = data.data.itemMaster.itemType;
                }
            });
        }
    }

    updateInstView(dataFromDb) {
        // this.customElementInstData = {};
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let j = 0; j < this.customDataCaptureInstView.length; j++) {
                    if (dataFromDb[i].elementId == this.customDataCaptureInstView[j].elementId) { //Do this only for operation level elements
                        switch (this.customDataCaptureInstView[j].elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            }
                            case 'textarea':
                            case 'attachmentbarWithTextarea': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementInstData[dataFromDb[i].elementId] = data.text;
                                        this.customDataCaptureInstView[j].memoTextOriginal = angular.copy(this.customElementInstData[dataFromDb[i].elementId]);
                                    });
                                } else {
                                    this.customElementInstData[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    this.customDataCaptureInstView[j].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            }
                            case 'spcDataEntry': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementInstData[dataFromDb[i].elementId] = data.text;
                                        this.customDataCaptureInstView[j].memoTextOriginal = angular.copy(this.customElementInstData[dataFromDb[i].elementId]);
                                        let fields = JSON.parse(data.text);
                                        this.customDataCaptureInstView[j].showSpcDataEntryGrid = fields.showSpcDataEntryGrid || false;
                                        this.customDataCaptureInstView[j].spcDataEntryList = fields.spcDataEntryList || [];
                                    });
                                }
                                break;
                            }
                            case 'number': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            }
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp': {
                                this.customElementInstData[dataFromDb[i].elementId] = this.frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            }
                            case 'timeControlled': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementInstData[dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate(dataFromDb[i].startTime, true);
                                this.customElementInstData[dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate(dataFromDb[i].endTime, true);
                                this.customElementInstData[dataFromDb[i].elementId + 'oven'] = dataFromDb[i].textValue;
                                if (dataFromDb[i].startTime) {
                                    this.loadAssociatedMaterialAllocationRecords(dataFromDb[i].elementId);
                                }
                                break;
                            }
                            case 'timeLapseEvent': {
                                var endDate = this.frmtDateToDate(dataFromDb[i].dateValue);
                                this.customElementInstData[dataFromDb[i].elementId] = endDate;
                                if (this.customDataCaptureInstView[i].dateTimeRow && this.customDataCaptureInstView[i].dateTimeRow.completionDate) {
                                    this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[dataFromDb[i].elementId], endDate, this.customDataCaptureInstView[i].dateTimeRow.completionDate);
                                }
                                break;
                            }
                            case 'customDataCalculation': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                this.customDataCalculationElements[this.elementIdtoCustomElement[dataFromDb[i].elementId]].gridGenerated = true;
                                break;
                            }
                            case 'recordAsset': {
                                if (this.domain.recordAssetSavedData && this.domain.recordAssetSavedData.length > 0) {
                                    let recordAssetSavedData = this.domain.recordAssetSavedData.filter(record => record.snCustomDataPk == dataFromDb[i].snCustomDataPk);
                                    if (recordAssetSavedData) {
                                        recordAssetSavedData.forEach(row => {
                                            let key = this.formKeyForRecordAssetDataSegment(dataFromDb[i].elementId, row.groupNo);
                                            this.customElementInstData[key] = row.assetValue;
                                        });
                                    }
                                }
                                break;
                            }
                            default: {
                                break;
                            }
                        }
                    }
                }
            }
        }
        this.assignUILayoutDataSources(this.customDataCaptureInstView);

        super.setScreenViewOnly([ this.customDataCaptureInstView ]);

        // this.customDataCalcIndex = 0;
        // this.customDataCalc();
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

    generateNcStart(record) {
        let propertyMap = {
            "modLinkSn":     "snsn",
            "workOrder":     "workOrder",
            "ncPn":          "partNumber",
            "ncPnRev":       "inspectPartRevision",
            "operationCode": "operation",
            "stepOrder":     "stepOrder",
            "stepOrderSub":  "stepOrderSub",
            "ncLotQty":      "1",
            "ncQtyNc":       "1",
            "ncQtyInsp":     "0"
        };

        let evaluations = [];
        if (evaluations.length == 0) {
            evaluations.push({
                "letter":     'A',
                "defectCode": "",
                "ncDesc":     ""
            });
        }
        if (evaluations.length == 1) {
            evaluations[0].letter = 'A';
            evaluations[0].defectCode = record.defectnum ? record.defectnum : "";
            evaluations[0].defectQty = record.defectQty ? record.defectQty : null;
        }

        let params = {
            "parentRecord":                record, //Object from where you want to copy data to NC identification
            "parentLines":                 evaluations, //Object(s) from where you want to copy data to NC Discrepancy
            "propertyMap":                 propertyMap, //Map which map properties of two module
            "currentModule":               'SN', //Module in which you are currently in
            //letterFieldName: 'ncLetter',    //Filled name of letter eg: ncLetter, chLetter
            "allowLetterSelect":           false, //If you want to create CA using multiple letter then true, else false
            "defaultLine":                 evaluations[0], //allowLetterSelect is false than set the current line as default lines
            "serialList":                  record.serialnum ? [ { "sn": record.serialnum } ] : null,
            "ncDataField":                 'ncsn', //ncsn or ncnumber in defaultLine/serialList
            "isSerialized":                record.serialnum ? true : false,
            "lotControlled":               false,
            "selectLinesNotSerialNumbers": true,
            "screenName":                  "TRACEABLE_ELEMENT_TRANSACTIONS",
            "isFromSfe":                   this.isFromSfe
        };
        this.findFormLoaded.tipLinkedNcCreationPrompt = true;
        this.timeout(() => {
            openLinkedNcCreationPrompt(this, params);
        }, 0);
    }

    updateRecordAndSave(ncsn) {
        this.record.ncsn = ncsn;
        this.saveDataToDb(false, false);
    }

    getToolNumEntry() {
        return {
            "toolNumEntry": {
                "toolNumDesc":        "",
                "toolNum":            "",
                "toolBeingValidated": false
            }
        };
    }

    shopData() {
        if (this.record && (this.record.workOrder || this.record.partNumber)) {
            let params = {
                "operationCode": this.record.operation ? this.record.operation : null,
                "stepOrder":     this.record.stepOrder ? this.record.stepOrder : null,
                "stepOrderSub":  this.record.stepOrderSub ? this.record.stepOrderSub : null,
                "partNumber":    this.record.partNumber ? this.record.partNumber : null,
                "workOrder":     this.record.workOrder,
                "businessUnit":  this.userData.businessUnit
            };
            this.dataService.getShopRecordToolsData(params)
                .then(data => {
                    $log.info('get shopTools Data: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element("#traceElementTransFormViewWarningModal").modal("show");
                    } else {
                        angular.element("#assetUsageModal").modal("show");
                        if (data.data.sfeToolUsage) {
                            this.shopToolsGridData = data.data.sfeToolUsage;
                            // this.domain.setSnSetup(data.data.snSetup);
                        } else {
                            this.shopToolsGridData = [];
                        }
                        this.shopToolsGridConfig = this.getShopToolsGridConfig();
                    }
                });
        } else {
            angular.element("#assetUsageModal").modal("show");
            this.shopToolsGridData = [];
            this.shopToolsGridConfig = this.getShopToolsGridConfig();
        }
    }

    getShopToolsGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getShopDataCollectionGridColumns(this.vari[0]);
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;
        return gridConfig;
    }

    getShopDataCollectionGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.TOOL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang.DESCRIPTION
            },
        ];
        return columns;
    }

    addTool() { //Validate entered Tool Number and save.
        if (this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated) {
            this.toolNumEntry.toolNum = lodash.toUpper(this.toolNumEntry.toolNum);
            this.validateAndSaveToolNumberEntry();
        }
    }

    validateAndSaveToolNumberEntry() {
        //Check for duplicate entry for this operation.
        this.toolNumEntry.toolBeingValidated = true;
        this.validateToolNumber(this.toolNumEntry.toolNum, this.shopToolsGridData, this.domain.snSetupObj.gageValidate).then(validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            $('#txtToolNumber').focus();
            this.focusId = "txtToolNumber";
            if (!validation.validated) {
                this.toolNumEntry.toolBeingValidated = false;
                this.warningMessage = validation.message;
                if (validation.askToContinue) {
                    this.modalYesEvent = this.saveToolNumEntered;
                    angular.element('#warningMessYesNo').modal('show');
                } else {
                    angular.element('#traceElementTransFormViewWarningModal').modal('show');
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                this.saveToolNumEntered(this.toolNumEntry, this.shopToolsGridData);
            }
        });
    }

    validateToolNumber(toolNum, toolUsage, gageValidate) {
        var deferred = this.$q.defer();
        let validation = {};
        const dupExits = toolUsage.some(row => {
            return (row.toolNum === toolNum);
        });

        if (dupExits) {
            validation.validated = false;
            validation.message = "The Tool " + toolNum + ", has already been entered.";
            validation.askToContinue = false;
            validation.toolNumDesc = "";
            deferred.resolve(validation);
        } else {
            this.doToolValidation(toolNum, gageValidate).then(result => {
                deferred.resolve(result);
            });
        }
        return deferred.promise;
    }

    saveToolNumEntered(toolNumEntry, shopToolsGridData) {
        //add tool to grid.
        let newTool = {
            "moduleSn":        0,
            "module":          "SN",
            "toolNum":         toolNumEntry.toolNum,
            "loginid":         this.userData.loginId,
            "dateUsed":        0,
            "businessUnit":    this.userData.businessUnit,
            "partNumber":      this.record.partNumber ? this.record.partNumber : null,
            "workOrder":       this.record.workOrder ? this.record.workOrder : null,
            "operation":       this.record.operation ? this.record.operation : null,
            "stepOrder":       this.record.stepOrder ? this.record.stepOrder : null,
            "stepOrderSub":    this.record.stepOrderSub ? this.record.stepOrderSub : null,
            "gtMasterUsagePk": 0
        };
        $log.info('New Tool entered. ', newTool);
        //Save to database
        return this.saveTool(newTool).then(result => {
            if (result.sfeToolUsageDTO) {
                shopToolsGridData.push(result.sfeToolUsageDTO);
            }
        }).then(() => {
            //angular.element('#shopToolsGridContainer').dxDataGrid('instance').refresh();
            this.toolNumEntry.toolBeingValidated = false;
            $('#txtToolNumber').focus();
            this.toolNumEntry.toolNum = ""; //clear tool entered so the user can scan another tool.
            this.toolNumEntry.toolNumDesc = "";
        });
    }

    doToolValidation(toolNum, gageValidate) {
        //call server to validate tool and skill.
        return this.dataService.validateToolNumber(toolNum, gageValidate).then(result => {
            return { "validated": result.data.validated, "message": result.data.message, "askToContinue": result.data.askToContinue, "toolNumDesc": result.data.toolNumDesc };
        });
    }

    saveTool(sfeToolUsageRec) {
        return this.dataService.sfeSaveTool(sfeToolUsageRec).then(result => result.data);
    }

    deleteTool() {
        self = this;
        let dataGrid = getGridInstance(self.shopToolsGridContainer);
        let rows = dataGrid.getSelectedRowKeys();
        let toolRow = rows[0];
        if (toolRow) {
            this.deleteToolData(toolRow.toolNum, this.shopToolsGridData);
        }
    }

    deleteToolData(toolNum, shopToolsGridData) {
        let index = -1;
        for (let i = 0; (i < shopToolsGridData.length) && (index == -1); i++) {
            if (shopToolsGridData[i].toolNum === toolNum) {
                index = i;
            }
        }

        if (index > -1) {
            let params = {
                "toolNum":      shopToolsGridData[index].toolNum,
                "operation":    this.record.operation ? this.record.operation : null,
                "stepOrder":    this.record.stepOrder ? this.record.stepOrder : null,
                "stepOrderSub": this.record.stepOrderSub ? this.record.stepOrderSub : null,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.sfeDeleteTool(params).then(result => result.data); //Delete from database.
            shopToolsGridData.splice(index, 1); //Delete tool from tool storage array.
        }
    }

    modalContinue() {
        angular.element('#warningMessYesNo').modal('hide');
        this.modalYesEvent(this.toolNumEntry, this.shopToolsGridData);
        this.modalYesEvent = null;
        this.doFocus();
    }

    warningMessOkClick() {
        if (this.isToolsValidationFail) {
            angular.element("#assetUsageModal").modal("show");
        }
        this.warningMessOkEvent();
        this.warningMessOkEvent = this.defaultWarningOkEvent;
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.userData.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    formKeyForRecordAssetDataSegment(elementId, groupNo) {
        let key = {
            "elementId": elementId,
            "groupNo":   groupNo
        };
        return JSON.stringify(key);
    }

    setHasCustomElementData(moduleFk, moduleRev, moduleName) {
        this.domain.hasCustomElement = {
            "moduleFk":   moduleFk,
            "moduleRev":  moduleRev,
            "moduleName": moduleName
        };
    }
}

export default traceableElementTransactionsFormViewController;
