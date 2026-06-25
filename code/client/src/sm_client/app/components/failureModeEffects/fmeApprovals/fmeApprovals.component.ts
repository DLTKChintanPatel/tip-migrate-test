import * as lodash from 'lodash';
import { FmeApprovalsService } from './fmeApprovals.service';
import { FailureModeEffectsCommonController } from './../failureModeEffectsCommon.controller';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { DxHtmlEditorComponent, DxTextBoxComponent} from "devextreme-angular";
import { ExtendedFmeRecord, FailureModeEffectsDomain, FmeData } from '../failureModeEffects.domain';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { FailureModeEffectsService } from '../failureModeEffects.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FmeAppr } from 'src/sm_client/app/common/dataservice/domain/fmeAppr.model';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { FmeTypeHist } from 'src/sm_client/app/common/dataservice/domain/fmeTypeHist.model';
import { FmePwadmin } from 'src/sm_client/app/common/dataservice/domain/fmePwadmin.model';
import { FmeApprovalsListSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeApprovalsListSaveRequestDTO.model';
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { RowDraggingReorderEvent } from 'devextreme/ui/data_grid';
import { FmeApprovalsCreateOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeApprovalsCreateOrUpdateRequestDTO.model';
import { ValidateApprovedGrpRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model';
import { FmeApprovalsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeApprovalsListRequestDTO.model';
import { FmeApprovalCommentsAttachRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeApprovalCommentsAttachRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { TipTrimSpaceDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.directive';

interface FmeApprovalData extends FmeData {
    recordAlreadyLocked?: boolean;
    descriptionText?: string;
}

@Component({
    selector: 'fme-approvals',
    templateUrl: './fmeApprovals.html',
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        TipTrimSpaceDirective,
        TipInfoDrilldownComponent,
        ReassigneeFindFormComponent,
        TipAttachmentBarComponent
    ]
})
export class FmeApprovalsComponent extends FailureModeEffectsCommonController implements OnInit, OnDestroy, AfterViewInit {
    thisContext: FmeApprovalsComponent = this;
    fmeApprovalsGridContainer: string;
    fmeApprovalsGridGenericName: string;
    fmeApprovalsGridHelper: GridHelper;
    fmeApprovalsGridConfig: TipGridConfig<FmeAppr>;
    fmeData: FmeApprovalData;
    fmeRecord: ExtendedFmeRecord;
    fmePwadmin: FmePwadmin;
    currentRevision: string;
    addApprovalGrp: boolean;
    fmeApprovalsGridData: FmeAppr[];
    fmeType: FmeTypeHist;
    isStatusViewOnly: boolean;
    commentsAttachSettings: TipAttachmentSettings;
    updateCommentsAttachSettings: TipAttachmentSettings;
    selectedRowData: FmeAppr;
    previousDescriptionText: string;
    previousAttachmentGrp: number;
    ApprPassword: string;
    ApprUserName: string;
    pendingApprovalAction: 'ACC' | 'REJ' | 'N/A' | null = null;

    @ViewChild('instructionsMemo') instructionsMemo: DxHtmlEditorComponent;
    @ViewChild('instructionsMemoForModal') instructionsMemoForModal: DxHtmlEditorComponent;
    @ViewChild('updateCommentAttachment') updateCommentAttachment: TipAttachmentBarComponent;
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDownComponent.componentSetter(element);
    }

    @ViewChild(GridComponent) fmeApprovalsGrid: GridComponent;
    constructor(public fmeApprovalsService: FmeApprovalsService, 
        public domain: FailureModeEffectsDomain, 
        public failureModeEffectsService: FailureModeEffectsService,
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService, router: Router) {
        super('fmeApproval', failureModeEffectsService, domain, tipSharedService, notificationService, router);
    }

    ngOnInit() {
        super.onInit();
        this.fmeApprovalsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FME_APPROVALS_GRID_CONTAINER;
        this.fmeApprovalsGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FME_APPROVALS_GRID_GENERIC_NAME;
        this.domain.currentTab = this.name;
        this.activate();

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            this.activate();
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.VALIDATE_REQUIRED_CUSTOM_FIELDS, (event) => {
            let args = event.payload;
            this.domain.dispatchEvent(this.BROADCAST_MESSAGES.CUSTOM_FIELDS_VALIDATION_SUCCESS, {
                "approvalOrLoginId": args.approvalOrLoginId
            });
        });
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.fmeApprovalsGridHelper = new GridHelper(this.angularDataService, this.fmeApprovalsGridContainer, this.fmeApprovalsGridGenericName, this.fmeApprovalsGrid.getGridInstance());
        this.fmeApprovalsGridConfig = this.getApprovalsGridConfig();
        this.setEditorConfigForComments(this.instructionsMemo)
        this.setEditorConfigForComments(this.instructionsMemoForModal)
    }

    setEditorConfigForComments(component: DxHtmlEditorComponent) {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(component, editorConfig);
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

        if (this.fmeRecord) {
            this.loadFmeApprovalsGrid();
            this.initializeAttachmentBars();
            this.commentsAttachSettings = { ...this.commentsAttachSettings, attachmentGrp: this.fmeRecord.attachGrpAppr };

            // TODO: Check locked by properly
            this.checkRecordLockStatus(this.fmeRecord.fmesn, false).then(data => {
                if (!objectIsEmpty(data)) {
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
                            this.unsubscribeFmeRecord();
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

    loadCommentMemoText() {
        if (this.fmeRecord.approvalMtsn > 0) {
            let params: MemoRequestDTO = {
                "moduleType":   "FME",
                "rStatus":      "A",
                "mtsn":         this.fmeRecord.approvalMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.fmeApprovalsService.getMemo(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.fmeData.descriptionText = data.text;
                }
            });
        }
    }

    loadFmeApprovalsGrid() {
        let params: FmeApprovalsListRequestDTO = {
            "fmesn":        this.fmeRecord.fmesn,
            "businessUnit": this.userData.businessUnit,
        };
        this.fmeApprovalsService.getFmeApprovalsList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.fmeApprovalsGridData = data.fmeApprList ? data.fmeApprList : [];
            }
        });
    }

    addRequirement() {
        this.lockFme(this.fmeRecord.fmesn);
        this.reassignFindForm.loadComponent()
            .then(element => {
                this.addApprovalGrp = true;
                element.showPersonApprovalFindForm(false);
            });
    }

    approvalGroupFindFormGridClickCancel() {
        this.reassignFindForm.loadComponent()
            .then(element => {
                element.assigneeModelClickCancel()
            })
        this.unlockFme(this.fmeRecord.fmesn);
    }

    getAsmntOrder() {
        let order = 0;
        this.fmeApprovalsGridData.forEach(item => {
            order = Math.max(order, item.asmntOrder);
        });
        return order ? ++order : order;
    }

    createFmeApprovalGroup(newApprovalGroupOrLoginId: string) {
        let params: FmeApprovalsCreateOrUpdateRequestDTO = {
            "fmeAppr": {
                "fmeApprPk":    0,
                "fmesn":        this.fmeRecord.fmesn,
                "businessUnit": this.userData.businessUnit,
                "presp":        newApprovalGroupOrLoginId,
                "asmntOrder":   1
            },
            "businessUnit": this.userData.businessUnit
        };
        this.fmeApprovalsService.createOrUpdateFmeApproval(params).subscribe(data => {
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
        this.updateCommentsAttachSettings = { ...this.updateCommentsAttachSettings, attachmentGrp: this.fmeRecord.attachGrpAppr };
        showModal('#approvalCommentsModal');
    }

    saveAttachmentGrpForComment(e: TipAttachmentBarSaveAttachmentGrpEvent) {
        this.updateCommentsAttachSettings.attachmentGrp = e;
    }

    saveCommentsAndAttach() {
        TipAttachmentBarComponent.saveAttachmentBars([ this.updateCommentAttachment ]).then(() => {
            if (this.updateCommentsAttachSettings.attachmentGrp != this.previousAttachmentGrp || this.fmeData.descriptionText != this.previousDescriptionText) {
                let params: FmeApprovalCommentsAttachRequestDTO = {
                    "fmesn":        this.fmeRecord.fmesn,
                    "commentsText": this.fmeData.descriptionText != this.previousDescriptionText ? this.fmeData.descriptionText : null,
                    "commentsMtsn": this.fmeRecord.approvalMtsn,
                    "attachGrp":    this.updateCommentsAttachSettings.attachmentGrp != this.previousAttachmentGrp ? this.updateCommentsAttachSettings.attachmentGrp : null,
                    "businessUnit": this.fmeRecord.businessUnit,
                };
                this.fmeApprovalsService.updateFmeApprovalCommentsAndAttach(params).subscribe(data => {
                    this.setFmeRecordAndHeader(data.fmeRecord);
                    this.unlockFme(this.fmeRecord.fmesn);
                    this.commentsAttachSettings = { ...this.commentsAttachSettings, attachmentGrp: this.fmeRecord.attachGrpAppr };
                    hideModal('#approvalCommentsModal');
                    this.updateDmWhereUsedList();
                });
            }
        });
    }

    clearCommentsAndAttach() {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.updateCommentAttachment ]).then(() => {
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
        if (isNullOrEmpty(this.ApprUserName) || isNullOrEmpty(this.ApprPassword)) {
            this.showMessageBox("ENTER_VALID_LOGIN_AND_PASSWORD_COMBINATION_BEFORE_CONTINUING", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "FME"
            };
            this.fmeApprovalsService.validateApprovedGrp(params).subscribe(data => {
                if (data.message) {
                    this.changeApprovalCancel();
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.isValid) {
                        hideModal('#changeApprovalModal');
                        const action = this.pendingApprovalAction;
                        this.pendingApprovalAction = null;
                        let messageKey: string;
                        switch (action) {
                            case 'REJ':
                                messageKey = "MARK_LINE_AS_REJECT";
                                break;
                            case 'N/A':
                                messageKey = "MARK_NOT_APPLICABLE_WARN";
                                break;
                            default:
                                messageKey = "MARK_LINE_AS_APPROVED";
                        }
                        this.warningMessage = this.getVariMessage(messageKey);
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                        this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                switch (action) {
                                    case 'REJ':
                                        this.markAsReject(true);
                                        break;
                                    case 'N/A':
                                        this.markNotApplicable(true);
                                        break;
                                    default:
                                        this.markAsApproved(true);
                                }
                            }
                        });
                    } else {
                        this.changeApprovalCancel();
                        this.showMessageBox("THIS_USER_IS_NOT_VALID", this.enums.MESSAGE_DIALOG_BOX.OK);
                        showModal('#changeApprovalModal');
                    }
                }
            });
        }
    }

    changeApprovalCancel() {
        hideModal('#changeApprovalModal');
        this.ApprUserName = null;
        this.ApprPassword = null;
    }

    setFmeRecordAndHeader(fmeRecord) {
        this.domain.fmeData.fmeRecord = fmeRecord;
        this.updateSelectedListRow(fmeRecord);
        this.setFmeDataInScreen(this.domain.fmeData);
        this.fmeRecord = fmeRecord;
    }

    markNotApplicable(yes?: boolean) {
        if (this.selectedRowData.datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (!yes) {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "moduleName":         "FME"
            };
            this.fmeApprovalsService.validateApprovedGrp(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.isValid) {
                        this.warningMessage = this.getVariMessage("MARK_NOT_APPLICABLE_WARN");
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                        this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.markNotApplicable(true);
                            }
                        });
                    } else {
                        this.pendingApprovalAction = 'N/A';
                        showModal('#changeApprovalModal');
                    }
                }
            });
        } else {
            this.lockFme(this.fmeRecord.fmesn);
            let reassignTo = this.getReassignTo();
            let params: FmeApprovalsCreateOrUpdateRequestDTO = {
                "fmeAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit,
                "reassignTo":   reassignTo
            };
            params.fmeAppr.approvalStatus = "N/A";
            this.fmeApprovalsService.createOrUpdateFmeApproval(params).subscribe(data => {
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

    processToNextStatus() {
        this.domain.dispatchEvent("PROCESS_TO_NEXT_STATUS", {
            "approvalOrLoginId": null,
            "userAcceptedAllWarnings": false
        });
    }

    markAsApproved(yes?: boolean) {
        if (this.selectedRowData.datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (!yes) {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "moduleName":         "FME"
            };
            this.fmeApprovalsService.validateApprovedGrp(params).subscribe(data => {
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
                        this.pendingApprovalAction = 'ACC';
                        showModal('#changeApprovalModal');
                    }
                }
            });
        } else {
            this.lockFme(this.fmeRecord.fmesn);
            let reassignTo = this.getReassignTo();
            let params: FmeApprovalsCreateOrUpdateRequestDTO = {
                "fmeAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit,
                "reassignTo":   reassignTo
            };
            params.fmeAppr.approvalStatus = "ACC";
            this.fmeApprovalsService.createOrUpdateFmeApproval(params).subscribe(data => {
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

    markAsReject(yes?: boolean) {
        if (this.selectedRowData.datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (!yes) {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "moduleName":         "FME"
            };
            this.fmeApprovalsService.validateApprovedGrp(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.isValid) {
                        this.warningMessage = this.getVariMessage("MARK_LINE_AS_REJECT");
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData.presp);
                        this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.markAsReject(true);
                            }
                        });
                    } else {
                        this.pendingApprovalAction = 'REJ';
                        showModal('#changeApprovalModal');
                    }
                }
            });
        } else {
            this.lockFme(this.fmeRecord.fmesn);
            let params: FmeApprovalsCreateOrUpdateRequestDTO = {
                "fmeAppr":      this.selectedRowData,
                "businessUnit": this.userData.businessUnit
            };
            params.fmeAppr.approvalStatus = "REJ";
            this.fmeApprovalsService.createOrUpdateFmeApproval(params).subscribe(data => {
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
        let gridConfig = GridComponent.getGridDefaultConfig(this.fmeApprovalsGridContainer);
        gridConfig.columns = this.fmeApprovalsService.getApprovalsGridColumns(this.lang());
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
        gridConfig.hoverStateEnabled = true;
        gridConfig.stateStoring = this.fmeApprovalsGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.fmeApprovalsGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.rowDragging = {
            allowReordering: this.fmePwadmin.alwApprGroupAdd == "T" && !this.fmeData.recordAlreadyLocked,
            onReorder: this.handleApprovalReorder.bind(this),
            showDragIcons: false
        };
        return gridConfig;
    }

    handleApprovalReorder(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.fmeApprovalsGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.fmeApprovalsGridData.indexOf(e.itemData);
        const draggingRowKey = this.fmeApprovalsGridData[draggingIndex];
        const targetRowKey = this.fmeApprovalsGridData[targetIndex];
        if (draggingRowKey.revision == this.currentRevision && targetRowKey.revision == this.currentRevision) {
            let draggingSequence = draggingRowKey.asmntOrder;
            let targetSequence = targetRowKey.asmntOrder;
            let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
            let moveTo = lodash.cloneDeep( targetRowKey );
            this.fmeApprovalsGridData.forEach(row => {
                if (row.asmntOrder > Math.min(targetSequence, draggingSequence) && row.asmntOrder < Math.max(targetSequence, draggingSequence)) {
                    row.asmntOrder += draggingDirection;
                }
            });
            this.fmeApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
            this.fmeApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
            this.fmeApprovalsGridData.splice(draggingIndex, 1);
            this.fmeApprovalsGridData.splice(targetIndex, 0, draggingRowKey);
            this.fmeApprovalsGrid.getGridInstance().refresh();
            this.fmeApprovalsGrid.getGridInstance().repaint();
            this.saveSortedApprovals();
        }
    }

    saveSortedApprovals() {
        let params: FmeApprovalsListSaveRequestDTO = {
            "fmesn":        this.fmeRecord.fmesn,
            "fmeApprList":  this.fmeApprovalsGridData,
            "businessUnit": this.userData.businessUnit
        };
        this.fmeApprovalsService.saveFmeApprovalList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.fmeApprovalsGridData = data.fmeApprList;
            }
        });
    }

    viewInfoDrillDown(drilldownValue: any, caption: string, drilldownType: InfoDrillDownType) {
        this.infoDrillDownComponent
            .loadComponent()
            .then(element => {
                element.showInfoDrilldown(caption, {
                    drilldownType,
                    drilldownValue: drilldownValue,
                    businessUnit: this.userData.businessUnit
                });
            });
    }

    updateDmWhereUsedList(): void {
        const settings = this.updateCommentAttachment.settings();
        this.updateCommentsAttachSettings = {
            ...settings,
            prevAttachGrp: this.previousAttachmentGrp,
            attachmentGrp: this.fmeRecord.attachGrpAppr,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.fmeRecord.fmePn,
                null, "Approval Comments", this.fmeRecord.fmesn)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.updateCommentsAttachSettings],
            this.updateCommentAttachment.attachmentService,
            this.updateCommentAttachment.lang()
        );
    }
}// Missing CommonModule export
