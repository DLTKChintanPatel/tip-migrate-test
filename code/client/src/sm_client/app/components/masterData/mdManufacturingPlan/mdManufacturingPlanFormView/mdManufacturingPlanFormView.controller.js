// LINT_TAG 13CA11B83844431BCE056CC8788C3F6BB2D51D2A34F44A6DDCB2B4E62DA3AC1
'use strict';

import MdManufacturingPlanController from '../mdManufacturingPlan.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    gridDoubleClick
} from '../../../grid/grid.controller';
import {
    openPartNumberFindForm
} from '../../../common/partNumberFindForm/partNumberFindForm.controller';

class MdManufacturingPlanFormViewController extends MdManufacturingPlanController {
    constructor(dataService, mdManufacturingPlanDomain, mdManufacturingPlanFormViewService, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('mdManufacturingPlanFormView', dataService, mdManufacturingPlanDomain, mdManufacturingPlanFormViewService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$compile = $compile;
        this.dataService = dataService;
        this.domain = mdManufacturingPlanDomain;
        this.mdManufacturingPlanFormViewService = mdManufacturingPlanFormViewService;
        $scope.name = 'mdManufacturingPlanFromView';
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        let self = this;

        this.manufacturingPlanListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        if (this.domain.planningTypeList.length == 0) {
            this.loadPlanningTypeList();
        }

        if (this.domain.planningApprovalTypeList.length == 0) {
            this.loadPlanningApprovalTypeList();
        }

        this.loading = false;
        let editableChangeComments = document.getElementById('changeComments');
        editableChangeComments.addEventListener('input', () => {
            this.updatememoText('#changeComments');
        });

        let editablePlanComments = document.getElementById('planComments');
        editablePlanComments.addEventListener('input', () => {
            this.updatememoText('#planComments');
        });

        this.initCommentsAndAttachmentBar();
        this.loadSummeryChanges();

        this.scope.$on('SAVE_MANUFACTURING_PLAN_RECORD_CHANGES', (event, arg) => {
            this.saveData();
        });

        this.scope.$on('CANCEL_MANUFACTURING_PLAN_RECORD_CHANGES', (event, arg) => {
            this.initCommentsAndAttachmentBar();
            this.loadSummeryChanges();
        });

        this.scope.$on('MANUFACTURING_PLAN_RECORD_CHANGED', (event, arg) => {
            this.initCommentsAndAttachmentBar();
            this.loadSummeryChanges();
        });
    }

    loadSummeryChanges() {
        if (this.domain.currentSelectedRecord.planNumber
            && (!this.domain.summeryChanges || this.domain.summeryChanges.length == 0
                || this.domain.summeryChanges[0].planNumber != this.domain.currentSelectedRecord.planNumber
                || this.domain.summeryChanges[0].planRevision != this.domain.currentSelectedRecord.planRevision)) {
            let params = {
                "planNumber":   this.domain.currentSelectedRecord.planNumber,
                "planRevision": this.domain.currentSelectedRecord.planRevision,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.mdManufacturingPlanFormViewService.getSummaryChangesForPlan(params).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.summeryChanges = data.summeryChanges;
                }
            });
        }
    }

    initCommentsAndAttachmentBar() {
        this.loadManufacturingPlanComments('#changeComments');
        this.initializeChangeCommentsAttachmentBar();
        this.loadManufacturingPlanComments('#planComments');
        this.initializePlanCommentsAttachmentBar();
    }

    loadPlanningTypeList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rStatus":      'A'
        };
        this.mdManufacturingPlanFormViewService.getGPlanningTypeList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
            } else {
                if (data.gplanningTypeList) {
                    for (let i = 0; i < data.gplanningTypeList.length; i++) {
                        this.domain.planningTypeList.push(data.gplanningTypeList[i].planningType);
                        if (data.gplanningTypeList[i].isDefault == 'T') {
                            this.domain.defaultPlanningType = data.gplanningTypeList[i].planningType;
                        }
                    }
                }
            }
        });
    }

    //TODO: Need to refactor
    loadPlanningApprovalTypeList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rStatus":      'A'
        };
        this.mdManufacturingPlanFormViewService.getGPlanningApprovalTypeList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
            } else {
                if (data.gplanningApprovalTypeList) {
                    for (let i = 0; i < data.gplanningApprovalTypeList.length; i++) {
                        this.domain.planningApprovalTypeList.push(data.gplanningApprovalTypeList[i].planningApprovalType);
                    }
                }
            }
        });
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

    saveChangeCommentsAttachment(attachmentGrp) {
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord.changeCommentsAttachmentGrp = attachmentGrp;
    }

    savePlanCommentsAttachment(attachmentGrp) {
        this.domain.recordEdited = true;
        this.domain.currentSelectedRecord.planCommentsAttachmentGrp = attachmentGrp;
    }

    updatememoText(commentsId) {
        if (commentsId == '#changeComments' && !this.loading && $(commentsId).html() != this.domain.currentSelectedRecord.changeCommentsMemoText) {
            this.domain.changeCommentsTextEdited = true;
            this.domain.currentSelectedRecord.changeCommentsMemoText = $(commentsId).html();
            this.domain.recordEdited = true;
        } else if (commentsId == '#planComments' && !this.loading && $(commentsId).html() != this.domain.currentSelectedRecord.planCommentsMemoText) {
            this.domain.planCommentsTextEdited = true;
            this.domain.currentSelectedRecord.planCommentsMemoText = $(commentsId).html();
            this.domain.recordEdited = true;
        }
    }

    loadManufacturingPlanComments(commentsId) {
        $(commentsId).attr('contenteditable', !(this.domain.isScreenReadOnly || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED'));
        if (this.domain.currentSelectedRecord && (commentsId == '#changeComments' ? !this.domain.changeCommentsTextEdited : !this.domain.planCommentsTextEdited)) {
            let ManufacturingPlanCommentsRequestDto = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         commentsId == '#changeComments' ? this.domain.currentSelectedRecord.changeCommentsMtsn : this.domain.currentSelectedRecord.planCommentsMtsn,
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
                        } else {
                            this.domain.planCommentsTextEdited = false;
                            this.domain.currentSelectedRecord.planCommentsMemoText = data.memoHtml;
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
                } else {
                    this.domain.planCommentsTextEdited = false;
                    this.domain.currentSelectedRecord.planCommentsMemoText = '';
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
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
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
                "dataType":  'date',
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
            this.domain.currentSelectedRecord.partDesc = selectedRows[0].partDesc;
            this.domain.currentSelectedRecord.partRevision = selectedRows[0].partRevision;
            this.domain.currentSelectedRecord.partPlanner = selectedRows[0].partPlanner;
            this.domain.currentSelectedRecord.partGroup = selectedRows[0].partGroup;
            this.domain.currentSelectedRecord.prodGroup = selectedRows[0].prodGroup;
            this.domain.currentSelectedRecord.modelNumber = selectedRows[0].modelNumber;
            this.domain.currentSelectedRecord.commRefNum = selectedRows[0].commRefNum;
            this.domain.currentSelectedRecord.msdsNumber = selectedRows[0].msdsNumber;
        }
    }

    insertPartNumber() {
        openPartNumberFindForm(this, true);
    }

    saveData() {
        this.domain.currentSelectedRecord.priorPlanOnHold = this.domain.currentSelectedRecord.priorPlanOnHoldValue == true ? 'T' : 'F';
        let params = {
            "manufacturingPlan":     this.domain.currentSelectedRecord,
            "businessUnit":          this.domain.currentSelectedRecord.businessUnit,
            "changeCommentsText":    this.domain.currentSelectedRecord.changeCommentsMemoText,
            "changeCommentsUpdated": this.domain.changeCommentsTextEdited,
            "planCommentsText":      this.domain.currentSelectedRecord.planCommentsMemoText,
            "planCommentsUpdated":   this.domain.planCommentsTextEdited
        };

        this.mdManufacturingPlanFormViewService.saveUpdateManufacturingPlan(params).then(data => {
            if (data.message) {
                let message = data.message;
                if (message == 'ENTER_VALID_PART_NUMBER') {
                    $("#partNumber").focus();
                    this.showWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (message == 'MANUFACTURING_PLAN_REQUIRED') {
                    this.showWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == "YES") {
                            1 == 1; //TODO:
                        } else if (response == "NO") {
                            1 == 1; //TODO:
                        }
                    });
                } else if (message == "DUPLICATE_MANUFACTURING_PLAN") {
                    this.showWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        $("#partRevisionMfg").focus();
                    });
                } else {
                    this.showWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else if (data.manufacturingPlan) {
                data.manufacturingPlan.priorPlanOnHoldValue = data.manufacturingPlan.priorPlanOnHold == 'T' ? true : false;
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
                this.domain.clearFlags();
            }
        });
    }
}

export default MdManufacturingPlanFormViewController;
