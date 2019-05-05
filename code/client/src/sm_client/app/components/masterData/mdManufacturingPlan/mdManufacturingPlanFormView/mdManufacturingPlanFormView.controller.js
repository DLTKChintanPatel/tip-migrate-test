// LINT_TAG 38DBA0FB67C147926118C0D54D9E0529C6B6B62B73939222BB23D54B498B5763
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

        this.loadData();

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

        this.scope.$on('CHANGE_COMMENTS_RECORD_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadManufacturingPlanComments('#changeComments');
        });

        this.scope.$on('CHANGE_COMMENTS_SHOW_HISTORY_CHANGED', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadManufacturingPlanComments('#changeComments');
        });

        this.scope.$on('CANCEL_CHANGE_COMMENTS_CHANGES', (event, arg) => {
            this.initializeAttachmentBar();
            this.loadManufacturingPlanComments('#changeComments');
        });

        this.initializeAttachmentBar();
        this.loadManufacturingPlanComments('#changeComments');
        this.loadManufacturingPlanComments('#planComments');

        this.scope.$on('MANUFACTURING_PLAN_RECORD_CREATE', (event, arg) => {
            this.saveData();
        });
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

    initializeAttachmentBar() {
        this.manufacturingPlanAttachmentSettings = {
            "isViewOnly":          this.domain.isScreenReadOnly,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.domain.currentSelectedRecord.attachmentGrp,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.manufacturingPlanAttachmentSettings);
    }

    saveManufacturingPlanChangeCommentsAttachment(attachmentGrp) {
        this.dataModified();
        this.domain.currentSelectedRecord.attachmentGrp = attachmentGrp;
    }

    updatememoText(commentsId) {
        if (!this.loading && $(commentsId).html() != this.domain.currentSelectedRecord.memoText) {
            commentsId == '#changeComments' ? this.domain.changeCommentsTextEdited = true : this.domain.planCommentsTextEdited = true;
            this.domain.currentSelectedRecord.memoText = $(commentsId).html();
            setTimeout(() => {
                this.dataModified();
            }, 0);
        }
    }

    loadManufacturingPlanComments(commentsId) {
        $(commentsId).attr('contenteditable', !this.domain.isScreenReadOnly);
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
                        commentsId == '#changeComments' ? this.domain.changeCommentsTextEdited = false : this.domain.planCommentsTextEdited = false;
                        this.domain.currentSelectedRecord.memoText = data.memoHtml;
                        $(commentsId).html(data.memoHtml);
                        setTimeout(() => {
                            this.loading = false;
                        }, 300);
                    }
                });
            } else {
                commentsId == '#changeComments' ? this.domain.changeCommentsTextEdited = false : this.domain.planCommentsTextEdited = false;
                this.domain.currentSelectedRecord.memoText = '';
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
        let columns = [ {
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
            "manufacturingPlan": this.domain.currentSelectedRecord,
            "businessUnit":      this.domain.currentSelectedRecord.businessUnit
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
