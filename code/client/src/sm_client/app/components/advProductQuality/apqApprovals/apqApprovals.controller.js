// LINT_TAG AA057D8ECA5545D87EDA44737572FE28513CB6196A08FD8373C5F32ED483ADB6
'use strict';

import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import AdvProductQualityController from '../advProductQuality.controller';

class ApqApprovalsController extends AdvProductQualityController {
    constructor(apqApprovalsService, advProductQualityDomain, dataService, $state, $stateParams, $q, $scope, $compile, $timeout, advProductQualityService, messageDialogBoxService, notificationService) {
        super('apqApproval', dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.$compile = $compile;
        this.apqApprovalsService = apqApprovalsService;
        this.apqApprovalsGridContainer = this.enums.APQ_APPROVALS_GRID_CONTAINER;
        this.apqApprovalsGridGenericName = this.enums.APQ_APPROVALS_GRID_GENERIC_NAME;
        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "apqList tip:logout" );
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

        this.scope.$on(this.BROADCAST_MESSAGES.APQ_RECORD_CHANGED, () => {
            self.activate();
        });
        this.domain.currentTab = this.name;
    }

    activate() {
        this.apqData = this.domain.getApqData();
        this.apqRecord = this.domain.getApqRecord();
        this.apqPwadmin = this.domain.apqPwadmin;
        this.currentRevision = this.apqRecord ? this.apqRecord.apqRev : "";
        this.apqData.descriptionText = "";
        this.addApprovalGrp = false;
        this.apqApprovalsGridData = [];
        this.apqType = this.apqData ? this.apqData.apqType : null;
        this.isStatusViewOnly = !this.domain.userHasEditAccess ? !this.domain.userHasEditAccess : false;
        this.apqApprovalsGridConfig = this.getApprovalsGridConfig();

        if (this.apqRecord) {
            this.loadApqApprovalsGrid();
            this.initializeAttachmentBars();
            this.commentsAttachSettings.attachmentGrp = this.apqRecord.attachGrpAppr;

            // TODO: Check locked by properly
            this.checkRecordLockStatus(this.apqRecord.apqsn).then(data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
                        // TODO: Check proper validation
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.unlockApq(this.apqRecord.apqsn);
                        });
                    } else if (data.isLocked && this.domain.lockedByOther) {
                        this.setScreenViewOnly(true);
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                            this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.unlockApq(this.apqRecord.apqsn);
                            });
                        }
                    } else {
                        if (this.notificationService) {
                            this.notificationService.subscribe("APQ" + this.apqRecord.apqsn + this.userData.businessUnit, this);
                        }
                    }
                }
            });
        }

        if (this.apqRecord && this.apqRecord.apqsn > 0) {
            this.loadCommentMemoText();
            this.domain.setHeaderInfo(this.apqRecord);
        }

        if (!this.apqRecord || this.apqRecord.apqStatus != "WA") {
            this.domain.setProcessEnabled(false);
        } else {
            this.domain.setProcessEnabled(true);
        }

        this.applyMenuItemAccess();
    }

    applyMenuItemAccess() {
        if (!this.apqRecord || this.apqRecord.apqStatus != "WA") {
            this.isStatusViewOnly = true;
        }
    }

    initializeAttachmentBars() {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "APQ",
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
            "moduleType":          "APQ",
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
            "value":    'vm.apqData.descriptionText',
            "readOnly": forUpdating ? 'false' : 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    loadCommentMemoText() {
        if (this.apqRecord.approvalMtsn > 0) {
            let params = {
                "moduleType":   "APQ",
                "rStatus":      "A",
                "mtsn":         this.apqRecord.approvalMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.apqApprovalsService.getMemo(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.apqData.descriptionText = data.text;
                }
            });
        }
    }

    loadApqApprovalsGrid() {
        let params = {
            "apqsn":        this.apqRecord.apqsn,
            "businessUnit": this.userData.businessUnit,
        };
        this.apqApprovalsService.getApqApprovalsList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqApprovalsGridData = data.apqApprList ? data.apqApprList : [];
            }
        });
    }

    addRequirement() {
        this.lockApq(this.apqRecord.apqsn);
        this.findFormLoaded.reassign = true;
        setTimeout(() => { // Timeout will push the execution until find form is loaded in DOM
            this.addApprovalGrp = true;
            openPersonApprovalGroupModal(this, "APQ_APPROVAL");
        }, 0);
    }

    approvalGroupFindFormGridClickCancel() {
        this.unlockApq(this.apqRecord.apqsn);
    }

    getAsmntOrder() {
        let order = 0;
        this.apqApprovalsGridData.forEach(item => {
            order = Math.max(order, item.asmntOrder);
        });
        return order ? ++order : order;
    }

    createApqApprovalGroup(newApprovalGroupOrLoginId) {
        angular.element('#findAssigneeModel').modal('hide');
        let params = {
            "apqAppr": {
                "apqApprPk":    0,
                "apqsn":        this.apqRecord.apqsn,
                "businessUnit": this.userData.businessUnit,
                "presp":        newApprovalGroupOrLoginId,
                "asmntOrder":   this.getAsmntOrder()
            },
            "businessUnit": this.userData.businessUnit
        };
        this.apqApprovalsService.createOrUpdateApqApproval(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqApprovalsGridData = data.apqApprList;
            }
            this.unlockApq(this.apqRecord.apqsn);
        });
    }

    addCommentsAndAttach() {
        this.lockApq(this.apqRecord.apqsn);
        this.previousDescriptionText = this.apqData.descriptionText;
        this.previousAttachmentGrp = this.apqRecord.attachGrpAppr;
        this.updateCommentsAttachSettings.attachmentGrp = this.apqRecord.attachGrpAppr;
        angular.element('#approvalCommentsModal').modal('show');
    }

    saveCommentsAndAttach() {
        saveAttachmentBars([ this.updateCommentsAttachSettings ]).then(() => {
            if (this.updateCommentsAttachSettings.attachGrpAppr != this.previousAttachmentGrp || this.apqData.descriptionText != this.previousDescriptionText) {
                let params = {
                    "apqsn":        this.apqRecord.apqsn,
                    "commentsText": this.apqData.descriptionText != this.previousDescriptionText ? this.apqData.descriptionText : null,
                    "commentsMtsn": this.apqRecord.approvalMtsn,
                    "attachGrp":    this.updateCommentsAttachSettings.attachmentGrp != this.previousAttachmentGrp ? this.updateCommentsAttachSettings.attachmentGrp : null,
                    "businessUnit": this.apqRecord.businessUnit,
                };
                this.apqApprovalsService.updateApqApprovalCommentsAndAttach(params).then(data => {
                    this.setApqRecordAndHeader(data.apqRecord);
                    this.unlockApq(this.apqRecord.apqsn);
                    this.commentsAttachSettings.attachmentGrp = this.apqRecord.attachGrpAppr;
                    angular.element('#approvalCommentsModal').modal('hide');
                });
            }
        });
    }

    clearCommentsAndAttach() {
        cancelAttachmentBars([ this.updateCommentsAttachSettings ]).then(() => {
            this.apqData.descriptionText = this.previousDescriptionText;
            this.unlockApq(this.apqRecord.apqsn);
        });
    }

    getReassignTo() {
        let row = this.apqApprovalsGridData.find(item => {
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
                "moduleName":         "APQ"
            };
            this.apqApprovalsService.validateApprovedGrp(params).then(data => {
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

    setApqRecordAndHeader(apqRecord) {
        this.domain.apqData.apqRecord = apqRecord;
        this.updateSelectedListRow(apqRecord);
        this.setApqDataInScreen(this.domain.apqData);
        this.apqRecord = apqRecord;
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
            this.lockApq(this.apqRecord.apqsn);
            let reassignTo = this.getReassignTo();
            let params = {
                "apqAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit,
                "reassignTo":   reassignTo
            };
            params.apqAppr.approvalStatus = "N/A";
            this.apqApprovalsService.createOrUpdateApqApproval(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.unlockApq(this.apqRecord.apqsn);
                } else {
                    this.apqApprovalsGridData = data.apqApprList;
                    if (data.apqRecord) {
                        this.setApqRecordAndHeader(data.apqRecord);
                    }
                    if (!reassignTo) {
                        this.processToNextStatus();
                    } else {
                        this.unlockApq(this.apqRecord.apqsn);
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
                "moduleName":         "APQ"
            };
            this.apqApprovalsService.validateApprovedGrp(params).then(data => {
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
            this.lockApq(this.apqRecord.apqsn);
            let reassignTo = this.getReassignTo();
            let params = {
                "apqAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit,
                "reassignTo":   reassignTo
            };
            params.apqAppr.approvalStatus = "ACC";
            this.apqApprovalsService.createOrUpdateApqApproval(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.unlockApq(this.apqRecord.apqsn);
                } else {
                    this.apqApprovalsGridData = data.apqApprList;
                    if (data.apqRecord) {
                        this.setApqRecordAndHeader(data.apqRecord);
                    }
                    if (!reassignTo) {
                        this.processToNextStatus();
                    } else {
                        this.unlockApq(this.apqRecord.apqsn);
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
            this.lockApq(this.apqRecord.apqsn);
            let params = {
                "apqAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit
            };
            params.apqAppr.approvalStatus = "REJ";
            this.apqApprovalsService.createOrUpdateApqApproval(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.apqApprovalsGridData = data.apqApprList;
                }
                this.unlockApq(this.apqRecord.apqsn);
            });
        }
    }

    getApprovalsGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.apqApprovalsService.getApprovalsGridColumns(this.vari[0], this.scope, this.$compile);
        gridConfig.columnAutoWidth = true;
        gridConfig.sorting = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.apqApprovalsGridData && this.apqApprovalsGridData.length > 0) {
                let dataGrid =  e.component;
                if (dataGrid) {
                    let keys = dataGrid.getSelectedRowKeys();
                    if (keys.length == 0) {
                        dataGrid.selectRowsByIndexes(0);
                        this.selectedRowData = dataGrid.getSelectedRowsData(0)[0];
                    }
                }
                if (this.apqPwadmin.alwApprGroupAdd == "T" && !this.apqData.recordAlreadyLocked) {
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
        gridConfig.stateStoring = initGridStateStoring(this, this.apqApprovalsGridContainer, this.apqApprovalsGridGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.apqApprovalsGridContainer, this.apqApprovalsGridGenericName, this.gridConfigList, this.vari[0]);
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
                    let draggingIndex = self.apqApprovalsGridData.indexOf(draggingRowKey);
                    let targetIndex = self.apqApprovalsGridData.indexOf(targetRowKey);
                    let draggingSequence = draggingRowKey.asmntOrder;
                    let targetSequence = targetRowKey.asmntOrder;
                    let draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                    let moveTo = angular.copy(self.apqApprovalsGridData[targetIndex]);
                    for (let dataIndex = 0; dataIndex < self.apqApprovalsGridData.length; dataIndex++) {
                        if ((self.apqApprovalsGridData[dataIndex].asmntOrder > Math.min(targetSequence, draggingSequence)) &&
                                (self.apqApprovalsGridData[dataIndex].asmntOrder < Math.max(targetSequence, draggingSequence))) {
                            self.apqApprovalsGridData[dataIndex].asmntOrder += draggingDirection;
                        }
                    }
                    self.apqApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
                    self.apqApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
                    $gridElement.dxDataGrid("instance").refresh();
                    $gridElement.dxDataGrid("instance").repaint();
                    self.saveSortedApprovals();
                }
            }
        });
    }

    saveSortedApprovals() {
        let params = {
            "apqsn":        this.apqRecord.apqsn,
            "apqApprList":  this.apqApprovalsGridData,
            "businessUnit": this.userData.businessUnit
        };
        this.apqApprovalsService.saveApprovalList(params).then(data => {
            if (data.messsage) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqApprovalsGridData = data.apqApprList;
            }
        });
    }
}

export default ApqApprovalsController;