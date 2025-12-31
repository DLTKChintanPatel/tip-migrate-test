'use strict';
import * as lodash from 'lodash';
import { OnInit, OnDestroy, AfterViewInit, Component, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import dxDataGrid, { RowDraggingReorderEvent } from 'devextreme/ui/data_grid';
import { RskAppr } from 'src/sm_client/app/common/dataservice/domain/rskAppr.model';
import { RskPwadmin } from 'src/sm_client/app/common/dataservice/domain/rskPwadmin.model';
import { RskRecord } from 'src/sm_client/app/common/dataservice/domain/rskRecord.model';
import { RskTypeHist } from 'src/sm_client/app/common/dataservice/domain/rskTypeHist.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { RskApprovalCommentsAttachRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskApprovalCommentsAttachRequestDTO.model';
import { RskApprovalListSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskApprovalListSaveRequestDTO.model';
import { RskApprovalsCreateOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskApprovalsCreateOrUpdateRequestDTO.model';
import { RskApprovalsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskApprovalsListRequestDTO.model';
import { ValidateApprovedGrpRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipAttachmentSettings, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { ExtendedRskRecord, RiskManagementDomain, RskData } from '../riskManagement.domian';
import { RiskManagementService } from '../riskManagement.svc';
import { RiskManagementCommonController } from '../riskManagementCommon.controller';
import { RskApprovalsService } from './rskApprovals.svc';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

interface RskApprovalsData extends RskData {
    descriptionText?: string;
}

@Component({
    selector: 'rsk-approvals',
    templateUrl: './rskApprovals.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipInfoDrilldownComponent,
        ReassigneeFindFormComponent
    ],
})
export class RskApprovalsComponent extends RiskManagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    rskData: RskApprovalsData;
    rskRecord: ExtendedRskRecord;
    rskPwadmin: RskPwadmin;
    currentRevision: string;
    rskType: RskTypeHist;
    isStatusViewOnly: boolean;
    rskApprovalsGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    rskApprovalsGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    rskApprovalsGridHelper: GridHelper;
    rskApprovalsGridConfig: TipGridConfig<RskAppr>;
    rskApprovalsGridData: RskAppr[];
    selectedRowData: RskAppr;
    commentsAttachSettings: TipAttachmentSettings;
    updateCommentsAttachSettings: TipAttachmentSettings;
    previousDescriptionText: string;
    previousAttachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent;
    ApprUserName: string;
    ApprPassword: string;
    addApprovalGrp: boolean;
    thisContext: RskApprovalsComponent = this;
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    @ViewChild('rskApprovalsGrid') rskApprovalsGrid: GridComponent;
    @ViewChild('instructionsMemo') instructionsMemo: DxHtmlEditorComponent;
    @ViewChild('instructionsMemoForModal') instructionsMemoForModal: DxHtmlEditorComponent;
    @ViewChild('updateCommentsAttachment') updateCommentsAttachment: TipAttachmentBarComponent;

    constructor(public rskApprovalsService: RskApprovalsService, domain: RiskManagementDomain, riskManagementService: RiskManagementService, 
        tipSharedService: TipSharedService, notificationService: NotificationService, router: Router) {
        super('rskApprovals', domain, tipSharedService, notificationService, riskManagementService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.domain.currentTab = this.name;
        this.rskApprovalsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_APPROVALS_GRID_CONTAINER;
        this.rskApprovalsGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_APPROVALS_GRID_GENERIC_NAME;
        
        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED, () => {
            this.activate();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.rskApprovalsGridHelper = new GridHelper(this.angularDataService, this.rskApprovalsGridContainer, this.rskApprovalsGridGenericName, this.rskApprovalsGrid.getGridInstance());
        this.rskApprovalsGridConfig = this.getApprovalsGridConfig();
        this.setEditorConfigForComments(this.instructionsMemo);
        this.setEditorConfigForComments(this.instructionsMemoForModal);
    }

    activate(): void {
        this.rskData = this.domain.getRskData();
        this.rskRecord = this.domain.getRskRecord();
        this.rskPwadmin = this.domain.rskPwadmin;
        this.currentRevision = this.rskRecord ? this.rskRecord.rskRev : "";
        this.rskData.descriptionText = "";
        this.addApprovalGrp = false;
        this.rskApprovalsGridData = [];
        this.rskType = this.rskData ? this.rskData.rskType : null;
        this.isStatusViewOnly = !this.domain.userHasEditAccess ? !this.domain.userHasEditAccess : false;

        if (this.rskRecord) {
            this.loadRskApprovalsGrid();
            this.initializeAttachmentBars();
            this.commentsAttachSettings.attachmentGrp = this.rskRecord.attachGrpAppr;

            // TODO: Check locked by properly
            this.checkRecordLockStatus(this.rskRecord.rsksn, false).then(data => {
                if (!objectIsEmpty(data)) {
                    if (data.message) {
                        // TODO: Check proper validation
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.unlockRsk(this.rskRecord.rsksn);
                        });
                    } else if (data.isLocked && this.domain.lockedByOther) {
                        this.setScreenViewOnly(true);
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = this.generateRecordLockInfoMessage(data);
                            this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.unlockRsk(this.rskRecord.rsksn);
                            });
                        }
                    } else {
                        if (this.notificationService) {
                            this.manageSubscription("RSK" + this.rskRecord.rsksn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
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

    applyMenuItemAccess(): void {
        if (!this.rskRecord || this.rskRecord.rskStatus != "WA") {
            this.isStatusViewOnly = true;
        }
    }

    initializeAttachmentBars(): void {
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

    setEditorConfigForComments(component: DxHtmlEditorComponent): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(component, editorConfig);
    }

    loadCommentMemoText(): void {
        if (this.rskRecord.approvalMtsn > 0) {
            let params: MemoRequestDTO = {
                "moduleType":   "RSK",
                "rStatus":      "A",
                "mtsn":         this.rskRecord.approvalMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.rskApprovalsService.getMemo(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.rskData.descriptionText = data.text;
                }
            });
        }
    }

    loadRskApprovalsGrid(): void {
        let params: RskApprovalsListRequestDTO = {
            "rsksn":        this.rskRecord.rsksn,
            "businessUnit": this.userData.businessUnit,
        };
        this.rskApprovalsService.getRskApprovalsList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.rskApprovalsGridData = data.rskApprList ? data.rskApprList : [];
            }
        });
    }

    addRequirement(): void {
        this.lockRskRecord(this.rskRecord.rsksn);
        this.reassignFindForm.loadComponent().then(element => {
            this.addApprovalGrp = true;
            element.showPersonApprovalFindForm();
        });
    }

    approvalGroupFindFormGridClickCancel(): void {
        this.unlockRsk(this.rskRecord.rsksn);
    }

    createRskApprovalGroup(newApprovalGroupOrLoginId: string): void {
        let params: RskApprovalsCreateOrUpdateRequestDTO = {
            "rskAppr": {
                "rskApprPk":    0,
                "rsksn":        this.rskRecord.rsksn,
                "businessUnit": this.userData.businessUnit,
                "presp":        newApprovalGroupOrLoginId,
                "asmntOrder":   1
            },
            "businessUnit": this.userData.businessUnit
        };
        this.rskApprovalsService.createOrUpdateRskApproval(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.rskApprovalsGridData = data.rskApprList;
                this.selectNextApprovalRecord(newApprovalGroupOrLoginId);
            }
            this.unlockRsk(this.rskRecord.rsksn);
        });
    }

    addCommentsAndAttach(): void {
        this.lockRskRecord(this.rskRecord.rsksn);
        this.previousDescriptionText = this.rskData.descriptionText;
        this.previousAttachmentGrp = this.rskRecord.attachGrpAppr;
        this.updateCommentsAttachSettings.attachmentGrp = this.rskRecord.attachGrpAppr;
        showModal('#approvalCommentsModal');
    }

    saveAttachmentGrpForComment(e: TipAttachmentBarSaveAttachmentGrpEvent) {
        this.updateCommentsAttachSettings.attachmentGrp = e;
    }

    saveCommentsAndAttach(): void {
        TipAttachmentBarComponent.saveAttachmentBars([ this.updateCommentsAttachment ]).then(() => {
            if (this.updateCommentsAttachSettings.attachmentGrp != this.previousAttachmentGrp || this.rskData.descriptionText != this.previousDescriptionText) {
                let params: RskApprovalCommentsAttachRequestDTO = {
                    "rsksn":        this.rskRecord.rsksn,
                    "commentsText": this.rskData.descriptionText != this.previousDescriptionText ? this.rskData.descriptionText : null,
                    "commentsMtsn": this.rskRecord.approvalMtsn,
                    "attachGrp":    this.updateCommentsAttachSettings.attachmentGrp != this.previousAttachmentGrp ? this.updateCommentsAttachSettings.attachmentGrp : null,
                    "businessUnit": this.rskRecord.businessUnit,
                };
                this.rskApprovalsService.updateRskApprovalCommentsAndAttach(params).subscribe(data => {
                    this.unlockRsk(this.rskRecord.rsksn);
                    this.commentsAttachSettings.attachmentGrp = this.rskRecord.attachGrpAppr;
                    hideModal('#approvalCommentsModal');
                    this.updateDmWhereUsedList();
                    setTimeout( () => {
                        this.setRskRecordAndHeader(data.rskRecord);
                    },100);
                });
            } else {
                this.unlockRsk(this.rskRecord.rsksn);
            }
        });
    }

    clearCommentsAndAttach(): void {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.updateCommentsAttachment ]).then(() => {
            this.rskData.descriptionText = this.previousDescriptionText;
            this.unlockRsk(this.rskRecord.rsksn);
        });
    }

    getReassignTo(): string {
        let row: RskAppr = this.rskApprovalsGridData.find(item => {
            if (item.presp != this.selectedRowData.presp && !item.datetimeAppr) {
                return item;
            }
        });
        return row ? row.presp : null;
    }

    changeApprovalOk(): void {
        if (isNullOrEmpty(this.ApprUserName) || isNullOrEmpty(this.ApprPassword)) {
            this.showMessageBox("ENTER_VALID_LOGIN_AND_PASSWORD_COMBINATION_BEFORE_CONTINUING", MESSAGE_DIALOG_BOX.OK);
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "RSK"
            };
            this.rskApprovalsService.validateApprovedGrp(params).subscribe(data => {
                if (data.message) {
                    this.changeApprovalCancel();
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK).then( () => {
                        this.unlockRsk(this.rskRecord.rsksn);
                    });
                } else {
                    if (data.isValid) {
                        hideModal('#changeApprovalModal');
                        this.warningMessage = this.getVariMessage("MARK_LINE_AS_APPROVED");
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                        this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                this.markAsApproved(true);
                            } else {
                                this.unlockRsk(this.rskRecord.rsksn);
                            }
                        });
                    } else {
                        this.changeApprovalCancel();
                        this.showMessageBox("THIS_USER_IS_NOT_VALID", MESSAGE_DIALOG_BOX.OK);
                        showModal('#changeApprovalModal');
                    }
                }
            });
        }
    }

    changeApprovalCancel(): void {
        hideModal('#changeApprovalModal');
        this.ApprUserName = null;
        this.ApprPassword = null;
        this.unlockRsk(this.rskRecord.rsksn);
    }

    setRskRecordAndHeader(rskRecord: RskRecord): void {
        this.domain.rskData.rskRecord = rskRecord;
        this.updateSelectedListRow(rskRecord);
        this.setRskDataInScreen(this.domain.rskData);
        this.rskRecord = rskRecord;
    }

    markNotApplicable(userConfirmed?: boolean): void {
        this.lockRskRecord(this.rskRecord.rsksn);
        if (this.selectedRowData.datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", MESSAGE_DIALOG_BOX.OK).then( () => {
                this.unlockRsk(this.rskRecord.rsksn);
            });
        } else if (!userConfirmed) {
            this.warningMessage = this.getVariMessage("MARK_NOT_APPLICABLE_WARN");
            this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
            this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.markNotApplicable(true);
                } else {
                    this.unlockRsk(this.rskRecord.rsksn);
                }
            });
        } else {
            let reassignTo: string = this.getReassignTo();
            let params: RskApprovalsCreateOrUpdateRequestDTO = {
                "rskAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit,
                "reassignTo":   reassignTo
            };
            params.rskAppr.approvalStatus = "N/A";
            this.rskApprovalsService.createOrUpdateRskApproval(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    this.unlockRsk(this.rskRecord.rsksn);
                } else {
                    this.rskApprovalsGridData = data.rskApprList;
                    if (!reassignTo) {
                        this.processToNextStatus();
                    } else {
                        this.unlockRsk(this.rskRecord.rsksn);
                        this.selectNextApprovalRecord(reassignTo);
                    }
                    if (data.rskRecord) {
                        setTimeout(() => {
                            this.setRskRecordAndHeader(data.rskRecord);                           
                        },100);
                    }
                }
            });
        }
    }

    processToNextStatus(): void {
        this.domain.dispatchEvent("PROCESS_TO_NEXT_STATUS");
    }

    markAsApproved(userConfirmed?: boolean): void {
        this.lockRskRecord(this.rskRecord.rsksn);
        if (this.selectedRowData.datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", MESSAGE_DIALOG_BOX.OK).then( () => {
                this.unlockRsk(this.rskRecord.rsksn);
            });
        } else if (!userConfirmed) {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "moduleName":         "RSK"
            };
            this.rskApprovalsService.validateApprovedGrp(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK).then( () => {
                        this.unlockRsk(this.rskRecord.rsksn);
                    });
                } else {
                    if (data.isValid) {
                        this.warningMessage = this.getVariMessage("MARK_LINE_AS_APPROVED");
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                        this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                this.markAsApproved(true);
                            } else {
                                this.unlockRsk(this.rskRecord.rsksn);
                            }
                        });
                    } else {
                        showModal('#changeApprovalModal');
                    }
                }
            });
        } else {
            let reassignTo: string = this.getReassignTo();
            let params: RskApprovalsCreateOrUpdateRequestDTO = {
                "rskAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit,
                "reassignTo":   reassignTo
            };
            params.rskAppr.approvalStatus = "ACC";
            this.rskApprovalsService.createOrUpdateRskApproval(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    this.unlockRsk(this.rskRecord.rsksn);
                } else {
                    this.rskApprovalsGridData = data.rskApprList;
                    if (!reassignTo) {
                        this.processToNextStatus();
                    } else {
                        this.unlockRsk(this.rskRecord.rsksn);
                        this.selectNextApprovalRecord(reassignTo);
                    }
                    if (data.rskRecord) {
                        setTimeout(() => {
                            this.setRskRecordAndHeader(data.rskRecord);                           
                        },100);
                    }
                }
            });
        }
    }

    markAsReject(userConfirmed?: boolean): void {
        this.lockRskRecord(this.rskRecord.rsksn);
        if (this.selectedRowData.datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", MESSAGE_DIALOG_BOX.OK).then( () => {
                this.unlockRsk(this.rskRecord.rsksn);
            });
        } else if (!userConfirmed) {
            this.warningMessage = this.getVariMessage("MARK_LINE_AS_REJECT");
            this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
            this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.markAsReject(true);
                } else {
                    this.unlockRsk(this.rskRecord.rsksn);
                }
            });
        } else {
            let params: RskApprovalsCreateOrUpdateRequestDTO = {
                "rskAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit
            };
            params.rskAppr.approvalStatus = "REJ";
            this.rskApprovalsService.createOrUpdateRskApproval(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.rskApprovalsGridData = data.rskApprList;
                }
                this.unlockRsk(this.rskRecord.rsksn);
            });
        }
    }

    getApprovalsGridConfig(): TipGridConfig<RskAppr> {
        let gridConfig: TipGridConfig<RskAppr> = GridComponent.getGridDefaultConfig(this.rskApprovalsGridContainer);
        gridConfig.columns = this.rskApprovalsService.getApprovalsGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.sorting = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.rskApprovalsGridData && this.rskApprovalsGridData.length > 0) {
                let dataGrid: dxDataGrid =  e.component;
                if (dataGrid) {
                    let keys: RskAppr[] = dataGrid.getSelectedRowKeys();
                    if (keys.length == 0) {
                        dataGrid.selectRowsByIndexes([0]);
                        this.selectedRowData = dataGrid.getSelectedRowsData()[0];
                    }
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
            $(e.rowElement).addClass('myRow').data('keyValue', e.key);
        };
        gridConfig.rowDragging = {
            allowReordering: this.rskPwadmin.alwApprGroupAdd == "T" && !this.domain.currentRecordLockedByOther,
            onReorder: this.handleApprovalReorder.bind(this),
            showDragIcons: false
        };
        gridConfig.hoverStateEnabled = true;
        gridConfig.stateStoring = this.rskApprovalsGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.rskApprovalsGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    handleApprovalReorder(e: RowDraggingReorderEvent): void {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.rskApprovalsGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.rskApprovalsGridData.indexOf(e.itemData);
        const draggingRowKey = this.rskApprovalsGridData[draggingIndex];
        const targetRowKey = this.rskApprovalsGridData[targetIndex];
        if (draggingRowKey.revision == this.currentRevision && targetRowKey.revision == this.currentRevision) {
            let draggingSequence = draggingRowKey.asmntOrder;
            let targetSequence = targetRowKey.asmntOrder;
            let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
            let moveTo = lodash.cloneDeep( targetRowKey );
            this.rskApprovalsGridData.forEach(row => {
                if (row.asmntOrder > Math.min(targetSequence, draggingSequence) && row.asmntOrder < Math.max(targetSequence, draggingSequence)) {
                    row.asmntOrder += draggingDirection;
                }
            });
            this.rskApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
            this.rskApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
            this.rskApprovalsGridData.splice(draggingIndex, 1);
            this.rskApprovalsGridData.splice(targetIndex, 0, draggingRowKey);
            this.rskApprovalsGrid.getGridInstance().refresh();
            this.rskApprovalsGrid.getGridInstance().repaint();
            this.saveSortedApprovals();
        }
    }

    saveSortedApprovals(): void {
        let params: RskApprovalListSaveRequestDTO = {
            "rsksn":        this.rskRecord.rsksn,
            "rskApprList":  this.rskApprovalsGridData,
            "businessUnit": this.userData.businessUnit
        };
        this.rskApprovalsService.saveRskApprovalList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.rskApprovalsGridData = data.rskApprList;
            }
        });
    }

    selectNextApprovalRecord(reassignTo: string): void {
        let approvalRecord: RskAppr = this.rskApprovalsGridData.find(record => record.presp == reassignTo && !record.datetimeAppr);
        let dataGrid: dxDataGrid = this.rskApprovalsGrid.getGridInstance();
        if (approvalRecord && dataGrid) {
            dataGrid.selectRows([approvalRecord], false);
        }
    }

    updateDmWhereUsedList(): void {
        const settings = this.updateCommentsAttachment.settings();
        this.updateCommentsAttachSettings = {
            ...settings,
            prevAttachGrp: this.previousAttachmentGrp,
            attachmentGrp: this.rskRecord.attachGrpAppr,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.rskRecord.rskPn,
                null, "Approval Comments", this.rskRecord.rsksn)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.updateCommentsAttachSettings],
            this.updateCommentsAttachment.attachmentService,
            this.updateCommentsAttachment.lang()
        );
    }
}// Missing CommonModule export
