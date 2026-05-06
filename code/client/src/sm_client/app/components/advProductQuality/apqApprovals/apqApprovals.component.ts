import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, signal, viewChild, effect } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { DxHtmlEditorComponent } from "devextreme-angular";
import { RowDraggingReorderEvent } from "devextreme/ui/data_grid";
import lodash from 'lodash';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApqAppr } from "src/sm_client/app/common/dataservice/domain/apqAppr.model";
import { ApqPwadmin } from "src/sm_client/app/common/dataservice/domain/apqPwadmin.model";
import { ApqTypeHist } from "src/sm_client/app/common/dataservice/domain/apqTypeHist.model";
import { ApqApprovalCommentsAttachRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqApprovalCommentsAttachRequestDTO.model";
import { ApqApprovalsCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqApprovalsCreateOrUpdateRequestDTO.model";
import { ApqApprovalsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqApprovalsListRequestDTO.model";
import { ApqApprovalsListSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqApprovalsListSaveRequestDTO.model";
import { InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ValidateApprovedGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { AdvProductQualityDomain, ApqData, ExtendedApqRecord } from "../advProductQuality.domain";
import { AdvProductQualityService } from "../advProductQuality.svc";
import { AdvProductQualityCommonController } from "../advProductQualityCommon.controller";
import { ApqApprovalsService } from "./apqApprovals.svc";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

interface ApqApprovalData extends ApqData{
    recordAlreadyLocked?: boolean;
    descriptionText?: string;
}

@Component({
    selector: 'apq-approvals',
    templateUrl: './apqApprovals.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
        ReassigneeFindFormComponent,
        TipInfoDrilldownComponent
    ]
})
export class ApqApprovalsComponent extends AdvProductQualityCommonController implements OnInit, OnDestroy, AfterViewInit {
    apqApprovalsGridContainer: string;
    apqApprovalsGridGenericName: string;

    // ✨ SIGNALS: Main data
    apqData = signal<ApqApprovalData>(null);
    apqRecord = signal<ExtendedApqRecord>({} as ExtendedApqRecord);
    apqPwadmin = signal<ApqPwadmin>(null);
    currentRevision = signal<string>('');
    selectedRowData = signal<ApqAppr>(null);
    apqType = signal<ApqTypeHist>(null);

    // ✨ SIGNALS: UI state flags
    addApprovalGrp = signal<boolean>(false);
    isStatusViewOnly = signal<boolean>(false);

    // ✨ SIGNALS: Grid data and config
    apqApprovalsGridData = signal<ApqAppr[]>([]);
    apqApprovalsGridConfig = signal<TipGridConfig<ApqAppr>>(null);

    // Regular properties
    apqApprovalsGridHelper: GridHelper;
    commentsAttachSettings: TipAttachmentSettings;
    updateCommentsAttachSettings: TipAttachmentSettings;
    previousDescriptionText: string;
    previousAttachmentGrp: number;
    ApprPassword: string;
    ApprUserName: string;
    thisContext: ApqApprovalsComponent;

    // ✨ NEW: viewChild() signals
    instructionsMemo = viewChild<DxHtmlEditorComponent>('instructionsMemo');
    instructionsMemoForModal = viewChild<DxHtmlEditorComponent>('instructionsMemoForModal');
    updateCommentAttachment = viewChild<TipAttachmentBarComponent>('updateCommentAttachment');
    apqApprovalsGrid = viewChild.required<GridComponent>(GridComponent);

    // ✨ NEW: Lazy loaded child helpers
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    reassignFindFormView = viewChild(ReassigneeFindFormComponent);
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownView = viewChild(TipInfoDrilldownComponent);
    constructor(public angularDataService: AngularDataService, public navigationService: NavigationService,
        public domain: AdvProductQualityDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public advProductQualityService: AdvProductQualityService,
        private apqApprovalsService: ApqApprovalsService, public router: Router) {
        super( 'apqApproval', angularDataService, navigationService, domain, tipSharedService, notificationService, advProductQualityService, router);
        this.apqApprovalsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.APQ_APPROVALS_GRID_CONTAINER;
        this.apqApprovalsGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.APQ_APPROVALS_GRID_GENERIC_NAME;

        this.domain.currentTab = this.name;
        this.thisContext = this;
        this.domain.allAttachmentBarComponents = [];
        this.setupLazyLoadedComponentEffects();
    }

    /**
     * Setup effects to sync lazy-loaded child components when they become available
     */
    private setupLazyLoadedComponentEffects(): void {
        effect(() => {
            const component = this.reassignFindFormView();
            if (component) {
                this.reassignFindForm.componentSetter(component);
            }
        });

        effect(() => {
            const component = this.infoDrillDownView();
            if (component) {
                this.infoDrillDownComponent.componentSetter(component);
            }
        });
    }

    ngOnInit() {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "APQ_RECORD_CHANGED", () => {
            this.activate();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.activate();
        });

        this.activate();
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.apqApprovalsGridHelper = new GridHelper(this.angularDataService, this.apqApprovalsGridContainer, this.apqApprovalsGridGenericName, this.apqApprovalsGrid().getGridInstance());
        this.apqApprovalsGridConfig.set(this.getApprovalsGridConfig());
        this.setEditorConfigForComments(this.instructionsMemo())
        this.setEditorConfigForComments(this.instructionsMemoForModal())
    }

    activate() {
        this.apqData.set(this.domain.getApqData());
        this.apqRecord.set(this.domain.getApqRecord());
        this.apqPwadmin.set(this.domain.apqPwadmin());
        this.currentRevision.set(this.apqRecord() ? this.apqRecord().apqRev : "");
        this.apqData.update(d => d ? {...d, descriptionText: ""} : null);
        this.addApprovalGrp.set(false);
        this.apqApprovalsGridData.set([]);
        this.apqType.set(this.apqData() ? this.apqData().apqType : null);
        this.isStatusViewOnly.set(!this.domain.userHasEditAccess() ? !this.domain.userHasEditAccess() : false);

        if (this.apqRecord()) {
            this.initializeAttachmentBars();
            this.loadApqApprovalsGrid();
            this.commentsAttachSettings.attachmentGrp = this.apqRecord().attachGrpAppr;

            // // TODO: Check locked by properly
            // this.checkRecordLockStatus(this.apqRecord().apqsn, false).then(data => {
            //     if (!objectIsEmpty(data)) {
            //         if (data.message) {
            //             // TODO: Check proper validation
            //             this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            //                 this.unlockApq(this.apqRecord().apqsn);
            //             });
            //         } else if (data.isLocked && this.domain.lockedByOther) {
            //             this.setScreenViewOnly(true);
            //             if (data.lockedBy != this.userData.loginId) {
            //                 this.warningMessage = this.generateRecordLockInfoMessage(data);
            //                 this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            //                     this.unlockApq(this.apqRecord().apqsn);
            //                 });
            //             }
            //         } else {
            //             if (this.notificationService) {
            //                 this.notificationService.subscribe("APQ" + this.apqRecord().apqsn + this.userData.businessUnit, this);
            //             }
            //         }
            //     }
            // });
        }

        if (this.apqRecord() && this.apqRecord().apqsn > 0) {
            this.loadCommentMemoText();
            this.domain.setHeaderInfo(this.apqRecord());
        }

        if (!this.apqRecord() || this.apqRecord().apqStatus != "WA") {
            this.domain.setProcessEnabled(false);
        } else {
            this.domain.setProcessEnabled(true);
        }

        this.applyMenuItemAccess();
    }

    applyMenuItemAccess() {
        if (!this.apqRecord() || this.apqRecord().apqStatus != "WA") {
            this.isStatusViewOnly.set(true);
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

    loadCommentMemoText() {
        if (this.apqRecord().approvalMtsn > 0) {
            let params: MemoRequestDTO = {
                "moduleType":   "APQ",
                "rStatus":      "A",
                "mtsn":         this.apqRecord().approvalMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.apqApprovalsService.getMemo(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.apqData.update(d => d ? {...d, descriptionText: data.text} : null);
                }
            });
        }
    }

    loadApqApprovalsGrid() {
        let params: ApqApprovalsListRequestDTO = {
            "apqsn":        this.apqRecord().apqsn,
            "businessUnit": this.userData.businessUnit,
        };
        this.apqApprovalsService.getApqApprovalsList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqApprovalsGridData.set(data.apqApprList ? data.apqApprList : []);
            }
        });
    }

    addRequirement() {
        this.lockApq(this.apqRecord().apqsn);
        this.reassignFindForm.loadComponent()
            .then(element => {
                this.addApprovalGrp.set(true);
                element.showPersonApprovalFindForm(false);
            });
    }

    approvalGroupFindFormGridClickCancel() {
        this.reassignFindForm.loadComponent()
            .then(element => {
                element.assigneeModelClickCancel()
            })
        this.unlockApq(this.apqRecord().apqsn);
    }

    getAsmntOrder() {
        let order = 0;
        this.apqApprovalsGridData().forEach(item => {
            order = Math.max(order, item.asmntOrder);
        });
        return order ? ++order : order;
    }

    createApqApprovalGroup(newApprovalGroupOrLoginId: string) {
        let params: ApqApprovalsCreateOrUpdateRequestDTO = {
            "apqAppr": {
                "apqApprPk":    0,
                "apqsn":        this.apqRecord().apqsn,
                "businessUnit": this.userData.businessUnit,
                "presp":        newApprovalGroupOrLoginId,
                "asmntOrder":   this.getAsmntOrder()
            },
            "businessUnit": this.userData.businessUnit
        };
        this.apqApprovalsService.createOrUpdateApqApproval(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqApprovalsGridData.set(data.apqApprList);
            }
            this.unlockApq(this.apqRecord().apqsn);
        });
    }

    addCommentsAndAttach() {
        this.lockApq(this.apqRecord().apqsn);
        this.previousDescriptionText = this.apqData().descriptionText;
        this.previousAttachmentGrp = this.apqRecord().attachGrpAppr;
        this.updateCommentsAttachSettings.attachmentGrp = this.apqRecord().attachGrpAppr;
        showModal('#approvalCommentsModal');
    }

    saveAttachmentGrpForComment(e: TipAttachmentBarSaveAttachmentGrpEvent) {
        this.updateCommentsAttachSettings.attachmentGrp = e;
    }

    saveCommentsAndAttach() {
        TipAttachmentBarComponent.saveAttachmentBars([ this.updateCommentAttachment() ]).then(() => {
            if (this.updateCommentsAttachSettings.attachmentGrp != this.previousAttachmentGrp || this.apqData().descriptionText != this.previousDescriptionText) {
                let params: ApqApprovalCommentsAttachRequestDTO = {
                    "apqsn":        this.apqRecord().apqsn,
                    "commentsText": this.apqData().descriptionText != this.previousDescriptionText ? this.apqData().descriptionText : null,
                    "commentsMtsn": this.apqRecord().approvalMtsn,
                    "attachGrp":    this.updateCommentsAttachSettings.attachmentGrp != this.previousAttachmentGrp ? this.updateCommentsAttachSettings.attachmentGrp : null,
                    "businessUnit": this.apqRecord().businessUnit,
                };
                this.apqApprovalsService.updateApqApprovalCommentsAndAttach(params).subscribe(data => {
                    this.setApqRecordAndHeader(data.apqRecord);
                    this.unlockApq(this.apqRecord().apqsn);
                    this.commentsAttachSettings.attachmentGrp = this.apqRecord().attachGrpAppr;
                    hideModal('#approvalCommentsModal');
                    this.updateDmWhereUsedList();
                });
            }
        });
    }

    clearCommentsAndAttach() {
        TipAttachmentBarComponent.cancelAttachmentBars([ this.updateCommentAttachment() ]).then(() => {
            this.apqData().descriptionText = this.previousDescriptionText;
            this.unlockApq(this.apqRecord().apqsn);
        });
    }

    getReassignTo() {
        let row = this.apqApprovalsGridData().find(item => {
            if (item.presp != this.selectedRowData().presp && !item.datetimeAppr) {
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
                "responsibleForAppr": this.selectedRowData().presp,
                "userChanged":        true,
                "moduleName":         "APQ"
            };
            this.apqApprovalsService.validateApprovedGrp(params).subscribe(data => {
                if (data.message) {
                    this.changeApprovalCancel();
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.isValid) {
                        hideModal('#changeApprovalModal');
                        this.warningMessage = this.getVariMessage("MARK_LINE_AS_APPROVED");
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData().presp);
                        this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.markAsApproved(true);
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

    setApqRecordAndHeader(apqRecord) {
        this.domain.apqData().apqRecord = apqRecord;
        this.updateSelectedListRow(apqRecord);
        this.setApqDataInScreen(this.domain.apqData());
        this.apqRecord.set(apqRecord);
    }

    markNotApplicable(yes?) {
        if (this.selectedRowData().datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (!yes) {
            this.warningMessage = this.getVariMessage("MARK_NOT_APPLICABLE_WARN");
            this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData().presp);
            this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.markNotApplicable(true);
                }
            });
        } else {
            this.lockApq(this.apqRecord().apqsn);
            let reassignTo = this.getReassignTo();
            let params: ApqApprovalsCreateOrUpdateRequestDTO = {
                "apqAppr":      this.selectedRowData(),
                "businessUnit": this.userData.businessUnit,
                "reassignTo":   reassignTo
            };
            params.apqAppr.approvalStatus = "N/A";
            this.apqApprovalsService.createOrUpdateApqApproval(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.unlockApq(this.apqRecord().apqsn);
                } else {
                    this.apqApprovalsGridData.set(data.apqApprList);
                    if (data.apqRecord) {
                        this.setApqRecordAndHeader(data.apqRecord);
                    }
                    if (!reassignTo) {
                        this.processToNextStatus();
                    } else {
                        this.unlockApq(this.apqRecord().apqsn);
                    }
                }
            });
        }
    }

    processToNextStatus() {
        this.domain.dispatchEvent("PROCESS_TO_NEXT_STATUS");
    }

    markAsApproved(yes?) {
        if (this.selectedRowData().datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (!yes) {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData().presp,
                "moduleName":         "APQ"
            };
            this.apqApprovalsService.validateApprovedGrp(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.isValid) {
                        this.warningMessage = this.getVariMessage("MARK_LINE_AS_APPROVED");
                        this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData().presp);
                        this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.markAsApproved(true);
                            }
                        });
                    } else {
                        showModal('#changeApprovalModal');
                    }
                }
            });
        } else {
            this.lockApq(this.apqRecord().apqsn);
            let reassignTo = this.getReassignTo();
            let params: ApqApprovalsCreateOrUpdateRequestDTO = {
                "apqAppr":      this.selectedRowData(),
                "businessUnit": this.userData.businessUnit,
                "reassignTo":   reassignTo
            };
            params.apqAppr.approvalStatus = "ACC";
            this.apqApprovalsService.createOrUpdateApqApproval(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.unlockApq(this.apqRecord().apqsn);
                } else {
                    this.apqApprovalsGridData.set(data.apqApprList);
                    if (data.apqRecord) {
                        this.setApqRecordAndHeader(data.apqRecord);
                    }
                    if (!reassignTo) {
                        this.processToNextStatus();
                    } else {
                        this.unlockApq(this.apqRecord().apqsn);
                    }
                }
            });
        }
    }

    markAsReject(yes?) {
        if (this.selectedRowData().datetimeAppr) {
            this.showMessageBox("APPROVAL_HAS_ALREADY_BEEN_MARKED", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (!yes) {
            this.warningMessage = this.getVariMessage("MARK_LINE_AS_REJECT");
            this.warningMessage = this.warningMessage.replace("%1%", this.selectedRowData().presp);
            this.showMessageBox(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.markAsReject(true);
                }
            });
        } else {
            this.lockApq(this.apqRecord().apqsn);
            let params: ApqApprovalsCreateOrUpdateRequestDTO = {
                "apqAppr":      this.selectedRowData(),
                "businessUnit": this.userData.businessUnit
            };
            params.apqAppr.approvalStatus = "REJ";
            this.apqApprovalsService.createOrUpdateApqApproval(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.apqApprovalsGridData.set(data.apqApprList);
                }
                this.unlockApq(this.apqRecord().apqsn);
            });
        }
    }

    getApprovalsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.apqApprovalsGridContainer);
        gridConfig.columns = this.apqApprovalsService.getApprovalsGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.sorting = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.apqApprovalsGridData() && this.apqApprovalsGridData().length > 0) {
                let dataGrid =  e.component;
                if (dataGrid) {
                    let keys = dataGrid.getSelectedRowKeys();
                    if (keys.length == 0) {
                        dataGrid.selectRowsByIndexes([0]);
                        this.selectedRowData.set(dataGrid.getSelectedRowsData()[0]);
                    }
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.selectedRowData.set(e.component.getSelectedRowsData()[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedRowData.set(e.data);
            }
        };
        gridConfig.onRowPrepared = (e) => {
            if (e.rowType != 'data') {
                return;
            }
            $(e.rowElement).addClass('myRow').data('keyValue', e.key);
        };
        gridConfig.hoverStateEnabled = true;
        gridConfig.stateStoring = this.apqApprovalsGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.apqApprovalsGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.rowDragging = {
            allowReordering: this.apqPwadmin().alwApprGroupAdd == "T" && !this.apqData().recordAlreadyLocked,
            onReorder: this.handleApprovalReorder.bind(this),
            showDragIcons: false
        };
        return gridConfig;
    }
    handleApprovalReorder(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.apqApprovalsGridData().indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.apqApprovalsGridData().indexOf(e.itemData);
        const draggingRowKey = this.apqApprovalsGridData()[draggingIndex];
        const targetRowKey = this.apqApprovalsGridData()[targetIndex];
        if (draggingRowKey.revision == this.currentRevision() && targetRowKey.revision == this.currentRevision()) {
            let draggingSequence = draggingRowKey.asmntOrder;
            let targetSequence = targetRowKey.asmntOrder;
            let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
            let moveTo = lodash.cloneDeep( targetRowKey );
            this.apqApprovalsGridData().forEach(row => {
                if (row.asmntOrder > Math.min(targetSequence, draggingSequence) && row.asmntOrder < Math.max(targetSequence, draggingSequence)) {
                    row.asmntOrder += draggingDirection;
                }
            });
            this.apqApprovalsGridData()[targetIndex].asmntOrder += draggingDirection;
            this.apqApprovalsGridData()[draggingIndex].asmntOrder = moveTo.asmntOrder;
            this.apqApprovalsGridData().splice(draggingIndex, 1);
            this.apqApprovalsGridData().splice(targetIndex, 0, draggingRowKey);
            this.apqApprovalsGrid().getGridInstance().refresh();
            this.apqApprovalsGrid().getGridInstance().repaint();
            this.saveSortedApprovals();
        }
    }

    saveSortedApprovals() {
        let params: ApqApprovalsListSaveRequestDTO = {
            "apqsn":        this.apqRecord().apqsn,
            "apqApprList":  this.apqApprovalsGridData(),
            "businessUnit": this.userData.businessUnit
        };
        this.apqApprovalsService.saveApprovalList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqApprovalsGridData.set(data.apqApprList);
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
        const currentSettings = this.updateCommentAttachment().settings();
        this.updateCommentsAttachSettings = {
            ...currentSettings,
            prevAttachGrp: this.previousAttachmentGrp,
            attachmentGrp: this.apqRecord().attachGrpAppr,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.apqRecord().apqPn,
                null, "Approval Comments", this.apqRecord().apqsn)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.updateCommentsAttachSettings],
            this.updateCommentAttachment().attachmentService,
            this.updateCommentAttachment().lang()
        );
    }

    canAddApprovalGroup(): boolean {
        return this.isStatusViewOnly() || this.domain.currentRecordLockedByOther();
    }

    canAddNewRequirements(): boolean {
        return this.canAddApprovalGroup() || this.apqPwadmin().alwApprGroupAdd =='F';
    }

    canMarkRequirementAsNotApplicable(): boolean {
        return this.canAddApprovalGroup() || this.apqPwadmin().apprOverride == 'F';
    }

    updateApqDataDescriptionText(value: string): void {
        this.apqData.update(d => d ? {...d, descriptionText: value} : {descriptionText: value} as ApqApprovalData);
    }
}
