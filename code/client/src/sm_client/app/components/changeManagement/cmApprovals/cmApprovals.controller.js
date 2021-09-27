// LINT_TAG AA057D8ECA5545D87EDA44737572FE28513CB6196A08FD8373C5F32ED483ADB6
'use strict';

import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
// import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
// import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import ChangeMangementController from '../changeManagement.controller';

class CmApprovalsController extends ChangeMangementController {
    constructor(cmApprovalsService, changeManagementDomain, dataService, $state, $stateParams, $q, $scope, $compile, $timeout, changeManagementService, messageDialogBoxService, notificationService) {
        super('cmApproval', dataService, changeManagementDomain, changeManagementService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);
        this.$compile = $compile;
        this.cmApprovalsService = cmApprovalsService;
        this.cmApprovalsGridContainer = this.enums.CM_APPROVALS_GRID_CONTAINER;
        this.cmApprovalsGridGenericName = this.enums.CM_APPROVALS_GRID_GENERIC_NAME;
        let self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "cmList tip:logout" );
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

        this.scope.$on(this.BROADCAST_MESSAGES.CM_RECORD_CHANGED, () => {
            self.activate();
        });
        this.domain.currentTab = this.name;
    }

    activate() {
        this.cmData = this.domain.getCmData();
        this.cmRecord = this.domain.getCmRecord();
        this.cmPwadmin = this.domain.cmPwadmin;
        this.currentRevision = this.cmRecord ? this.cmRecord.cmRev : "";
        this.cmData.descriptionText = "";
        this.addApprovalGrp = false;
        this.cmApprovalsGridData = [];
        this.cmType = this.cmData ? this.cmData.cmType : null;
        this.isStatusViewOnly = !this.domain.userHasEditAccess || !this.cmRecord || this.cmRecord.cmStatus != "WA";
        this.cmApprovalsGridConfig = this.getApprovalsGridConfig();

        if (this.cmRecord) {
            this.loadCmApprovalsGrid();
            this.initializeAttachmentBars();
            this.commentsAttachSettings.attachmentGrp = this.cmRecord.attachGrpAppr;

            
            this.checkRecordLockStatus(this.cmRecord.cmsn).then(data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.unlockCm(this.cmRecord.cmsn);
                        });
                    } else if (data.isLocked && this.domain.lockedByOther) {
                        this.setScreenViewOnly(true);
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                            this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.unlockCm(this.cmRecord.cmsn);
                            });
                        }
                    } else {
                        if (this.notificationService) {
                            this.notificationService.subscribe("CM" + this.cmRecord.cmsn + this.userData.businessUnit, this);
                        }
                    }
                }
            });
        }

        if (this.cmRecord && this.cmRecord.cmsn > 0) {
            this.loadCommentMemoText();
            this.domain.setHeaderInfo(this.cmRecord);
        }
    }

    initializeAttachmentBars() {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          this.domain.CHANAGE_MANAGEMENT_ENUMS.ModuleShortName,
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
            "moduleType":          this.domain.CHANAGE_MANAGEMENT_ENUMS.ModuleShortName,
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
            "value":    'vm.cmData.descriptionText',
            "readOnly": forUpdating ? 'false' : 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    loadCommentMemoText() {
        if (this.cmRecord.approvalMtsn > 0) {
            let params = {
                "moduleType":   this.domain.CHANAGE_MANAGEMENT_ENUMS.ModuleShortName,
                "rStatus":      "A",
                "mtsn":         this.cmRecord.approvalMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.cmApprovalsService.getMemo(params).then(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.cmData.descriptionText = data.text;
                }
            });
        }
    }

    loadCmApprovalsGrid() {
        let params = {
            "cmsn":        this.cmRecord.cmsn,
            "businessUnit": this.userData.businessUnit,
        };
        this.cmApprovalsService.getCmApprovalsList(params).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.cmApprovalsGridData = data.cmApprList ? data.cmApprList : [];
            }
        });
    }

    addRequirement() {
        // this.lockCm(this.cmRecord.cmsn);
        // this.findFormLoaded.reassign = true;
        // setTimeout(() => { // Timeout will push the execution until find form is loaded in DOM
        //     this.addApprovalGrp = true;
        //     openPersonApprovalGroupModal(this, "CM_APPROVAL");
        // }, 0);
    }

    approvalGroupFindFormGridClickCancel() {
        this.unlockCm(this.cmRecord.cmsn);
    }

    getAsmntOrder() {
        // let order = 0;
        // this.cmApprovalsGridData.forEach(item => {
        //     order = Math.max(order, item.asmntOrder);
        // });
        // return order ? ++order : order;
    }

    createCmApprovalGroup(newApprovalGroupOrLoginId) {
        // angular.element('#findAssigneeModel').modal('hide');
        // let params = {
        //     "cmAppr": {
        //         "cmApprPk":    0,
        //         "cmsn":        this.cmRecord.cmsn,
        //         "businessUnit": this.userData.businessUnit,
        //         "presp":        newApprovalGroupOrLoginId,
        //         "asmntOrder":   this.getAsmntOrder()
        //     },
        //     "businessUnit": this.userData.businessUnit
        // };
        // this.cmApprovalsService.createOrUpdateCmApproval(params).then(data => {
        //     if (data.message) {
        //         this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     } else {
        //         this.cmApprovalsGridData = data.cmApprList;
        //     }
        //     this.unlockCm(this.cmRecord.cmsn);
        // });
    }

    addCommentsAndAttach() {
        // this.lockCm(this.cmRecord.cmsn);
        // this.previousDescriptionText = this.cmData.descriptionText;
        // this.previousAttachmentGrp = this.cmRecord.attachGrpAppr;
        // this.updateCommentsAttachSettings.attachmentGrp = this.cmRecord.attachGrpAppr;
        // angular.element('#approvalCommentsModal').modal('show');
    }

    saveCommentsAndAttach() {
        // saveAttachmentBars([ this.updateCommentsAttachSettings ]).then(() => {
        //     if (this.updateCommentsAttachSettings.attachGrpAppr != this.previousAttachmentGrp || this.cmData.descriptionText != this.previousDescriptionText) {
        //         let params = {
        //             "cmsn":        this.cmRecord.cmsn,
        //             "commentsText": this.cmData.descriptionText != this.previousDescriptionText ? this.cmData.descriptionText : null,
        //             "commentsMtsn": this.cmRecord.approvalMtsn,
        //             "attachGrp":    this.updateCommentsAttachSettings.attachmentGrp != this.previousAttachmentGrp ? this.updateCommentsAttachSettings.attachmentGrp : null,
        //             "businessUnit": this.cmRecord.businessUnit,
        //         };
        //         this.cmApprovalsService.updateCmApprovalCommentsAndAttach(params).then(data => {
        //             this.setCmRecordAndHeader(data.cmRecord);
        //             this.unlockCm(this.cmRecord.cmsn);
        //             this.commentsAttachSettings.attachmentGrp = this.cmRecord.attachGrpAppr;
        //             angular.element('#approvalCommentsModal').modal('hide');
        //         });
        //     }
        // });
    }

    clearCommentsAndAttach() {
        // cancelAttachmentBars([ this.updateCommentsAttachSettings ]).then(() => {
        //     this.cmData.descriptionText = this.previousDescriptionText;
        //     this.unlockCm(this.cmRecord.cmsn);
        // });
    }

    getReassignTo() {
        // let row = this.cmApprovalsGridData.find(item => {
        //     if (item.presp != this.selectedRowData.presp && !item.datetimeAppr) {
        //         return item;
        //     }
        // });
        // return row ? row.presp : null;
    }

    changeApprovalOk() {
        // if (this.isNullOrEmpty(this.ApprUserName) || this.isNullOrEmpty(this.ApprPassword)) {
        //     this.showMessageBox("ENTER_VALID_LOGIN_AND_PASSWORD_COMBINATION_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK);
        // } else {
        //     let params = {
        //         "loginid":            this.ApprUserName,
        //         "passwd":             this.ApprPassword,
        //         "businessUnit":       this.userData.businessUnit,
        //         "responsibleForAppr": this.selectedRowData.presp,
        //         "userChanged":        true,
        //         "moduleName":         "CM"
        //     };
        //     this.cmApprovalsService.validateApprovedGrp(params).then(data => {
        //         if (data.message) {
        //             this.changeApprovalCancel();
        //             this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        //         } else {
        //             if (data.isValid) {
        //                 angular.element('#changeApprovalModal').modal('hide');
        //                 this.warningMessage = this.getVariMessage("MARK_LINE_AS_APPROVED");
        //                 this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
        //                 this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
        //                     if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
        //                         this.markAsApproved(true);
        //                     }
        //                 });
        //             } else {
        //                 this.changeApprovalCancel();
        //                 this.showMessageBox("THIS_USER_IS_NOT_VALID", this.enums.MESSAGE_DIALOG_BOX.OK);
        //                 angular.element('#changeApprovalModal').modal('show');
        //             }
        //         }
        //     });
        // }
    }

    changeApprovalCancel() {
        // angular.element('#changeApprovalModal').modal('hide');
        // this.ApprUserName = null;
        // this.ApprPassword = null;
    }

    setCmRecordAndHeader(cmRecord) {
        this.domain.cmData.cmRecord = cmRecord;
        this.updateSelectedListRow(cmRecord);
        this.setCmDataInScreen(this.domain.cmData);
        this.cmRecord = cmRecord;
    }

    markNotApplicable(yes) {
        // if (this.selectedRowData.datetimeAppr) {
        //     this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", this.enums.MESSAGE_DIALOG_BOX.OK);
        // } else if (!yes) {
        //     this.warningMessage = this.getVariMessage("MARK_NOT_APPLICABLE_WARN");
        //     this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
        //     this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
        //         if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
        //             this.markNotApplicable(true);
        //         }
        //     });
        // } else {
        //     this.lockCm(this.cmRecord.cmsn);
        //     let reassignTo = this.getReassignTo();
        //     let params = {
        //         "cmAppr":      this.selectedRowData,
        //         "businessUnit": this.userData.businessUnit,
        //         "reassignTo":   reassignTo
        //     };
        //     params.cmAppr.approvalStatus = "N/A";
        //     this.cmApprovalsService.createOrUpdateCmApproval(params).then(data => {
        //         if (data.message) {
        //             this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        //             this.unlockCm(this.cmRecord.cmsn);
        //         } else {
        //             this.cmApprovalsGridData = data.cmApprList;
        //             if (data.cmRecord) {
        //                 this.setCmRecordAndHeader(data.cmRecord);
        //             }
        //             if (!reassignTo) {
        //                 this.processToNextStatus();
        //             } else {
        //                 this.unlockCm(this.cmRecord.cmsn);
        //             }
        //         }
        //     });
        // }
    }

    markAsApproved(yes) {
        // if (this.selectedRowData.datetimeAppr) {
        //     this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", this.enums.MESSAGE_DIALOG_BOX.OK);
        // } else if (!yes) {
        //     let params = {
        //         "loginid":            this.userData.loginId,
        //         "businessUnit":       this.userData.businessUnit,
        //         "responsibleForAppr": this.selectedRowData.presp,
        //         "moduleName":         "CM"
        //     };
        //     this.cmApprovalsService.validateApprovedGrp(params).then(data => {
        //         if (data.message) {
        //             this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        //         } else {
        //             if (data.isValid) {
        //                 this.warningMessage = this.getVariMessage("MARK_LINE_AS_APPROVED");
        //                 this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
        //                 this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
        //                     if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
        //                         this.markAsApproved(true);
        //                     }
        //                 });
        //             } else {
        //                 angular.element('#changeApprovalModal').modal('show');
        //             }
        //         }
        //     });
        // } else {
        //     this.lockCm(this.cmRecord.cmsn);
        //     let reassignTo = this.getReassignTo();
        //     let params = {
        //         "cmAppr":      this.selectedRowData,
        //         "businessUnit": this.userData.businessUnit,
        //         "reassignTo":   reassignTo
        //     };
        //     params.cmAppr.approvalStatus = "ACC";
        //     this.cmApprovalsService.createOrUpdateCmApproval(params).then(data => {
        //         if (data.message) {
        //             this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        //             this.unlockCm(this.cmRecord.cmsn);
        //         } else {
        //             this.cmApprovalsGridData = data.cmApprList;
        //             if (data.cmRecord) {
        //                 this.setCmRecordAndHeader(data.cmRecord);
        //             }
        //             if (!reassignTo) {
        //                 this.processToNextStatus();
        //             } else {
        //                 this.unlockCm(this.cmRecord.cmsn);
        //             }
        //         }
        //     });
        // }
    }

    markAsReject(yes) {
        // if (this.selectedRowData.datetimeAppr) {
        //     this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", this.enums.MESSAGE_DIALOG_BOX.OK);
        // } else if (!yes) {
        //     this.warningMessage = this.getVariMessage("MARK_LINE_AS_REJECT");
        //     this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
        //     this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
        //         if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
        //             this.markAsReject(true);
        //         }
        //     });
        // } else {
        //     this.lockCm(this.cmRecord.cmsn);
        //     let params = {
        //         "cmAppr":      this.selectedRowData,
        //         "businessUnit": this.userData.businessUnit
        //     };
        //     params.cmAppr.approvalStatus = "REJ";
        //     this.cmApprovalsService.createOrUpdateCmApproval(params).then(data => {
        //         if (data.message) {
        //             this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        //         } else {
        //             this.cmApprovalsGridData = data.cmApprList;
        //         }
        //         this.unlockCm(this.cmRecord.cmsn);
        //     });
        // }
    }

    getApprovalsGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.cmApprovalsService.getApprovalsGridColumns(this.vari[0], this.scope, this.$compile);
        gridConfig.columnAutoWidth = true;
        gridConfig.sorting = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.cmApprovalsGridData && this.cmApprovalsGridData.length > 0) {
                let dataGrid =  e.component;
                if (dataGrid) {
                    let keys = dataGrid.getSelectedRowKeys();
                    if (keys.length == 0) {
                        dataGrid.selectRowsByIndexes(0);
                        this.selectedRowData = dataGrid.getSelectedRowsData(0)[0];
                    }
                }
                // if (this.cmPwadmin.alwApprGroupAdd == "T" && !this.cmData.recordAlreadyLocked) {
                //     this.initDragging(e.element, this);
                // }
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
        gridConfig.stateStoring = initGridStateStoring(this, this.cmApprovalsGridContainer, this.cmApprovalsGridGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, this, this.cmApprovalsGridContainer, this.cmApprovalsGridGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;
    }

    initDragging($gridElement, self) {
        // $gridElement.find('.myRow').draggable({
        //     "cursor": "move",
        //     "helper": 'clone',
        //     "start":  function (event, ui) {
        //         let $originalRow = $(this),
        //             $clonedRow = ui.helper;
        //         let $originalRowCells = $originalRow.children(),
        //             $clonedRowCells = $clonedRow.children();
        //         for (let i = 0; i < $originalRowCells.length; i++) {
        //             $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
        //         }
        //         $clonedRow.width($originalRow.width()).addClass('drag-helper');
        //     }
        // });
        // $gridElement.find('.myRow').droppable({
        //     "drop": function (event, ui) {
        //         let draggingRowKey = ui.draggable.data("keyValue");
        //         let targetRowKey = $(event.target).data("keyValue");
        //         if ((draggingRowKey.revision == self.currentRevision) && (targetRowKey.revision == self.currentRevision)) {
        //             let draggingIndex = self.cmApprovalsGridData.indexOf(draggingRowKey);
        //             let targetIndex = self.cmApprovalsGridData.indexOf(targetRowKey);
        //             let draggingSequence = draggingRowKey.asmntOrder;
        //             let targetSequence = targetRowKey.asmntOrder;
        //             let draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
        //             let moveTo = angular.copy(self.cmApprovalsGridData[targetIndex]);
        //             for (let dataIndex = 0; dataIndex < self.cmApprovalsGridData.length; dataIndex++) {
        //                 if ((self.cmApprovalsGridData[dataIndex].asmntOrder > Math.min(targetSequence, draggingSequence)) &&
        //                         (self.cmApprovalsGridData[dataIndex].asmntOrder < Math.max(targetSequence, draggingSequence))) {
        //                     self.cmApprovalsGridData[dataIndex].asmntOrder += draggingDirection;
        //                 }
        //             }
        //             self.cmApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
        //             self.cmApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
        //             $gridElement.dxDataGrid("instance").refresh();
        //             $gridElement.dxDataGrid("instance").repaint();
        //             self.saveSortedApprovals();
        //         }
        //     }
        // });
    }

    saveSortedApprovals() {
        // let params = {
        //     "cmsn":        this.cmRecord.cmsn,
        //     "cmApprList":  this.cmApprovalsGridData,
        //     "businessUnit": this.userData.businessUnit
        // };
        // this.cmApprovalsService.saveApprovalList(params).then(data => {
        //     if (data.messsage) {
        //         this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
        //     } else {
        //         this.cmApprovalsGridData = data.cmApprList;
        //     }
        // });
    }
}

export default CmApprovalsController;