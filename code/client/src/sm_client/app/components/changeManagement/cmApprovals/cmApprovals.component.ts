'use strict';
import * as lodash from 'lodash';
import { OnInit, OnDestroy, AfterViewInit, ViewChild, Component } from '@angular/core';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { ChangeManagementDomain, CmData, ExtendedCmRecord } from '../changeManagement.domain';
import { ChangeManagementService } from '../changeManagement.svc';
import { ChangemanagementCommonController } from '../changeManagementCommon.controller';
import { CmApprovalsService } from './cmApprovals.svc';
import { CmAppr } from 'src/sm_client/app/common/dataservice/domain/cmAppr.model';
import { CmPwadmin } from 'src/sm_client/app/common/dataservice/domain/cmPwadmin.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { CmTypeHist } from 'src/sm_client/app/common/dataservice/domain/cmTypeHist.model';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DxHtmlEditorComponent } from 'devextreme-angular/ui/html-editor';
import { CmApprovalCommentsAttachRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmApprovalCommentsAttachRequestDTO.model';
import { CmApprovalsCreateOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmApprovalsCreateOrUpdateRequestDTO.model';
import { CmApprovalsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmApprovalsListRequestDTO.model';
import { CmApprovalsListSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmApprovalsListSaveRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { ValidateApprovedGrpRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { generateRecordLockInfoMessage } from 'src/sm_client/app/utils/recordLockUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { RowDraggingReorderEvent } from 'devextreme/ui/data_grid';
import { InfoDrillDownType } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { CmRecord } from 'src/sm_client/app/common/dataservice/domain/cmRecord.model';
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';

interface CmApprovalsData extends CmData {
    descriptionText?: string;
}

@Component({
    selector: 'cm-approvals',
    templateUrl: './cmApprovals.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        TipInfoDrilldownComponent,
        ReassigneeFindFormComponent
    ],    
})
export class CmApprovalsComponent extends ChangemanagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    cmData: CmApprovalsData;
    cmRecord: ExtendedCmRecord;
    cmPwadmin: CmPwadmin;
    currentRevision: string;
    cmType: CmTypeHist;
    isStatusViewOnly: boolean;
    cmApprovalsGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    cmApprovalsGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    cmApprovalsGridHelper: GridHelper;
    cmApprovalsGridConfig: TipGridConfig<CmAppr>;
    cmApprovalsGridData: CmAppr[];
    selectedRowData: CmAppr;
    approvalGridFirstLoad: boolean;
    commentsAttachSettings: TipAttachmentSettings;
    updateCommentsAttachSettings: TipAttachmentSettings;
    previousDescriptionText: string;
    previousAttachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent;
    ApprUserName: string;
    ApprPassword: string;
    addApprovalGrp: boolean;
    thisContext: CmApprovalsComponent;
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    @ViewChild('cmApprovalsGrid') cmApprovalsGrid: GridComponent;
    @ViewChild('instructionsMemo') instructionsMemo: DxHtmlEditorComponent;
    @ViewChild('instructionsMemoForModal') instructionsMemoForModal: DxHtmlEditorComponent;
    @ViewChild('updateCommentsAttachment') updateCommentsAttachment: TipAttachmentBarComponent;

    constructor(public cmApprovalsService: CmApprovalsService, domain: ChangeManagementDomain, changeManagementService: ChangeManagementService, 
        tipSharedService: TipSharedService, notificationService: NotificationService, router: Router) {
        super('cmApprovals', domain, tipSharedService, notificationService, changeManagementService, router);
        this.thisContext = this;
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
        this.domain.currentTab = this.name;
        this.cmApprovalsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_APPROVALS_GRID_CONTAINER;
        this.cmApprovalsGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_APPROVALS_GRID_GENERIC_NAME;
        
        this.subscribeToEventQueueService(this.domain, "CM_RECORD_CHANGED", () => {
            this.activate();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.cmApprovalsGridHelper = new GridHelper(this.angularDataService, this.cmApprovalsGridContainer, this.cmApprovalsGridGenericName, this.cmApprovalsGrid.getGridInstance());
        this.cmApprovalsGridConfig = this.getApprovalsGridConfig();
        this.setEditorConfigForComments(this.instructionsMemo);
        this.setEditorConfigForComments(this.instructionsMemoForModal);
    }

    activate(): void {
        this.cmData = this.domain.getCmData();
        this.cmRecord = this.domain.getCmRecord();
        this.cmPwadmin = this.domain.cmPwadmin;
        this.currentRevision = this.cmRecord ? this.cmRecord.cmRev : "";
        this.cmData.descriptionText = "";
        this.addApprovalGrp = false;
        this.cmApprovalsGridData = [];
        this.cmType = this.cmData ? this.cmData.cmType : null;
        this.isStatusViewOnly = !this.domain.userHasEditAccess || !this.cmRecord || this.cmRecord.cmStatus != "WA";
        this.approvalGridFirstLoad = true;

        if (this.cmRecord) {
            this.loadCmApprovalsGrid();
            this.initializeAttachmentBars();
            this.commentsAttachSettings.attachmentGrp = this.cmRecord.attachGrpAppr;

            // check datatype of data
            this.checkRecordLockStatus(this.cmRecord.cmsn, false).then(data => {
                if (!objectIsEmpty(data)) {
                    if (data.message) {
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.unlockCm(this.cmRecord.cmsn);
                        });
                    } else if (data.isLocked && this.domain.currentRecordLockedByOther) {
                        // this.setScreenViewOnly(true);
                        if (data.lockedBy != this.userData.loginId) {
                            this.warningMessage = generateRecordLockInfoMessage(this.lang(), data);
                            this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.unlockCm(this.cmRecord.cmsn);
                            });
                        }
                    } else {
                        this.subscribeCmRecord();
                    }
                }
            });
        }

        if (this.cmRecord && this.cmRecord.cmsn > 0) {
            this.loadCommentMemoText();
            this.domain.setHeaderInfo(this.cmRecord);
        }
    }

    initializeAttachmentBars(): void {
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

    loadCommentMemoText() : void{
        if (this.cmRecord.approvalMtsn > 0) {
            let params: MemoRequestDTO = {
                "moduleType":   this.domain.CHANAGE_MANAGEMENT_ENUMS.ModuleShortName,
                "rStatus":      "A",
                "mtsn":         this.cmRecord.approvalMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.cmApprovalsService.getMemo(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.cmData.descriptionText = data.text;
                }
            });
        }
    }

    loadCmApprovalsGrid(): void {
        let params: CmApprovalsListRequestDTO = {
            "cmsn":         this.cmRecord.cmsn,
            "businessUnit": this.userData.businessUnit,
        };
        this.cmApprovalsService.getCmApprovalsList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.cmApprovalsGridData = data.cmApprList ? data.cmApprList : [];
            }
        });
    }

    addRequirement(): void {
        this.lockCm(this.cmRecord.cmsn);
        this.reassignFindForm.loadComponent().then(element => {
            this.addApprovalGrp = true;
            element.showPersonApprovalFindForm(false, null, true);
        });
    }

    approvalGroupFindFormGridClickCancel(): void {
        this.unlockCm(this.cmRecord.cmsn);
    }

    createCMApprovalGroup(newApprovalGroupOrLoginId: string): void {
        let params: CmApprovalsCreateOrUpdateRequestDTO = {
            "cmAppr": {
                "cmApprPk":     0,
                "cmsn":         this.cmRecord.cmsn,
                "businessUnit": this.userData.businessUnit,
                "presp":        newApprovalGroupOrLoginId,
                "asmntOrder":   1,
            },
            "businessUnit": this.userData.businessUnit,
        };
        this.cmApprovalsService.createOrUpdateCmApproval(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.cmApprovalsGridData = data.cmApprList;
            }
            this.unlockCm(this.cmRecord.cmsn);
        });
    }

    addCommentsAndAttach(): void {
        this.lockCm(this.cmRecord.cmsn);
        this.previousDescriptionText = this.cmData.descriptionText;
        this.previousAttachmentGrp = this.cmRecord.attachGrpAppr;
        this.updateCommentsAttachSettings.attachmentGrp = this.cmRecord.attachGrpAppr;
        showModal('#approvalCommentsModal');
    }

    saveAttachmentGrpForComment(e: TipAttachmentBarSaveAttachmentGrpEvent) {
        this.updateCommentsAttachSettings.attachmentGrp = e;
    }

    saveCommentsAndAttach(): void {
        TipAttachmentBarComponent.saveAttachmentBars([ this.updateCommentsAttachment ]).then(() => {
            if (this.updateCommentsAttachSettings.attachmentGrp != this.previousAttachmentGrp || this.cmData.descriptionText != this.previousDescriptionText) {
                let params: CmApprovalCommentsAttachRequestDTO = {
                    "cmsn":         this.cmRecord.cmsn,
                    "commentsText": this.cmData.descriptionText != this.previousDescriptionText ? this.cmData.descriptionText : null,
                    "commentsMtsn": this.cmRecord.approvalMtsn,
                    "attachGrp":    this.updateCommentsAttachSettings.attachmentGrp != this.previousAttachmentGrp ? this.updateCommentsAttachSettings.attachmentGrp : null,
                    "businessUnit": this.cmRecord.businessUnit,
                };
                this.cmApprovalsService.updateCmApprovalCommentsAndAttach(params).subscribe(data => {
                    this.setCmRecordAndHeader(data.cmRecord);
                    this.unlockCm(this.cmRecord.cmsn);
                    this.commentsAttachSettings.attachmentGrp = this.cmRecord.attachGrpAppr;
                    hideModal('#approvalCommentsModal');
                    this.updateDmWhereUsedList();
                });
            }
        });
    }

    clearCommentsAndAttach(): void {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.updateCommentsAttachment ]).then(() => {
            this.cmData.descriptionText = this.previousDescriptionText;
            this.unlockCm(this.cmRecord.cmsn);
        });
    }

    getReassignTo(): string {
        let row = this.cmApprovalsGridData.find(item => {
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
                "moduleName":         "CM"
            };
            this.cmApprovalsService.validateApprovedGrp(params).subscribe(data => {
                if (data.message) {
                    this.changeApprovalCancel();
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.isValid) {
                        hideModal('#changeApprovalModal');
                        this.warningMessage = this.getVariMessage("MARK_LINE_AS_APPROVED");
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                        this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                this.markAsApproved(true);
                            }
                        });
                    } else {
                        this.changeApprovalCancel();
                        this.showMessageBox("PLEASE_ENTER_VALID_LOGINID_PASS_COMBINATION", MESSAGE_DIALOG_BOX.OK);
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
    }

    setCmRecordAndHeader(cmRecord: ExtendedCmRecord|CmRecord): void {
        this.domain.cmData.cmRecord = cmRecord;
        this.updateSelectedListRow(cmRecord);
        this.setCmDataInScreen(this.domain.cmData);
        this.cmRecord = cmRecord;
    }

    markNotApplicable(userConfirmed?: boolean): void {
        if (this.selectedRowData.datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", MESSAGE_DIALOG_BOX.OK);
        } else if (!userConfirmed) {
            this.warningMessage = this.getVariMessage("MARK_NOT_APPLICABLE_WARN");
            this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
            this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.markNotApplicable(true);
                }
            });
        } else {
            this.lockCm(this.cmRecord.cmsn);
            let reassignTo: string = this.getReassignTo();
            let params: CmApprovalsCreateOrUpdateRequestDTO = {
                "cmAppr":       this.selectedRowData,
                "businessUnit": this.userData.businessUnit,
                "reassignTo":   reassignTo
            };
            params.cmAppr.approvalStatus = "N/A";
            this.cmApprovalsService.createOrUpdateCmApproval(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    this.unlockCm(this.cmRecord.cmsn);
                } else {
                    this.cmApprovalsGridData = data.cmApprList;
                    if (data.cmRecord) {
                        this.setCmRecordAndHeader(data.cmRecord);
                    }
                    if (!reassignTo) {
                        this.processToNextStatus();
                    } else {
                        this.unlockCm(this.cmRecord.cmsn);
                    }
                }
            });
        }
    }

    processToNextStatus(): void {
        this.domain.dispatchEvent("PROCESS_TO_NEXT_STATUS");
    }

    markAsApproved(userConfirmed?: boolean): void {
        if (this.selectedRowData.datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", MESSAGE_DIALOG_BOX.OK);
        } else if (!userConfirmed) {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "moduleName":         "CM"
            };
            this.cmApprovalsService.validateApprovedGrp(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.isValid) {
                        this.warningMessage = this.getVariMessage("MARK_LINE_AS_APPROVED");
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                        this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == MESSAGE_DIALOG_BOX.YES) {
                                this.markAsApproved(true);
                            }
                        });
                    } else {
                        showModal('#changeApprovalModal');
                    }
                }
            });
        } else {
            this.lockCm(this.cmRecord.cmsn);
            let reassignTo: string = this.getReassignTo();
            let params: CmApprovalsCreateOrUpdateRequestDTO = {
                "cmAppr":       this.selectedRowData,
                "businessUnit": this.userData.businessUnit,
                "reassignTo":   reassignTo
            };
            params.cmAppr.approvalStatus = "ACC";
            this.cmApprovalsService.createOrUpdateCmApproval(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    this.unlockCm(this.cmRecord.cmsn);
                } else {
                    this.cmApprovalsGridData = data.cmApprList;
                    if (data.cmRecord) {
                        this.setCmRecordAndHeader(data.cmRecord);
                    }
                    if (!reassignTo) {
                        this.processToNextStatus();
                    } else {
                        this.unlockCm(this.cmRecord.cmsn);
                    }
                }
            });
        }
    }

    markAsReject(userConfirmed?: boolean): void {
        if (this.selectedRowData.datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", MESSAGE_DIALOG_BOX.OK);
        } else if (!userConfirmed) {
            this.warningMessage = this.getVariMessage("MARK_LINE_AS_REJECT");
            this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
            this.showMessageBox(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.markAsReject(true);
                }
            });
        } else {
            this.lockCm(this.cmRecord.cmsn);
            let params: CmApprovalsCreateOrUpdateRequestDTO = {
                "cmAppr":       this.selectedRowData,
                "businessUnit": this.userData.businessUnit
            };
            params.cmAppr.approvalStatus = "REJ";
            this.cmApprovalsService.createOrUpdateCmApproval(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.cmApprovalsGridData = data.cmApprList;
                }
                this.unlockCm(this.cmRecord.cmsn);
            });
        }
    }

    getApprovalsGridConfig(): TipGridConfig<CmAppr> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.cmApprovalsGridContainer);
        gridConfig.columns = this.cmApprovalsService.getApprovalsGridColumns(this.lang());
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
                    let keys: CmAppr[] = dataGrid.getSelectedRowKeys();
                    if (keys.length == 0 || this.approvalGridFirstLoad) {
                        this.approvalGridFirstLoad = false;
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
            allowReordering: this.cmPwadmin.allowApprGroupAdd == "T" && !this.domain.currentRecordLockedByOther,
            onReorder: this.handleApprovalReorder.bind(this),
            showDragIcons: false
        };
        gridConfig.hoverStateEnabled = true;
        gridConfig.stateStoring = this.cmApprovalsGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.cmApprovalsGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    handleApprovalReorder(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.cmApprovalsGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.cmApprovalsGridData.indexOf(e.itemData);
        const draggingRowKey = this.cmApprovalsGridData[draggingIndex];
        const targetRowKey = this.cmApprovalsGridData[targetIndex];
        if (draggingRowKey.revision == this.currentRevision && targetRowKey.revision == this.currentRevision) {
            let draggingSequence = draggingRowKey.asmntOrder;
            let targetSequence = targetRowKey.asmntOrder;
            let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
            let moveTo = lodash.cloneDeep( targetRowKey );
            this.cmApprovalsGridData.forEach(row => {
                if (row.asmntOrder > Math.min(targetSequence, draggingSequence) && row.asmntOrder < Math.max(targetSequence, draggingSequence)) {
                    row.asmntOrder += draggingDirection;
                }
            });
            this.cmApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
            this.cmApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
            this.cmApprovalsGridData.splice(draggingIndex, 1);
            this.cmApprovalsGridData.splice(targetIndex, 0, draggingRowKey);
            this.cmApprovalsGrid.getGridInstance().refresh();
            this.cmApprovalsGrid.getGridInstance().repaint();
            this.saveSortedApprovals();
        }
    }

    saveSortedApprovals(): void {
        let params: CmApprovalsListSaveRequestDTO = {
            "cmsn":         this.cmRecord.cmsn,
            "cmApprList":   this.cmApprovalsGridData,
            "businessUnit": this.userData.businessUnit
        };
        this.cmApprovalsService.saveCmApprovalList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.cmApprovalsGridData = data.cmApprList;
            }
        });
    }

    drillDownAssignedTo(drilldownValue: string, caption: string): void {
        this.infoDrillDown.loadComponent().then(element => {
            element.viewInfoDrilldown(drilldownValue, caption, INFO_DRILLDOWN_TYPE.ASSIGNTO);
        });
    }

    updateDmWhereUsedList(): void {
        const updateCommentsSettings = this.updateCommentsAttachment.settings();
        this.updateCommentsAttachSettings = {
            ...updateCommentsSettings,
            prevAttachGrp: this.previousAttachmentGrp,
            attachmentGrp: this.cmRecord.attachGrpAppr,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.cmRecord.cmPn,
                null, "Approval Comments", this.cmRecord.cmsn)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.updateCommentsAttachSettings],
            this.updateCommentsAttachment.attachmentService,
            this.updateCommentsAttachment.lang()
        );
    }
}// Missing CommonModule export
