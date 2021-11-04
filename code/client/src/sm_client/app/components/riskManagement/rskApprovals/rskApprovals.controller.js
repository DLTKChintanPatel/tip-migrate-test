// LINT_TAG 4B706CF5D9FFA0207117342F291906B390CE41B670CD4724CAC3FCB9E055BCE0
'use strict';

import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import RiskManagementController from '../riskManagement.controller';

class RskApprovalsController extends RiskManagementController {
    constructor(rskApprovalsService, riskManagementDomain, dataService, $state, $stateParams, $q, $scope, $compile, $timeout, riskManagementService, messageDialogBoxService, notificationService) {
        super('rskApproval', dataService, riskManagementDomain, riskManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.$compile = $compile;
        this.rskApprovalsService = rskApprovalsService;
        this.rskApprovalsGridContainer = this.enums.RSK_APPROVALS_GRID_CONTAINER;
        this.rskApprovalsGridGenericName = this.enums.RSK_APPROVALS_GRID_GENERIC_NAME;
        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "rskList tip:logout" );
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

        this.scope.$on(this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED, () => {
            self.activate();
        });
        this.domain.currentTab = this.name;
    }

    activate() {
        this.rskData = this.domain.getRskData();
        this.rskRecord = this.domain.getRskRecord();
        this.rskPwadmin = this.domain.rskPwadmin;
        this.currentRevision = this.rskRecord ? this.rskRecord.rskRev : "";
        this.rskData.descriptionText = "";
        this.addApprovalGrp = false;
        this.rskApprovalsGridData = [];
        this.rskType = this.rskData ? this.rskData.rskType : null;
        this.isStatusViewOnly = !this.domain.userHasEditAccess ? !this.domain.userHasEditAccess : false;
        this.rskApprovalsGridConfig = this.getApprovalsGridConfig();

        if (this.rskRecord) {
            this.loadRskApprovalsGrid();
            this.initializeAttachmentBars();
            this.commentsAttachSettings.attachmentGrp = this.rskRecord.attachGrpAppr;

            // TODO: Check locked by properly
            this.checkRecordLockStatus(this.rskRecord.rsksn).then(data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
                        // TODO: Check proper validation
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.unlockRsk(this.rskRecord.rsksn);
                        });
                    } else if (data.isLocked && this.domain.lockedByOther) {
                        this.setScreenViewOnly(true);
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                            this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.unlockRsk(this.rskRecord.rsksn);
                            });
                        }
                    } else {
                        if (this.notificationService) {
                            this.notificationService.subscribe("RSK" + this.rskRecord.rsksn + this.userData.businessUnit, this);
                        }
                    }
                }
            });
        }

        if (this.rskRecord && this.rskRecord.rsksn > 0) {
            this.loadCommentMemoText();
            this.domain.setHeaderInfo(this.rskRecord);
        }

        if (!this.rskRecord || this.rskRecord.rskStatus != "WA") {
            this.domain.setProcessEnabled(false);
        } else {
            this.domain.setProcessEnabled(true);
        }

        this.applyMenuItemAccess();
    }

    applyMenuItemAccess() {
        if (!this.rskRecord || this.rskRecord.rskStatus != "WA") {
            this.isStatusViewOnly = true;
        }
    }

    initializeAttachmentBars() {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "RSK",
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
            "moduleType":          "RSK",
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
            "value":    'vm.rskData.descriptionText',
            "readOnly": forUpdating ? 'false' : 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    loadCommentMemoText() {
        if (this.rskRecord.approvalMtsn > 0) {
            let params = {
                "moduleType":   "RSK",
                "rStatus":      "A",
                "mtsn":         this.rskRecord.approvalMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.rskApprovalsService.getMemo(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.rskData.descriptionText = data.text;
                }
            });
        }
    }

    loadRskApprovalsGrid() {
        let params = {
            "rsksn":        this.rskRecord.rsksn,
            "businessUnit": this.userData.businessUnit,
        };
        this.rskApprovalsService.getRskApprovalsList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.rskApprovalsGridData = data.rskApprList ? data.rskApprList : [];
            }
        });
    }

    addRequirement() {
        this.lockRsk(this.rskRecord.rsksn);
        this.findFormLoaded.reassign = true;
        setTimeout(() => { // Timeout will push the execution until find form is loaded in DOM
            this.addApprovalGrp = true;
            openPersonApprovalGroupModal(this, "RSK_APPROVAL");
        }, 0);
    }

    approvalGroupFindFormGridClickCancel() {
        this.unlockRsk(this.rskRecord.rsksn);
    }

    createRskApprovalGroup(newApprovalGroupOrLoginId) {
        angular.element('#findAssigneeModel').modal('hide');
        let params = {
            "rskAppr": {
                "rskApprPk":    0,
                "rsksn":        this.rskRecord.rsksn,
                "businessUnit": this.userData.businessUnit,
                "presp":        newApprovalGroupOrLoginId,
                "asmntOrder":   1
            },
            "businessUnit": this.userData.businessUnit
        };
        this.rskApprovalsService.createOrUpdateRskApproval(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.rskApprovalsGridData = data.rskApprList;
                this.selectNextApprovalRecord(newApprovalGroupOrLoginId);
            }
            this.unlockRsk(this.rskRecord.rsksn);
        });
    }

    addCommentsAndAttach() {
        this.lockRsk(this.rskRecord.rsksn);
        this.previousDescriptionText = this.rskData.descriptionText;
        this.previousAttachmentGrp = this.rskRecord.attachGrpAppr;
        this.updateCommentsAttachSettings.attachmentGrp = this.rskRecord.attachGrpAppr;
        angular.element('#approvalCommentsModal').modal('show');
    }

    saveCommentsAndAttach() {
        if (this.updateCommentsAttachSettings.attachGrpAppr != this.previousAttachmentGrp || this.rskData.descriptionText != this.previousDescriptionText) {
            let params = {
                "rsksn":        this.rskRecord.rsksn,
                "commentsText": this.rskData.descriptionText != this.previousDescriptionText ? this.rskData.descriptionText : null,
                "commentsMtsn": this.rskRecord.approvalMtsn,
                "attachGrp":    this.updateCommentsAttachSettings.attachmentGrp != this.previousAttachmentGrp ? this.updateCommentsAttachSettings.attachmentGrp : null,
                "businessUnit": this.rskRecord.businessUnit,
            };
            this.rskApprovalsService.updateRskApprovalCommentsAndAttach(params).then(data => {
                this.setRskRecordAndHeader(data.rskRecord);
                this.unlockRsk(this.rskRecord.rsksn);
                this.commentsAttachSettings.attachmentGrp = this.rskRecord.attachGrpAppr;
                angular.element('#approvalCommentsModal').modal('hide');
            });
        }
    }

    clearCommentsAndAttach() {
        this.rskData.descriptionText = this.previousDescriptionText;
        this.unlockRsk(this.rskRecord.rsksn);
    }

    getReassignTo() {
        let row = this.rskApprovalsGridData.find(item => {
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
                "moduleName":         "RSK"
            };
            this.rskApprovalsService.validateApprovedGrp(params).then(data => {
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

    setRskRecordAndHeader(rskRecord) {
        this.domain.rskData.rskRecord = rskRecord;
        this.updateSelectedListRow(rskRecord);
        this.setRskDataInScreen(this.domain.rskData);
        this.rskRecord = rskRecord;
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
            this.lockRsk(this.rskRecord.rsksn);
            let reassignTo = this.getReassignTo();
            let params = {
                "rskAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit,
                "reassignTo":   reassignTo
            };
            params.rskAppr.approvalStatus = "N/A";
            this.rskApprovalsService.createOrUpdateRskApproval(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.unlockRsk(this.rskRecord.rsksn);
                } else {
                    this.rskApprovalsGridData = data.rskApprList;
                    if (data.rskRecord) {
                        this.setRskRecordAndHeader(data.rskRecord);
                    }
                    if (!reassignTo) {
                        this.processToNextStatus();
                    } else {
                        this.unlockRsk(this.rskRecord.rsksn);
                        this.selectNextApprovalRecord(reassignTo);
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
                "moduleName":         "RSK"
            };
            this.rskApprovalsService.validateApprovedGrp(params).then(data => {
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
            this.lockRsk(this.rskRecord.rsksn);
            let reassignTo = this.getReassignTo();
            let params = {
                "rskAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit,
                "reassignTo":   reassignTo
            };
            params.rskAppr.approvalStatus = "ACC";
            this.rskApprovalsService.createOrUpdateRskApproval(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.unlockRsk(this.rskRecord.rsksn);
                } else {
                    this.rskApprovalsGridData = data.rskApprList;
                    if (data.rskRecord) {
                        this.setRskRecordAndHeader(data.rskRecord);
                    }
                    if (!reassignTo) {
                        this.processToNextStatus();
                    } else {
                        this.unlockRsk(this.rskRecord.rsksn);
                        this.selectNextApprovalRecord(reassignTo);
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
            this.lockRsk(this.rskRecord.rsksn);
            let params = {
                "rskAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit
            };
            params.rskAppr.approvalStatus = "REJ";
            this.rskApprovalsService.createOrUpdateRskApproval(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.rskApprovalsGridData = data.rskApprList;
                }
                this.unlockRsk(this.rskRecord.rsksn);
            });
        }
    }

    getApprovalsGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.rskApprovalsService.getApprovalsGridColumns(this.vari[0], this.scope, this.$compile);
        gridConfig.columnAutoWidth = true;
        gridConfig.sorting = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.rskApprovalsGridData && this.rskApprovalsGridData.length > 0) {
                let dataGrid =  e.component;
                if (dataGrid) {
                    let keys = dataGrid.getSelectedRowKeys();
                    if (keys.length == 0) {
                        dataGrid.selectRowsByIndexes(0);
                        this.selectedRowData = dataGrid.getSelectedRowsData(0)[0];
                    }
                }
                if (this.rskPwadmin.alwApprGroupAdd == "T" && !this.rskData.recordAlreadyLocked) {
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
        gridConfig.stateStoring = initGridStateStoring(this, this.rskApprovalsGridContainer, this.rskApprovalsGridGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.rskApprovalsGridContainer, this.rskApprovalsGridGenericName, this.gridConfigList, this.vari[0]);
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
                    let draggingIndex = self.rskApprovalsGridData.indexOf(draggingRowKey);
                    let targetIndex = self.rskApprovalsGridData.indexOf(targetRowKey);
                    let draggingSequence = draggingRowKey.asmntOrder;
                    let targetSequence = targetRowKey.asmntOrder;
                    let draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                    let moveTo = angular.copy(self.rskApprovalsGridData[targetIndex]);
                    for (let dataIndex = 0; dataIndex < self.rskApprovalsGridData.length; dataIndex++) {
                        if ((self.rskApprovalsGridData[dataIndex].asmntOrder > Math.min(targetSequence, draggingSequence)) &&
                                (self.rskApprovalsGridData[dataIndex].asmntOrder < Math.max(targetSequence, draggingSequence))) {
                            self.rskApprovalsGridData[dataIndex].asmntOrder += draggingDirection;
                        }
                    }
                    self.rskApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
                    self.rskApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
                    $gridElement.dxDataGrid("instance").refresh();
                    $gridElement.dxDataGrid("instance").repaint();
                    self.saveSortedApprovals();
                }
            }
        });
    }

    saveSortedApprovals() {
        let params = {
            "rsksn":        this.rskRecord.rsksn,
            "rskApprList":  this.rskApprovalsGridData,
            "businessUnit": this.userData.businessUnit
        };
        this.rskApprovalsService.saveRskApprovalList(params).then(data => {
            if (data.messsage) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.rskApprovalsGridData = data.rskApprList;
            }
        });
    }

    selectNextApprovalRecord(reassignTo) {
        let approvalRecord = this.rskApprovalsGridData.find(record => record.presp == reassignTo && !record.datetimeAppr);
        let dataGrid = getGridInstance(this.rskApprovalsGridContainer);
        if (approvalRecord && dataGrid) {
            dataGrid.selectRows(approvalRecord, false);
        }
    }
}

export default RskApprovalsController;