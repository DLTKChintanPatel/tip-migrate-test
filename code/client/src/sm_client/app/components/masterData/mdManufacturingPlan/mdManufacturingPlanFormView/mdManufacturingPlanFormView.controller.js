// LINT_TAG 9865B2292916B22597A65B27D6F664C70339AEA846901F162C5E6F74E5431949
'use strict';

import MdManufacturingPlanController from '../mdManufacturingPlan.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    gridDoubleClick,
    initGridStateStoring,
    getToolBarConfig
} from '../../../grid/grid.controller';
import {
    openPartNumberFindForm
} from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import $log from 'hlog';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';
import lodash from 'lodash';

class MdManufacturingPlanFormViewController extends MdManufacturingPlanController {
    constructor(dataService, mdManufacturingPlanDomain, mdManufacturingPlanFormViewService, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('mdManufacturingPlanFormView', dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$compile = $compile;
        this.dataService = dataService;
        this.domain = mdManufacturingPlanDomain;
        this.mdManufacturingPlanFormViewService = mdManufacturingPlanFormViewService;
        $scope.name = 'mdManufacturingPlanFromView';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.domain.currentSelectedRecord.dateModified = this.frmtDateDetailedToDate(this.domain.currentSelectedRecord.dateModified, true);
        this.$timeout = $timeout;

        let self = this;

        this.manufacturingPlanListGridData = [];
        this.gridListContainer = 'gridListContainer';

        this.summaryChangeGridContainer = this.enums.MD_SUMMARY_CHANGE_GRID_CONTAINER;
        this.summaryChangeGridGenericName = this.enums.MD_SUMMARY_CHANGE_GRID_GENERIC_NAME;

        this.gridListConfig = this.getListGridConfigs(this);

        this.mdManufacturingPlanAuditTrailListGridContainer = this.enums.MD_MANUFACTURING_PLAN_AUDIT_TRAIL_CONTAINER;
        this.mdManufacturingPlanAuditTrailListGenericName = this.enums.MD_MANUFACTURING_PLAN_AUDIT_TRAIL_GENERIC_NAME;
        this.mdManufacturingPlanAuditTrailListGridData = [];
        this.queryButton = false;
        this.hasSavedAttachmentBars = false;

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        this.loading = false;
        this.initCommentsAndAttachmentBar();
        this.loadSummeryChanges();
        this.getSfHeaderEnableState();

        this.scope.$on('SAVE_MANUFACTURING_PLAN_RECORD_CHANGES', (event, arg) => {
            this.domain.currentSelectedRecord.dateModified = this.frmtDateDetailedToDate(this.domain.currentSelectedRecord.dateModified, true);
            this.saveData();
        });

        this.scope.$on('CANCEL_MANUFACTURING_PLAN_RECORD_CHANGES', (event, arg) => {
            this.domain.currentSelectedRecord.dateModified = this.frmtDateDetailedToDate(this.domain.currentSelectedRecord.dateModified, true);
            this.initCommentsAndAttachmentBar();
            this.loadSummeryChanges();
            this.getSfHeaderEnableState();
        });

        this.scope.$on('MANUFACTURING_PLAN_RECORD_CHANGED', (event, arg) => {
            this.domain.currentSelectedRecord.dateModified = this.frmtDateDetailedToDate(this.domain.currentSelectedRecord.dateModified, true);
            this.initCommentsAndAttachmentBar();
            this.loadSummeryChanges();
            this.getSfHeaderEnableState();
        });

        this.scope.$on('GET_MANUFACTURING_PLAN_AUDITS', (event, arg) => {
            self.openAuditTrailModal();
        });

        this.mdManufacturingPlanAuditTrailListGridConfig = this.listAuditTrailGetGridConfig(this);
    }

    loadSummeryChanges() {
        if ( !this.objectIsEmpty(this.domain.currentSelectedRecord) && !!this.domain.currentSelectedRecord.businessUnit) {
            let params = {
                "planNumber":   this.domain.currentSelectedRecord.planNumber,
                "planRevision": this.domain.currentSelectedRecord.planRevision,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.mdManufacturingPlanFormViewService.getSummaryChangesForPlan(params).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.summeryChanges) {
                        let tempSummaryChanges = data.summeryChanges.map(item => {
                            if (item.changed === 'F') {
                                item.businessUnit = null;
                            }
                            return item;
                        });
                        this.domain.summeryChanges = tempSummaryChanges;
                    }
                    if (data.dateModified) {
                        this.domain.currentSelectedRecord.dateModified =  this.frmtDateDetailedToDate(data.dateModified, true);
                    }
                    this.domain.currentSelectedRecord.whoModified = data.revisedBy;
                    this.domain.currentSelectedRecord.auditRevision = data.auditRevision;
                }
            });
        }
    }

    initCommentsAndAttachmentBar() {
        this.loadManufacturingPlanComments('#changeComments');
        this.initializeChangeCommentsAttachmentBar();
        this.loadManufacturingPlanComments('#planComments');
        this.initializePlanCommentsAttachmentBar();
        this.loadManufacturingPlanComments('#sfHeaderText');
        this.initializeSfHeaderAttachmentBar();
        this.domain.allAttachmentBarSettings = [
            this.changeCommentsAttachmentSettings,
            this.planCommentsAttachmentSettings,
            this.sfHeaderAttachmentSettings
        ];
    }

    initializeChangeCommentsAttachmentBar() {
        this.changeCommentsAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED',
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRecord.changeCommentsAttachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.changeCommentsAttachmentSettings);
    }

    initializePlanCommentsAttachmentBar() {
        this.planCommentsAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED',
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRecord.planCommentsAttachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.planCommentsAttachmentSettings);
    }

    initializeSfHeaderAttachmentBar() {
        this.sfHeaderAttachmentSettings = {
            "isViewOnly":                      this.domain.isScreenReadOnly || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED' || !this.sfHeaderEnableState,
            "moduleType":                      "G",
            "canInsertAttachment":             true,
            "maxAttachmentSize":               0,
            "allowProprietary":                false,
            "canShowProprietary":              false,
            "businessUnit":                    "",
            "attachmentGrp":                   this.domain.currentSelectedRecord.shopFloorHeaderAttachGrp,
            "viewingDoc":                      false,
            "maxNumberOfAttachments":          1,
            "allowedFileTypes":                [ "png", "gif", "jpg", "jpeg", "bmp", "wmf" ],
            "insertFileOnly":                  true,
            "enableDisableRemoveAttachOption": true,
            "invalidFileMessage":              this.getVariMessage("ONLY_IMAGE_FILES_WITH_A_FILE_EXTENSION_OF_PNG_GIF_JPG_JPEG_BMP_WMF_ARE_ALLOWED_TO_BE_ATTACHED"),
            "validateAttachmentDimension":     true,
            "maxWidthSizeOfAttachment":        50,
            "maxHeightSizeOfAttachment":       300,
            "invalidWidthAndHeightMessage":    this.getMessageForInvalidWidthAndHeight(50, 300)
        };
        this.setupAttachBars(this.sfHeaderAttachmentSettings);
    }

    saveChangeCommentsAttachment(attachmentGrp) {
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord.changeCommentsAttachmentGrp = attachmentGrp;
    }

    savePlanCommentsAttachment(attachmentGrp) {
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord.planCommentsAttachmentGrp = attachmentGrp;
    }

    saveSfHeaderAttachment(attachmentGrp) {
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord.shopFloorHeaderAttachGrp = attachmentGrp;
    }

    updatememoText(commentsId) {
        if (commentsId == '#changeComments' && !this.loading && this.demoModel1 != this.domain.currentSelectedRecord.changeCommentsMemoText) {
            this.domain.changeCommentsTextEdited = true;
            this.domain.currentSelectedRecord.changeCommentsMemoText = this.demoModel1;
            this.domain.recordEdited = true;
        } else if (commentsId == '#planComments' && !this.loading && this.demoModel2 != this.domain.currentSelectedRecord.planCommentsMemoText) {
            this.domain.planCommentsTextEdited = true;
            this.domain.currentSelectedRecord.planCommentsMemoText = this.demoModel2;
            this.domain.recordEdited = true;
        } else if (commentsId == '#sfHeaderText' && !this.loading && this.demoModel3 != this.domain.currentSelectedRecord.sfHeaderMemoText) {
            this.domain.sfHeaderTextEdited = true;
            this.domain.currentSelectedRecord.sfHeaderMemoText = this.demoModel3;
            this.domain.recordEdited = true;
        }
        setTimeout(() => {
            this.scope.$apply();
        });
    }

    loadManufacturingPlanComments(commentsId) {
        $(commentsId).attr('contenteditable', !(this.domain.isScreenReadOnly || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED'));
        if (this.isTextAreaFieldNotEdited(commentsId)) {
            let ManufacturingPlanCommentsRequestDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         this.getMtsnBasedOnTextArea(commentsId),
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            if (ManufacturingPlanCommentsRequestDto.mtsn != null && ManufacturingPlanCommentsRequestDto.mtsn != 0) {
                this.mdManufacturingPlanFormViewService.getMemoText(ManufacturingPlanCommentsRequestDto).then(data => {
                    if (data.message) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loading = true;
                        if (commentsId == '#changeComments') {
                            this.domain.changeCommentsTextEdited = false;
                            this.domain.currentSelectedRecord.changeCommentsMemoText = data.memoHtml;
                            this.demoModel1 = data.memoHtml;
                        } else if (commentsId == "#sfHeaderText") {
                            this.domain.sfHeaderTextEdited = false;
                            this.domain.currentSelectedRecord.sfHeaderMemoText = data.memoHtml;
                            this.demoModel3 = data.memoHtml;
                        } else {
                            this.domain.planCommentsTextEdited = false;
                            this.domain.currentSelectedRecord.planCommentsMemoText = data.memoHtml;
                            this.demoModel2 = data.memoHtml;
                        }
                        $(commentsId).html(data.memoHtml);
                        setTimeout(() => {
                            this.loading = false;
                        }, 300);
                    }
                });
            } else {
                if (commentsId == '#changeComments') {
                    this.domain.changeCommentsTextEdited = false;
                    this.domain.currentSelectedRecord.changeCommentsMemoText = '';
                    this.demoModel1 = "";
                } else if (commentsId == "#sfHeaderText") {
                    this.domain.sfHeaderTextEdited = false;
                    this.domain.currentSelectedRecord.sfHeaderMemoText = '';
                    this.demoModel3 = "";
                } else {
                    this.domain.planCommentsTextEdited = false;
                    this.domain.currentSelectedRecord.planCommentsMemoText = '';
                    this.demoModel2 = "";
                }
                $(commentsId).html('');
            }
        }
    }

    loadData() {
        if (this.domain.manufacturingPlanList) {
            this.manufacturingPlanListGridData = this.domain.manufacturingPlanList;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedManufacturingPlan, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        //When user reload the page then vari is null that's why we are passing empty object to prevent exception
        gridConfig.columns = this.getListGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.height = 200;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.height = 250;
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'changeEvent') {
                    col.cellTemplate = (container, options) => {
                        self.checkBoxVal = (options.data.changed == 'T') ? true : false;
                        if (options.data.changeEvent == "R") {
                            self.changeEventLevel = self.vari[0].ROUTING;
                        } else if (options.data.changeEvent == "S") {
                            self.changeEventLevel = self.vari[0].SPECIFIC_INSTRUCTIONS;
                        } else {
                            self.changeEventLevel = self.vari[0].OPERATION_CODE;
                        }
                        let templtet = `<div align="left"><label ><div dx-check-box = "{value: vm.checkBoxVal, text: vm.changeEventLevel, readOnly: true}"`;
                        templtet += `class = "dx-check-box-font-fix"></div></label>`;
                        templtet += `</div>`;
                        container.append(self.$compile(templtet)(self.scope));
                    };
                }
            });
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.summaryChangeGridContainer, self.summaryChangeGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.summaryChangeGridContainer, self.summaryChangeGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'changeEvent',
                "caption":   lang.CHANGE_EVENT
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'datetime',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'approvalStatus',
                "caption":   lang.APPROVAL_STATUS
            }
        ];
        return columns;
    }

    partNumberFindFormGridClickOK(selectedRows) {
        angular.element('#partNumberQuery').modal('hide');
        if (selectedRows != null && selectedRows.length > 0) {
            this.domain.currentSelectedRecord.partNumber = selectedRows[0].partNumber;
            this.loadPartNumberDetails();
        }
    }

    insertPartNumber() {
        openPartNumberFindForm(this, true);
    }

    saveData(setManufacturingPlanRequired) {
        this.getStringValueFromBool();
        let params = {
            "manufacturingPlan":            this.domain.currentSelectedRecord,
            "businessUnit":                 this.domain.currentSelectedRecord.businessUnit,
            "changeCommentsText":           this.domain.currentSelectedRecord.changeCommentsMemoText,
            "changeCommentsUpdated":        this.domain.changeCommentsTextEdited,
            "planCommentsText":             this.domain.currentSelectedRecord.planCommentsMemoText,
            "planCommentsUpdated":          this.domain.planCommentsTextEdited,
            "setManufacturingPlanRequired": setManufacturingPlanRequired,
            "planningApprovalType":         setManufacturingPlanRequired ? this.selectedPlanningApprovalType : this.domain.currentSelectedRecord.planningApprovalType,
            "shopFloorHeaderText":          this.domain.currentSelectedRecord.sfHeaderMemoText,
            "shopFloorHeaderTextUpdated":   this.domain.sfHeaderTextEdited

        };

        if (isNaN(this.domain.currentSelectedRecord.routingNumber, "") || this.domain.currentSelectedRecord.routingNumber < 1) {
            $("#routingNum").focus();
            this.showWarningMessage(this.vari[0].ENTER_NUMERIC_VALUE, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.mdManufacturingPlanFormViewService.saveUpdateManufacturingPlan(params).then(data => {
                if (data.message) {
                    let message = data.message;
                    if (message == 'ENTER_VALID_PART_NUMBER') {
                        $("#partNumber").focus();
                        this.showWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (message == 'ENTER_MRP_REVISION') {
                        $("#mrpRouteRev").focus();
                        this.showWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (message == 'MANUFACTURING_PLAN_REQUIRED') {
                        if (!this.domain.currentSelectedRecord.planningApprovalType) {
                            this.showWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.selectedPlanningApprovalType = "";
                                    angular.element("#planningApprovalTypeModal").modal("show");
                                }
                            });
                        } else {
                            this.showWarningMessage('MANUFACTURING_PLAN_REQUIRED_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    this.selectedPlanningApprovalType = this.domain.currentSelectedRecord.planningApprovalType;
                                    this.saveData(true);
                                }
                            });
                        }
                    } else if (message == "DUPLICATE_MANUFACTURING_PLAN") {
                        this.showWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            $("#partRevisionMfg").focus();
                        });
                    } else {
                        this.showWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else if (data.manufacturingPlan) {
                    if (this.isNullOrEmpty(this.domain.currentSelectedRecord.gManufacturingPlanPk)) {
                        this.dataService.addMRUEntry('partNumberMRU', this.domain.currentSelectedRecord.partNumber);
                    }
                    data.manufacturingPlan.priorPlanOnHoldValue = data.manufacturingPlan.priorPlanOnHold === 'T' ? true : false;
                    this.domain.currentSelectedRecord = data.manufacturingPlan;
                    let index = this.domain.manufacturingPlanListGridData.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
                    if (index != -1) {
                        this.domain.manufacturingPlanListGridData[index] = this.domain.currentSelectedRecord;
                    } else {
                        this.domain.manufacturingPlanListGridData.push(this.domain.currentSelectedRecord);
                    }

                    index = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
                    if (index != -1) {
                        this.domain.manufacturingPlanListGridDataResult[index] = this.domain.currentSelectedRecord;
                    } else {
                        this.domain.manufacturingPlanListGridDataResult.push(this.domain.currentSelectedRecord);
                    }
                    index = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
                    this.domain.currentRecordIndex = index;
                    this.setRecord();
                    this.getSfHeaderEnableState();
                    this.domain.clearFlags();
                }
            });
        }
    }

    planningApprovalTypeSelected() {
        if (this.selectedPlanningApprovalType) {
            this.domain.currentSelectedRecord.planningApprovalType = this.selectedPlanningApprovalType;
            this.saveData(true);
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.recordEdited) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit":   this.domain.currentSelectedRecord.businessUnit,
                "drilldownType":  type
            };
            showInfoDrilldown(this, caption, params);
        }
    }

    loadPartNumberDetails() {
        if (this.domain.currentSelectedRecord.partNumber) {
            let params = {
                "partNumber":   this.domain.currentSelectedRecord.partNumber,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getItemMaster(params).then(data => {
                if (data.data.itemMaster) {
                    this.partInfoFromItemMaster(data.data.itemMaster);
                }
            });
        }
    }

    partInfoFromItemMaster(rec) {
        this.domain.currentSelectedRecord.partDesc = rec.partDesc;
        this.domain.currentSelectedRecord.partRevision = rec.partRevision;
        this.domain.currentSelectedRecord.partPlanner = rec.partPlanner;
        this.domain.currentSelectedRecord.partGroup = rec.partGroup;
        this.domain.currentSelectedRecord.prodGroup = rec.prodGroup;
        this.domain.currentSelectedRecord.modelNumber = rec.modelNumber;
        this.domain.currentSelectedRecord.commRefNum = rec.commRefNum;
        this.domain.currentSelectedRecord.msdsNumber = rec.msdsNumber;
        this.domain.currentSelectedRecord.planningApprovalType = rec.planningApprovalType;
    }

    getEditorConfigChangeComm() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updatememoText('#changeComments');
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly || vm.domain.currentSelectedRecord.planApprovalStatus == "APPROVED"';
        editorConfig.bindingOptions = {
            "value":    'vm.demoModel1',
            "readOnly": 'vm.domain.isScreenReadOnly || vm.domain.currentSelectedRecord.planApprovalStatus == "APPROVED"',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigPlanComment() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updatememoText('#planComments');
                }
            });
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly || vm.domain.currentSelectedRecord.planApprovalStatus == "APPROVED"';
        editorConfig.bindingOptions = {
            "value":    'vm.demoModel2',
            "readOnly": 'vm.domain.isScreenReadOnly || vm.domain.currentSelectedRecord.planApprovalStatus == "APPROVED"',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigSfHeaderText() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = "1.15in";
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            if (quillInstane) {
                quillInstane.on('text-change', function (delta, oldDelta, source) {
                    if (source == 'user') {
                        self.updatememoText('#sfHeaderText');
                    }
                });
            }
        };
        editorConfig.readOnly = 'vm.domain.isScreenReadOnly || vm.domain.currentSelectedRecord.planApprovalStatus == "APPROVED" || !vm.sfHeaderEnableState';
        editorConfig.bindingOptions = {
            "value":    'vm.demoModel3',
            "readOnly": 'vm.domain.isScreenReadOnly || vm.domain.currentSelectedRecord.planApprovalStatus == "APPROVED" || !vm.sfHeaderEnableState',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openAuditTrailModal() {
        let params = {
            "planNumber":   this.domain.currentSelectedRecord.planNumber,
            "planRevision": this.domain.currentSelectedRecord.planRevision,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.mdManufacturingPlanFormViewService.getManufacturingPlanAudits(params)
            .then(response => {
                if (response.data.message) {
                    this.warningMessage = response.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(response => {});
                } else {
                    this.mdManufacturingPlanAuditTrailListGridData = response.data.manufacturingPlanAudits ? response.data.manufacturingPlanAudits : [];
                    let dataGrid = getGridInstance(this.mdManufacturingPlanAuditTrailListGridContainer);
                    dataGrid.repaint();

                    this.$timeout(() => {
                        this.mdManufacturingPlanAuditTrailListGridConfig = this.listAuditTrailGetGridConfig(this);
                        angular.element("#mdManufacturingPlanAuditTrailListModal").modal("show");
                    }, 100);
                }
            });
    }

    listAuditTrailGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.mdManufacturingPlanFormViewService.getAuditTrailListGridColumns(this.vari[0]);
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        gridConfig.stateStoring = initGridStateStoring(self, self.mdManufacturingPlanAuditTrailListGridContainer, self.mdManufacturingPlanAuditTrailListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.mdManufacturingPlanAuditTrailListGridContainer, self.mdManufacturingPlanAuditTrailListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    isTextAreaFieldNotEdited(commentsId) {
        switch (commentsId) {
            case "#changeComments":
                return this.domain.currentSelectedRecord && !this.domain.changeCommentsTextEdited;
            case "#planComments":
                return this.domain.currentSelectedRecord && !this.domain.planCommentsTextEdited;
            case "#sfHeaderText":
                return this.domain.currentSelectedRecord && !this.domain.sfHeaderTextEdited;
            default:
                return false;
        }
    }

    getMtsnBasedOnTextArea(commentsId) {
        switch (commentsId) {
            case "#changeComments":
                return this.domain.currentSelectedRecord.changeCommentsMtsn;
            case "#planComments":
                return this.domain.currentSelectedRecord.planCommentsMtsn;
            case "#sfHeaderText":
                return this.domain.currentSelectedRecord.shopFloorHeaderMtsn;
            default:
                return 0;
        }
    }

    getSfHeaderEnableState() {
        this.sfHeaderEnableState = lodash.get(this, 'domain.currentSelectedRecord.shopFloorHeaderEnable', null) === 'T' ? true : false;
        this.enableDisableSfHeaderAttachSetting();
    }

    getStringValueFromBool() {
        this.domain.currentSelectedRecord.priorPlanOnHold = this.domain.currentSelectedRecord.priorPlanOnHoldValue === true ? 'T' : 'F';
        this.domain.currentSelectedRecord.shopFloorHeaderEnable = this.sfHeaderEnableState === true ? 'T' : 'F';
    }

    toggleShopFloorHeaderEnable() {
        this.sfHeaderEnableState = !this.sfHeaderEnableState;
        this.enableDisableSfHeaderAttachSetting();
        this.recordChanged();
    }

    enableDisableSfHeaderAttachSetting() {
        this.sfHeaderAttachmentSettings.isViewOnly = this.domain.isScreenReadOnly || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED' || !this.sfHeaderEnableState;
    }

    getMessageForInvalidWidthAndHeight(width, height) {
        let warningMessage = this.getVariMessage("THE_ATTACHED_FILE_SIZE_EXCEEDS_THE_MAXIMUM_PIXELS");
        warningMessage = warningMessage.replace("%1%", width).replace("%2%", height);
        return warningMessage;
    }
}

export default MdManufacturingPlanFormViewController;
