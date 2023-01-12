// LINT_TAG C1F2B67306CE6D3525F3A49CE5201DBD341166EFF91A1660B24DA82B56409168
'use strict';
import $log from 'hlog';
import MdManufacturingPlanController from '../mdManufacturingPlan.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    gridClearFilter,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../../attachmentBar/attachmentBar';

class MdManufacturingPlanApprovalController extends MdManufacturingPlanController {
    constructor(dataService, mdManufacturingPlanDomain, mdManufacturingPlanApprovalService, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('mdManufacturingPlanApprovals', dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        let self = this;
        this.stateName = $state.current.name;
        this.fromState = $stateParams.fromState;
        this.$scope = $scope;
        this.$compile = $compile;
        this.mdManufacturingPlanApprovalService = mdManufacturingPlanApprovalService;
        this.gaApprovalsGridContainer = 'mfgPlanApprovalsGridContainer';
        this.gaListConfigGenericName = 'mfgPlanApprovalsGridContainerName';
        this.gaApprovalsgridCanEdit = false;
        this.isAllApproved = false;
        this.isAllNotPlanItemSelected = false;
        this.checkDisabled = true;

        $scope.$on('MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            self.activate(self);
        });

        if (this.objectIsEmpty(this.domain.sfeSetup)) {
            this.getSfeSetup();
        } else {
            this.sfeSetup = this.domain.sfeSetup;
        }
        this.activate(self);
    }

    refreshParentData() {
        let params = {
            "planNumber":   this.planNumber,
            "planRevision": this.planRevision,
            "businessUnit": this.userData.businessUnit
        };
        this.mdManufacturingPlanApprovalService.getMfgPlanByNumberAndRevision(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data.gManufacturingPlan) {
                angular.merge(this.domain.currentSelectedRecordOriginalData, data.gManufacturingPlan);
                angular.merge(this.domain.currentSelectedRecord, data.gManufacturingPlan);
                this.$scope.$broadcast('MANUFACTURING_PLAN_RECORD_CHANGED');
            }
        });
    }

    getSfeSetup() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        return this.dataService.getSFEPwAdmin(params)
            .then(result => result.data)
            .then(data => {
                this.sfeSetup = data.sfePwAdmin;
            });
    }

    activate(self) {
        super.activate();
        this.ApprUserName = this.userData.loginId;
        if (!this.objectIsEmpty(this.domain.currentSelectedRecord)) {
            this.planItem  = "PLAN HEADER";
            this.planNumber  = this.domain.currentSelectedRecord.planNumber;
            this.planRevision  = this.domain.currentSelectedRecord.planRevision;
            this.businessUnit  = this.domain.currentSelectedRecord.businessUnit;
            this.itemValue  = this.domain.currentSelectedRecord.partNumber;
            this.parentObject  = this.domain.currentSelectedRecord;
            this.specInstSn  = this.domain.currentSelectedRecord.specInstSn;
            this.revision  = this.domain.currentSelectedRecord.auditRevision;
            this.planApprovalStatus  = this.domain.currentSelectedRecord.planApprovalStatus;
            this.planApprovalType = this.domain.currentSelectedRecord.planningApprovalType;
            this.viewOnly = this.domain.isScreenReadOnly;
            this.dateCompleted = angular.copy(this.dateToFrmtDateDetailedWithoutAmPm(this.parentObject.dateModified));
            this.whoModified = this.parentObject.whoModified;
            this.commentsAttachSettings = {
                "isViewOnly":          true,
                "moduleType":          'G',
                "canInsertAttachment": false,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       this.parentObject.attachGrpAppr ? this.parentObject.attachGrpAppr : 0,
                "viewingDoc":          false
            };

            this.updatecommentsAttachSettings = {
                "isViewOnly":          false,
                "moduleType":          'G',
                "canInsertAttachment": true,
                "maxAttachmentSize":   0,
                "allowProprietary":    false,
                "canShowProprietary":  false,
                "businessUnit":        "",
                "attachmentGrp":       0,
                "viewingDoc":          false
            };
            if (this.authorizedOnly == null) {
                this.authorizedOnly = false;
            }
            this.memoText = "";
            this.selectedRowDataList = [];
            this.setupAttachBars(this.commentsAttachSettings);
            this.setupAttachBars(this.updatecommentsAttachSettings);
            this.loadGAApprovalsGrid();
            this.loadCommentMemoText();
            this.$timeout( () => {}, 0).then( () => {
                $("#authToApprove").dxCheckBox({
                    "disabled": self.isViewOnly()
                });
            });
        }
    }

    doOtherApprovalsHasStatus() {
        let flag = true;
        this.gaApprovalsGridData.forEach(row => {
            if (row.planItem != this.planItem && !row.planApprovalStatus) {
                flag = false;
            }
        });
        return flag;
    }

    isViewOnly() {
        return this.viewOnly || this.objectIsEmpty(this.parentObject) || this.planApprovalStatus == "APPROVED" ||
                this.planAccessType != 'E' || !this.domain.ifMfgPlanLatest();
    }

    loadGAApprovalsGrid() {
        let param = {
            "planNumber":     this.planNumber,
            "planRevision":   this.planRevision,
            "authorizedOnly": this.authorizedOnly,
            "businessUnit":   this.businessUnit
        };

        if (param.planNumber && param.planRevision) {
            this.mdManufacturingPlanApprovalService.getGAApprovalsData(param)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.gaApprovalsGridData = [];
                        if (this.authorizedOnly === true) {
                            for (let i = 0; i < data.gplanApprList.length; i++) {
                                if (this.objectIsEmpty( data.gplanApprList[i].planApprovalStatus )) {
                                    this.gaApprovalsGridData.push(data.gplanApprList[i]);
                                }
                            }
                        } else {
                            this.gaApprovalsGridData = data.gplanApprList ? data.gplanApprList : [];
                        }
                        this.gaApprovalsGridData = this.gaApprovalsGridData.sort((a, b) => {
                            if (a.planRevision == b.planRevision) {
                                if (a.planItem == b.planItem) {
                                    return a.asmntOrder < b.asmntOrder;
                                } else {
                                    return a.planItem < b.planItem;
                                }
                            } else {
                                return a.planRevision > b.planRevision;
                            }
                        });
                        this.gaApprovalsGridConfig = this.getApprovalsGridConfig(this.vari[0]);
                        let dataGrid = getGridInstance(this.gaApprovalsGridContainer);
                        if (dataGrid && dataGrid.getCombinedFilter()) {
                            gridClearFilter(this.gaApprovalsGridContainer);
                            dataGrid.option('selection.mode', this.isViewOnly() ? 'none' : 'multiple');
                        }
                        this.isAllApproved = this.doOtherApprovalsHasStatus();
                    }
                });
        }
    }

    setSelectedRowDataList(data) {
        this.selectedRowDataList = data ? data : [];
        for (var i = 0; i < this.selectedRowDataList.length; i++) {
            if (!this.isAllApproved && this.selectedRowDataList[i].planItem != this.planItem && this.planApprovalStatus == 'WAITING') {
                this.isAllNotPlanItemSelected = true;
            } else {
                let selectedFilter = this.selectedRowDataList.filter(function(rec) {
                    return rec.planApprovalStatus == null;
                });
                let remainigFilter = this.gaApprovalsGridData ? this.gaApprovalsGridData.filter(function(rec) {
                    return rec.planApprovalStatus == null;
                }) : [];
                if (selectedFilter.length != remainigFilter.length) {
                    this.isAllNotPlanItemSelected = false;
                    return;
                } else {
                    this.isAllNotPlanItemSelected = true;
                }
            }
        }
    }

    getApprovalsGridConfig(vari) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.mdManufacturingPlanApprovalService.getApprovalsGridColumns(vari, this.$scope, this.$compile);
        gridConfig.columnAutoWidth = true;
        gridConfig.height = 300;
        let self = this;
        gridConfig.selection = {
            "mode": this.isViewOnly() ? 'none' : 'multiple'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': "vm.gridcanedit",
            'editing.allowDeleting': "vm.gridcanedit",
            'editing.allowAdding':   "vm.gridcanedit",
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.setSelectedRowDataList(e.selectedRowsData);
            // this.selectedRowDataList.forEach(row => {
            //     if (!this.isAllApproved && row.planItem != this.planItem && this.planApprovalStatus == 'WAITING') {
            //         this.isAllNotPlanItemSelected = true;
            //         return;
            //     } else {
            //         this.isAllNotPlanItemSelected = false;
            //     }
            // });

            // let deselectRows = [];
            // this.selectedRowDataList.forEach(row => {
            //     if (row.planItem != this.planItem || row.planApprovalStatus) {
            //         deselectRows.push(row);
            //     }
            // });
            // e.component.deselectRows(deselectRows);
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.gaApprovalsGridContainer);
            if (dataGrid) {
                var keys = dataGrid.getSelectedRowKeys();
                this.setSelectedRowDataList(keys);
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes(0);
                    this.gaRowData = e.component.getSelectedRowsData(0)[0];
                    this.selectedRowData = this.gaRowData;
                }
            }
            if ((this.sfeSetup && this.sfeSetup.alwAddRequirement == "T") && (!this.isViewOnly())) {
                this.initDragging(e.element, this);
            }
        };
        gridConfig.onRowPrepared = (e) => {
            $log.info('rowPrepared', e);
            if (e.rowType != 'data') {
                return;
            }
            e.rowElement.addClass('myRow').data('keyValue', e.key);
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gaApprovalsGridContainer, self.gaListConfigGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gaApprovalsGridContainer, self.gaListConfigGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeAuthority() {
        this.activate();
    }

    generateOpCodeNotInRoutingMessage(responseMessage, opCodesList) {
        let message = this.getVariMessage(responseMessage);
        let opCodesString = opCodesList[0];
        for (let i = 1; i < opCodesList.length; i++) {
            opCodesString = opCodesString.concat(', ', opCodesList[i]);
        }
        message = message.replace('%1%', opCodesString);
        return this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    readyForApproval() {
        let message = this.vari[0].SETTING_THIS_PLAN_FOR_READY_FOR_APPROVAL_WARNING;
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                if (!this.validateOperationStepsList(this.domain.mfgPlanReportOpStepGridData) ) {
                    return;
                }
                if (this.doOtherApprovalsHasStatus()) {
                    let params = {
                        "specInstSn":            this.specInstSn,
                        "planItem":              this.planItem,
                        "planNumber":            this.planNumber,
                        "businessUnit":          this.businessUnit,
                        "itemValue":             this.itemValue,
                        "gPlanningApprovalType": this.planApprovalType,
                        "planRevision":          this.planRevision,
                    };
                    this.mdManufacturingPlanApprovalService.readyForApproval(params).then(data => {
                        //console.log(data);
                        if (data.message) {
                            if (data.message === "OP_CODE_NOT_ADDED_TO_ROUTING") {
                                this.generateOpCodeNotInRoutingMessage(data.message, data.opCodesNotInRouting);
                            } else {
                                this.showWarningMessage(data.message);
                            }
                            if (data.message === "ONE_OR_MORE_APPROVAL_RECORDS_ASSOCIATED_WITH_THIS_PLAN_REVISION_HAVE_NOT_BEEN_SATISFIED_PLEASE_REVIEW_THE_PLAN_APPROVAL_LIST") {
                                this.refreshParentData();
                            }
                        } else if (data.gPlanApprResponse && data.gPlanApprResponse.planApprovalStatus == "APPROVED" && data.workOrderList && data.workOrderList.length > 0) {
                            let message = this.getVariMessage("THE_ROUTING_ASSOCIATED_TO_THIS_MANUFACTURING_PLAN_HAS_BEEN_APPLIED_TO_THE_FOLLOWING_RELEASED_WORK_ORDERS_LIST");
                            message = message.replace("%1%", data.workOrderList.join(','));
                            this.showWarningMessage(message).then(res => {
                                this.refreshParentData();
                            });
                        } else {
                            this.refreshParentData();
                        }
                    });
                } else {
                    this.showWarningMessage("ONE_OR_MORE_APPROVAL_RECORDS_ASSOCIATED_WITH_THIS_PLAN_REVISION_HAVE_NOT_BEEN_SATISFIED_PLEASE_REVIEW_THE_PLAN_APPROVAL_LIST");
                }
            }
        });
    }

    cancelPlanApproval () {
        let message = this.getVariMessage('DO_YOU_WISH_TO_CANCEL_PLAN_APPROVAL');
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let params = {
                    "planItem":              this.planItem,
                    "itemValue":             this.itemValue,
                    "specInstSn":            this.specInstSn,
                    "planNumber":            this.planNumber,
                    "businessUnit":          this.businessUnit,
                    "planRevision":          this.planRevision,
                    "gPlanningApprovalType": this.planningApprovalType
                };
                this.mdManufacturingPlanApprovalService.cancelPlanApproval(params).then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.refreshParentData();
                    }
                });
            }
        });
    }

    addRequirement() {
        this.addApprovalGrp = true;
        openPersonApprovalGroupModal(this, "CA_APPROVALS_NO_DEFAULT");
    }

    createCAApprovalGroup(newWhoResp) {
        let newApproval = {
            "planItem":     this.planItem,
            "itemValue":    this.itemValue,
            "specInstSn":   this.specInstSn,
            "planNumber":   this.planNumber,
            "planRevision": this.planRevision,
            "businessUnit": this.businessUnit,
            "revision":     "" + this.revision,
            "approvedBy":   newWhoResp,
        };
        let params = {
            "planNumber":         this.planNumber,
            "planRevision":       this.planRevision,
            "businessUnit":       this.businessUnit,
            "planApprovalStatus": "NULL",
            "approvalList":       [ newApproval ]
        };
        angular.element('#findAssigneeModel').modal('hide');
        this.mdManufacturingPlanApprovalService.createUpdatePlanApprovals(params).then(data => {
            let message = data.message;
            if (message) {
                this.showWarningMessage(message);
            } else {
                this.loadGAApprovalsGrid();
            }
        });
    }

    initDragging($gridElement, self) {
        $gridElement.find('.myRow').draggable({
            "cursor": "move",
            "helper": 'clone',
            "start":  function (event, ui) {
                var $originalRow = $(this),
                    $clonedRow = ui.helper;
                var $originalRowCells = $originalRow.children(),
                    $clonedRowCells = $clonedRow.children();
                for (var i = 0; i < $originalRowCells.length; i++) {
                    $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
                }
                $clonedRow
                    .width($originalRow.width())
                    .addClass('drag-helper');
            }
        });
        $gridElement.find('.myRow').droppable({
            "drop": function (event, ui) {
                let draggingRowKey = ui.draggable.data("keyValue");
                let targetRowKey = $(event.target).data("keyValue");
                let draggingIndex = null;
                let targetIndex = null;
                draggingIndex = self.gaApprovalsGridData.indexOf(draggingRowKey);
                targetIndex = self.gaApprovalsGridData.indexOf(targetRowKey);
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.asmntOrder;
                targetSequence = targetRowKey.asmntOrder;
                var draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                var moveTo = angular.copy(self.gaApprovalsGridData[targetIndex]);
                for (var dataIndex = 0; dataIndex < self.gaApprovalsGridData.length; dataIndex++) {
                    if ((self.gaApprovalsGridData[dataIndex].asmntOrder > Math.min(targetSequence, draggingSequence)) && (self.gaApprovalsGridData[dataIndex].asmntOrder < Math.max(targetSequence, draggingSequence))) {
                        self.gaApprovalsGridData[dataIndex].asmntOrder += draggingDirection;
                    }
                }
                self.gaApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
                self.gaApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
                self.gaApprovalsGridData = self.gaApprovalsGridData.sort((a, b) => a.asmntOrder - b.asmntOrder);
                $gridElement.dxDataGrid("instance").refresh();
                $gridElement.dxDataGrid("instance").repaint();
                self.sortApprovals();
            }
        });
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    validateApproval(status, index = 0) {
        if (index == this.selectedRowDataList.length) {
            this.markApprovalAs(status);
            return;
        }
        this.currentSelectedIndex = index;
        let params = {
            "loginid":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "responsibleForAppr": this.selectedRowDataList[this.currentSelectedIndex].approvedBy
        };
        this.mdManufacturingPlanApprovalService.validateApprovedGrp(params)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    if (data.isValid == true) {
                        this.validateApproval(status, this.currentSelectedIndex + 1);
                    } else {
                        this.nextStatus = status;
                        angular.element('#changeApprovalModel').modal('show');
                    }
                }
            });
    }

    changeAppr() {
        if (!this.ApprUserName && !this.ApprPassword) {
            this.showWarningMessage("ENTER_VALID_LOGIN_AND_PASSWORD_COMBINATION_BEFORE_CONTINUING");
        } else {
            let params = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowDataList[this.currentSelectedIndex].approvedBy,
                "userChanged":        true,
            };
            angular.element('#changeApprovalModel').modal('hide');
            this.mdManufacturingPlanApprovalService.validateApprovedGrp(params)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.showWarningMessage(data.message);
                        this.apprModelClear();
                    } else {
                        if (data.isValid == true) {
                            this.validateApproval(this.nextStatus, this.currentSelectedIndex + 1);
                            this.apprModelClear();
                        } else {
                            this.apprModelClear();
                            angular.element('#changeApprovalModel').modal('show');
                        }
                    }
                });
        }
    }

    markApprovalAs(status) {
        let message = "";
        if (status == "ACC") {
            message = this.getVariMessage("MARK_LINE_AS_APPROVED");
        } else if (status == "REJ") {
            message = this.getVariMessage("MARK_LINE_AS_REJECT");
        } else if (status == "N/A") {
            message = this.getVariMessage("MARK_NOT_APPLICABLE_WARN");
        }
        let uniqueResult = [];
        uniqueResult = [ ... new Set(this.selectedRowDataList.map(row => row.approvedBy)) ].join(',');
        message = message.replace("%1%", uniqueResult);
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(res => {
                if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.continueMarkApprovalAs(status);
                }
            });
    }

    continueMarkApprovalAs(status) {
        let params = {
            "planNumber":         this.planNumber,
            "planRevision":       this.planRevision,
            "planApprovalStatus": status,
            "businessUnit":       this.businessUnit,
            "approvalList":       this.selectedRowDataList
        };
        this.mdManufacturingPlanApprovalService.createUpdatePlanApprovals(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                // let approved = false;
                if (data.approvalList && data.approvalList.length) {
                    let approved  = false;
                    data.approvalList.forEach(approval => {
                        if (approval.planItem == this.planItem &&
                            approval.itemValue == this.itemValue &&
                            approval.planApprovalStatus == "APPROVED") {
                            approved = true;
                        }
                    });
                    if (approved && data.workOrderList && data.workOrderList.length) {
                        let message = this.getVariMessage("THE_ROUTING_ASSOCIATED_TO_THIS_MANUFACTURING_PLAN_HAS_BEEN_APPLIED_TO_THE_FOLLOWING_RELEASED_WORK_ORDERS_LIST");
                        message = message.replace("%1%", data.workOrderList.join(','));
                        this.showWarningMessage(message);
                    }
                }
                this.refreshParentData();
                this.loadGAApprovalsGrid();
            }
        });
    }

    apprModelClear() {
        this.ApprUserName = null;
        this.ApprPassword = null;
    }

    loadCommentMemoText() {
        let params = {
            "moduleType":   this.planItem == "INSTRUCTIONS" ? 'SN' : 'G',
            "rStatus":      "A",
            "mtsn":         this.parentObject.approvalMtsn ? this.parentObject.approvalMtsn : 0,
            "businessUnit": this.userData.businessUnit
        };
        this.mdManufacturingPlanApprovalService.getMemoText(params)
            .then(res => {
                if (res.message) {
                    this.showWarningMessage(res.message);
                } else {
                    this.memoText = res.text;
                    this.memoTextModal = this.memoText;
                }
            });
    }

    addMemoText() {
        angular.element('#approvalCommentsModel').modal('show');
    }

    saveComments() {
        saveAttachmentBars([ this.updatecommentsAttachSettings ]).then(() => {
            let params = {
                "approvalDescription": this.memoTextModal,
                "planItem":            this.planItem,
                "gOperation":          this.planItem == "OPERATION CODE" ? this.parentObject : null,
                "snSpecInstructions":  this.planItem == "INSTRUCTIONS" ? this.parentObject : null,
                "gRouteCode":          this.planItem == "ROUTING" ? this.parentObject : null,
                "gManufacturingPlan":  this.planItem == "PLAN HEADER" ? this.parentObject : null,
                "businessUnit":        this.userData.businessUnit
            };

            this.mdManufacturingPlanApprovalService.updateApprovalComment(params)
                .then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        angular.element('#approvalCommentsModel').modal('hide');
                        this.$timeout(() => {
                            this.memoText = this.memoTextModal;
                        }, 0);
                    }
                });
        });
    }

    clearComments() {
        cancelAttachmentBars([ this.updatecommentsAttachSettings ]).then(() => {
            this.memoTextModal = this.memoText;
        });
    }

    saveCommentAttachments(attachmentGrp) {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.parentObject.attachGrpAppr = attachmentGrp;
    }

    sortApprovals() {
        let self = this;
        let sortApprovalsReqDto = {
            "businessUnit": this.userData.businessUnit,
            "approvalList": this.gaApprovalsGridData.filter(row => row.planItem == this.planItem)
        };
        this.mdManufacturingPlanApprovalService.sortApprovals(sortApprovalsReqDto)
            .then((data) => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    self.loadGAApprovalsGrid();
                }
            });
    }

    isReadyForApprovalDisabled() {
        if ((this.sfeSetup && this.sfeSetup.alwAssocMfgPlan != 'T') || this.isViewOnly() || this.planApprovalStatus != 'NEW' ) {
            return true;
        } else {
            this.dateCompleted = '';
            this.whoModified = '';
            return false;
        }
    }

    isCancelPlanApprovalDisabled() {
        if ((this.sfeSetup && this.sfeSetup.alwAssocMfgPlan != 'T') || this.isViewOnly() || this.planApprovalStatus != 'WAITING' ) {
            return true;
        } else {
            return false;
        }
    }

    getEditorConfigIns() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.memoText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigModal() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.memoTextModal',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    toggleHeader() {
        this.displayDetail = !this.displayDetail;
    }
}

export default MdManufacturingPlanApprovalController;
