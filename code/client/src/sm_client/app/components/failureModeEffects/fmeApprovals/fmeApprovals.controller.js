// LINT_TAG 6C4A8E28B5B5CC32782B270227E06050D3B708C4A663C975E1A8E6AA86005393
'use strict';

import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import FailureModeEffectsController from '../failureModeEffects.controller';

class FmeApprovalsController extends FailureModeEffectsController {
    constructor(fmeApprovalsService, failureModeEffectsDomain, dataService, $state, $stateParams, $q, $scope, $compile, $timeout, failureModeEffectsService, messageDialogBoxService, notificationService) {
        super('fmeApproval', dataService, failureModeEffectsDomain, failureModeEffectsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.$compile = $compile;
        this.fmeApprovalsService = fmeApprovalsService;
        this.fmeApprovalsGridContainer = this.enums.FME_APPROVALS_GRID_CONTAINER;
        this.fmeApprovalsGridGenericName = this.enums.FME_APPROVALS_GRID_GENERIC_NAME;
        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "fmeList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        this.activate();

        this.scope.$on(this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            self.activate();
        });

        this.scope.$on(this.BROADCAST_MESSAGES.VALIDATE_REQUIRED_CUSTOM_FIELDS, (event, args) => {
            this.scope.$emit(this.BROADCAST_MESSAGES.CUSTOM_FIELDS_VALIDATION_SUCCESS, {
                "approvalOrLoginId": args.approvalOrLoginId
            });
        });

        this.domain.currentTab = this.name;
    }

    activate() {
        this.fmeData = this.domain.getFmeData();
        this.fmeRecord = this.domain.getFmeRecord();
        this.fmePwadmin = this.domain.fmePwadmin;
        this.currentRevision = this.fmeRecord ? this.fmeRecord.fmeRev : "";
        this.fmeData.descriptionText = "";
        this.addApprovalGrp = false;
        this.fmeApprovalsGridData = [];
        this.fmeType = this.fmeData ? this.fmeData.fmeType : null;
        this.isStatusViewOnly = !this.domain.userHasEditAccess ? !this.domain.userHasEditAccess : false;
        this.fmeApprovalsGridConfig = this.getApprovalsGridConfig();

        if (this.fmeRecord) {
            this.loadFmeApprovalsGrid();
            this.initializeAttachmentBars();
            this.commentsAttachSettings.attachmentGrp = this.fmeRecord.attachGrpAppr;

            // TODO: Check locked by properly
            this.checkRecordLockStatus(this.fmeRecord.fmesn).then(data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
                        // TODO: Check proper validation
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.unlockFme(this.fmeRecord.fmesn);
                        });
                    } else if (data.isLocked && this.domain.lockedByOther) {
                        this.setScreenViewOnly(true);
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                            this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.unlockFme(this.fmeRecord.fmesn);
                            });
                        }
                    } else {
                        if (this.notificationService) {
                            this.notificationService.subscribe("FME" + this.fmeRecord.fmesn + this.userData.businessUnit, this);
                        }
                    }
                }
            });
        }

        if (this.fmeRecord && this.fmeRecord.fmesn > 0) {
            this.loadCommentMemoText();
            this.domain.setHeaderInfo(this.fmeRecord);
        }

        if (!this.fmeRecord || this.fmeRecord.fmeStatus != "WA") {
            this.domain.setProcessEnabled(false);
        } else {
            this.domain.setProcessEnabled(true);
        }

        this.applyMenuItemAccess();
    }

    applyMenuItemAccess() {
        if (!this.fmeRecord || this.fmeRecord.fmeStatus != "WA") {
            this.isStatusViewOnly = true;
        }
    }

    initializeAttachmentBars() {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "FME",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.updateCommentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "FME",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.commentsAttachSettings);
        this.setupAttachBars(this.updateCommentsAttachSettings);
    }

    getEditorConfigForComments(forUpdating) {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.readOnly = forUpdating ? 'false' : 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.fmeData.descriptionText',
            "readOnly": forUpdating ? 'false' : 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    loadCommentMemoText() {
        if (this.fmeRecord.approvalMtsn > 0) {
            let params = {
                "moduleType":   "FME",
                "rStatus":      "A",
                "mtsn":         this.fmeRecord.approvalMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.fmeApprovalsService.getMemo(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.fmeData.descriptionText = data.text;
                }
            });
        }
    }

    loadFmeApprovalsGrid() {
        let params = {
            "fmesn":        this.fmeRecord.fmesn,
            "businessUnit": this.userData.businessUnit,
        };
        this.fmeApprovalsService.getFmeApprovalsList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.fmeApprovalsGridData = data.fmeApprList ? data.fmeApprList : [];
            }
        });
    }

    addRequirement() {
        this.lockFme(this.fmeRecord.fmesn);
        this.findFormLoaded.reassign = true;
        setTimeout(() => { // Timeout will push the execution until find form is loaded in DOM
            this.addApprovalGrp = true;
            openPersonApprovalGroupModal(this, "FME_APPROVAL");
        }, 0);
    }

    approvalGroupFindFormGridClickCancel() {
        this.unlockFme(this.fmeRecord.fmesn);
    }

    getAsmntOrder() {
        let order = 0;
        this.fmeApprovalsGridData.forEach(item => {
            order = Math.max(order, item.asmntOrder);
        });
        return order ? ++order : order;
    }

    createFmeApprovalGroup(newApprovalGroupOrLoginId) {
        angular.element('#findAssigneeModel').modal('hide');
        let params = {
            "fmeAppr": {
                "fmeApprPk":    0,
                "fmesn":        this.fmeRecord.fmesn,
                "businessUnit": this.userData.businessUnit,
                "presp":        newApprovalGroupOrLoginId,
                "asmntOrder":   this.getAsmntOrder()
            },
            "businessUnit": this.userData.businessUnit
        };
        this.fmeApprovalsService.createOrUpdateFmeApproval(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.fmeApprovalsGridData = data.fmeApprList;
            }
            this.unlockFme(this.fmeRecord.fmesn);
        });
    }

    addCommentsAndAttach() {
        this.lockFme(this.fmeRecord.fmesn);
        this.previousDescriptionText = this.fmeData.descriptionText;
        this.previousAttachmentGrp = this.fmeRecord.attachGrpAppr;
        this.updateCommentsAttachSettings.attachmentGrp = this.fmeRecord.attachGrpAppr;
        angular.element('#approvalCommentsModal').modal('show');
    }

    saveCommentsAndAttach() {
        saveAttachmentBars([ this.updateCommentsAttachSettings ]).then(() => {
            if (this.updateCommentsAttachSettings.attachGrpAppr != this.previousAttachmentGrp || this.fmeData.descriptionText != this.previousDescriptionText) {
                let params = {
                    "fmesn":        this.fmeRecord.fmesn,
                    "commentsText": this.fmeData.descriptionText != this.previousDescriptionText ? this.fmeData.descriptionText : null,
                    "commentsMtsn": this.fmeRecord.approvalMtsn,
                    "attachGrp":    this.updateCommentsAttachSettings.attachmentGrp != this.previousAttachmentGrp ? this.updateCommentsAttachSettings.attachmentGrp : null,
                    "businessUnit": this.fmeRecord.businessUnit,
                };
                this.fmeApprovalsService.updateFmeApprovalCommentsAndAttach(params).then(data => {
                    this.setFmeRecordAndHeader(data.fmeRecord);
                    this.unlockFme(this.fmeRecord.fmesn);
                    this.commentsAttachSettings.attachmentGrp = this.fmeRecord.attachGrpAppr;
                    angular.element('#approvalCommentsModal').modal('hide');
                });
            }
        });
    }

    clearCommentsAndAttach() {
        cancelAttachmentBars([ this.updateCommentsAttachSettings ]).then(() => {
            this.fmeData.descriptionText = this.previousDescriptionText;
            this.unlockFme(this.fmeRecord.fmesn);
        });
    }

    getReassignTo() {
        let row = this.fmeApprovalsGridData.find(item => {
            if (item.presp != this.selectedRowData.presp && !item.datetimeAppr) {
                return item;
            }
        });
        return row ? row.presp : null;
    }

    changeApprovalOk() {
        if (this.isNullOrEmpty(this.ApprUserName) || this.isNullOrEmpty(this.ApprPassword)) {
            this.showMessageBox("ENTER_VALID_LOGIN_AND_PASSWORD_COMBINATION_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let params = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "FME"
            };
            this.fmeApprovalsService.validateApprovedGrp(params).then(data => {
                if (data.message) {
                    this.changeApprovalCancel();
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.isValid) {
                        angular.element('#changeApprovalModal').modal('hide');
                        this.warningMessage = this.getVariMessage("MARK_LINE_AS_APPROVED");
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                        this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.markAsApproved(true);
                            }
                        });
                    } else {
                        this.changeApprovalCancel();
                        this.showMessageBox("THIS_USER_IS_NOT_VALID", this.enums.MESSAGE_DIALOG_BOX.OK);
                        angular.element('#changeApprovalModal').modal('show');
                    }
                }
            });
        }
    }

    changeApprovalCancel() {
        angular.element('#changeApprovalModal').modal('hide');
        this.ApprUserName = null;
        this.ApprPassword = null;
    }

    setFmeRecordAndHeader(fmeRecord) {
        this.domain.fmeData.fmeRecord = fmeRecord;
        this.updateSelectedListRow(fmeRecord);
        this.setFmeDataInScreen(this.domain.fmeData);
        this.fmeRecord = fmeRecord;
    }

    markNotApplicable(yes) {
        if (this.selectedRowData.datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (!yes) {
            this.warningMessage = this.getVariMessage("MARK_NOT_APPLICABLE_WARN");
            this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
            this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.markNotApplicable(true);
                }
            });
        } else {
            this.lockFme(this.fmeRecord.fmesn);
            let reassignTo = this.getReassignTo();
            let params = {
                "fmeAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit,
                "reassignTo":   reassignTo
            };
            params.fmeAppr.approvalStatus = "N/A";
            this.fmeApprovalsService.createOrUpdateFmeApproval(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.unlockFme(this.fmeRecord.fmesn);
                } else {
                    this.fmeApprovalsGridData = data.fmeApprList;
                    if (data.fmeRecord) {
                        this.setFmeRecordAndHeader(data.fmeRecord);
                    }
                    if (!reassignTo) {
                        this.processToNextStatus();
                    } else {
                        this.unlockFme(this.fmeRecord.fmesn);
                    }
                }
            });
        }
    }

    markAsApproved(yes) {
        if (this.selectedRowData.datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (!yes) {
            let params = {
                "loginid":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "moduleName":         "FME"
            };
            this.fmeApprovalsService.validateApprovedGrp(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.isValid) {
                        this.warningMessage = this.getVariMessage("MARK_LINE_AS_APPROVED");
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                        this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.markAsApproved(true);
                            }
                        });
                    } else {
                        angular.element('#changeApprovalModal').modal('show');
                    }
                }
            });
        } else {
            this.lockFme(this.fmeRecord.fmesn);
            let reassignTo = this.getReassignTo();
            let params = {
                "fmeAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit,
                "reassignTo":   reassignTo
            };
            params.fmeAppr.approvalStatus = "ACC";
            this.fmeApprovalsService.createOrUpdateFmeApproval(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.unlockFme(this.fmeRecord.fmesn);
                } else {
                    this.fmeApprovalsGridData = data.fmeApprList;
                    if (data.fmeRecord) {
                        this.setFmeRecordAndHeader(data.fmeRecord);
                    }
                    if (!reassignTo) {
                        this.processToNextStatus();
                    } else {
                        this.unlockFme(this.fmeRecord.fmesn);
                    }
                }
            });
        }
    }

    markAsReject(yes) {
        if (this.selectedRowData.datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (!yes) {
            this.warningMessage = this.getVariMessage("MARK_LINE_AS_REJECT");
            this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
            this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.markAsReject(true);
                }
            });
        } else {
            this.lockFme(this.fmeRecord.fmesn);
            let params = {
                "fmeAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit
            };
            params.fmeAppr.approvalStatus = "REJ";
            this.fmeApprovalsService.createOrUpdateFmeApproval(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.fmeApprovalsGridData = data.fmeApprList;
                }
                this.unlockFme(this.fmeRecord.fmesn);
            });
        }
    }

    getApprovalsGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.fmeApprovalsService.getApprovalsGridColumns(this.vari[0], this.scope, this.$compile);
        gridConfig.columnAutoWidth = true;
        gridConfig.sorting = {
            "mode": this.fmePwadmin.alwApprGroupAdd == 'T' ? 'multiple' : 'none'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.fmeApprovalsGridData && this.fmeApprovalsGridData.length > 0) {
                let dataGrid =  e.component;
                if (dataGrid) {
                    let keys = dataGrid.getSelectedRowKeys();
                    if (keys.length == 0) {
                        dataGrid.selectRowsByIndexes(0);
                        this.selectedRowData = dataGrid.getSelectedRowsData(0)[0];
                    }
                }
                if (this.fmePwadmin.alwApprGroupAdd == "T" && !this.fmeData.recordAlreadyLocked) {
                    this.initDragging(e.element, this);
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.selectedRowData = e.component.getSelectedRowsData()[0];
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedRowData = e.data;
            }
        };
        gridConfig.onRowPrepared = (e) => {
            if (e.rowType != 'data') {
                return;
            }
            e.rowElement.addClass('myRow').data('keyValue', e.key);
        };
        gridConfig.hoverStateEnabled = true;
        gridConfig.stateStoring = initGridStateStoring(this, this.fmeApprovalsGridContainer, this.fmeApprovalsGridGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.fmeApprovalsGridContainer, this.fmeApprovalsGridGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;
    }

    initDragging($gridElement, self) {
        $gridElement.find('.myRow').draggable({
            "cursor": "move",
            "helper": 'clone',
            "start":  function (event, ui) {
                let $originalRow = $(this),
                    $clonedRow = ui.helper;
                let $originalRowCells = $originalRow.children(),
                    $clonedRowCells = $clonedRow.children();
                for (let i = 0; i < $originalRowCells.length; i++) {
                    $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
                }
                $clonedRow.width($originalRow.width()).addClass('drag-helper');
            }
        });
        $gridElement.find('.myRow').droppable({
            "drop": function (event, ui) {
                let draggingRowKey = ui.draggable.data("keyValue");
                let targetRowKey = $(event.target).data("keyValue");
                if ((draggingRowKey.revision == self.currentRevision) && (targetRowKey.revision == self.currentRevision)) {
                    let draggingIndex = self.fmeApprovalsGridData.indexOf(draggingRowKey);
                    let targetIndex = self.fmeApprovalsGridData.indexOf(targetRowKey);
                    let draggingSequence = draggingRowKey.asmntOrder;
                    let targetSequence = targetRowKey.asmntOrder;
                    let draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                    let moveTo = angular.copy(self.fmeApprovalsGridData[targetIndex]);
                    for (let dataIndex = 0; dataIndex < self.fmeApprovalsGridData.length; dataIndex++) {
                        if ((self.fmeApprovalsGridData[dataIndex].asmntOrder > Math.min(targetSequence, draggingSequence)) &&
                                (self.fmeApprovalsGridData[dataIndex].asmntOrder < Math.max(targetSequence, draggingSequence))) {
                            self.fmeApprovalsGridData[dataIndex].asmntOrder += draggingDirection;
                        }
                    }
                    self.fmeApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
                    self.fmeApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
                    $gridElement.dxDataGrid("instance").refresh();
                    $gridElement.dxDataGrid("instance").repaint();
                    self.saveSortedApprovals();
                }
            }
        });
    }

    saveSortedApprovals() {
        let params = {
            "fmesn":        this.fmeRecord.fmesn,
            "fmeApprList":  this.fmeApprovalsGridData,
            "businessUnit": this.userData.businessUnit
        };
        this.fmeApprovalsService.saveApprovalList(params).then(data => {
            if (data.messsage) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.fmeApprovalsGridData = data.fmeApprList;
            }
        });
    }
}

export default FmeApprovalsController;