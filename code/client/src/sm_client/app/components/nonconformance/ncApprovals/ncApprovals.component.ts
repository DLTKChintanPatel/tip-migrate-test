import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, viewChild, effect, signal, computed } from "@angular/core";
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { NonconformanceCommonController } from "../nonconformanceCommon.controller";
import NonconformanceService from "../nonconformance.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import NonconformanceDomain from "../nonconformance.domain";
import { NcApprovalsService } from "./ncApprovals.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { DxHtmlEditorComponent } from "devextreme-angular/ui/html-editor";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { NcApprovalsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncApprovalsListRequestDTO.model";
import { NcAppr } from "src/sm_client/app/common/dataservice/domain/ncAppr.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import config from "devextreme/core/config";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { dateToFrmtDate, dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import * as lodash from 'lodash';
import { NCApprovalCommentsRequestDTO } from "src/sm_client/app/common/dataservice/dto/nCApprovalCommentsRequestDTO.model";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { isNullOrEmpty, isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { NcSortApprovalRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncSortApprovalRequestDTO.model";
import { RowDraggingReorderEvent } from "devextreme/ui/data_grid";
import { ValidateApprovedGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

@Component({
    selector: 'nc-approvals',
    templateUrl: './ncApprovals.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        ReassigneeFindFormComponent,        
        TipAttachmentBarComponent,        
        DxHtmlEditorModule,        
        FormsModule,
        GridComponent
    ]
})
export class NcApprovalsComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {

	loginIdGrid = viewChild.required<GridComponent>('loginIdGrid');
	ncApprovalsGrid = viewChild.required<GridComponent>('ncApprovalsGrid');
	ncApprovalsGridHelper: GridHelper;

    approvalComments = viewChild.required<DxHtmlEditorComponent>("approvalComments");
    instructionComments = viewChild.required<DxHtmlEditorComponent>("instructionComments");

    updateCommentsAttachment = viewChild.required<TipAttachmentBarComponent>("updateCommentsAttachment");
    commentsAttachment = viewChild.required<TipAttachmentBarComponent>("commentsAttachment");
	updateCommentsAttachSettings: TipAttachmentSettings;
	commentsAttachSettings: TipAttachmentSettings;

    reassignFindFormRef = viewChild(ReassigneeFindFormComponent);
	
	// ✨ Signal properties
	private stateName = signal<string>('');
	private stateParams = signal<any>(null);
	readonly ncApprovalsGridContainer: string = "ncApprovalsGridContainer";  // Public for template
	ncApprovalsGridData = signal<NcAppr[]>([]);
	currentRevision = signal<string>("");
	ncApprovalsgridCanEdit = signal<boolean>(false);
	forceLoginChange: () => void;
	ncApprovalsGridConfig = signal<TipGridConfig<NcAppr>>(null);
	ApprUserName = signal<string>('');  // Public for template access
	addApprovalGrp = signal<boolean>(false);
	isStatusViewOnly = signal<boolean>(false);
	selectedRowData = signal<NcAppr>(null);
	ncRowData = signal<NcAppr>(null);
	previousComments = signal<string>(null);
	previousMemoAttachement = signal<number>(null);
	nextStatusAssignee = signal<string>(null);
	loginIdGridData = signal<GApprGroupsToLoginRel[]>([]);
	loginIdGridConfig = signal<TipGridConfig<GApprGroupsToLoginRel>>(null);
	assignToTemp = signal<string>(null);
	approveStatus = signal<string>(null);
	doProcessToNextStatus = signal<boolean>(false);
	readonly loginIdContainer: string = 'loginIdContainer';  // Public for template
	nextOrder = signal<number>(0);
	ApprPassword = signal<string>('');  // Public for template access
	thisContext = this;  // ✨ Required for child components that need parent scope reference
    splittedWarningMsgs = signal<string[]>([]);
	private isProcessing = signal<boolean>(false);
    apprRejectReasons = signal<any[]>([]);
	apprRejectReason = signal<any>(null);
	apprRejectComment = signal<string>('');
	apprRejectReasonConfirmed: boolean;
	apprRejectCommentConfirmed: boolean;
	reqApprRejectReason = signal<boolean>(false);
	reqApprRejectComment: boolean;

	// Methods for derived state (use regular methods to correctly track plain class properties)
	allApprovalsCompleted(): boolean {
		const data = this.ncApprovalsGridData();
		const currentRev = this.ncRecord?.ncRev;

		if (!data || data.length === 0) return false;

		const currentRevApprovals = data.filter(item => item.revision === currentRev);
		return currentRevApprovals.length > 0 && currentRevApprovals.every(item => item.datetimeAppr !== null);
	}

	canProcessToNextStatus(): boolean {
		return this.allApprovalsCompleted() &&
			   !this.isProcessing() &&
			   this.ncRecord?.ncStatus === 'WA';
	}

	canCurrentUserApprove = computed(() => {
		const selected = this.selectedRowData();
		return selected &&
			   selected.presp === this.userData.loginId &&
			   !selected.approvalStatus;
	});

	isApprovalsGridReady = computed(() => {
		const data = this.ncApprovalsGridData();
		const config = this.ncApprovalsGridConfig();  // ✨ Signal accessor
		return !!config && data.length > 0;
	});

	isApprovalActionDisabled(): boolean {
		return !this.domain.userHasEditAccess() ||
			   this.isStatusViewOnly() ||
			   (this.selectedRowData()?.revision !== this.ncRecord?.ncRev) ||
			   !this.domain.relatedNcTypeAllowsEdit() ||
			   !!this.selectedRowData()?.approvalStatus;
	}

	constructor(public domain: NonconformanceDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public nonconformanceService: NonconformanceService, private ncApprovalsService: NcApprovalsService, router: Router) {
        super('ncDiscrepancy', domain, tipSharedService, notificationService, nonconformanceService, router);

        // Setup effect for lazy-loaded component
        effect(() => {
            const comp = this.reassignFindFormRef();
            if (comp) this.reassignFindForm.componentSetter(comp);
        });

			this.internalUser = (this.userData.restrictSupplier == null ? true : false);
			this.ncData = {};
			this.ncRecord = {};
			// ✨ thisContext removed - not needed with signals
	}


	ngOnInit(): void {
		super.onInit();
		this.stateName.set(this.tipSharedService.stateInfoService.getCurrentState());  // ✨ Signal setter
		this.stateParams.set(this.tipSharedService.navigationService.getCurrentParams());  // ✨ Signal setter
		this.siState = this.domain.getSiStateData();
		
		this.setIsStatusViewOnly(false);

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.isStatusViewOnly.set(true);
        });
		
		this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            this.ncRecordChangedEvent();
        });
		
		this.subscribeToEventQueueService(this.domain, "NC_RECORD_SAVE", () => {
			this.saveData();
        });
		
		this.subscribeToEventQueueService(this.domain, "NC_RECORD_PROCESS", () => {
			this.process(true, true);
		});

		if (this.stateParams()?.reverse) {  // ✨ Signal accessor
			this.handleReverse();
		}
		config({
			forceIsoDateParsing: false,
		})

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.navigateWithReload(this.router.url, {});
        });
	}

	ngOnDestroy(): void {
		super.onDestroy();
		config({
			forceIsoDateParsing: true,
		})
	}

	ngAfterViewInit(): void {
		this.setEditorConfig();
        this.ensureDomainNcDataLoaded().then(() => {
            this.loadData();
		if (!isObjectNullOrEmpty(this.lang())) {
                this.ncApprovalsGridConfig.set(this.getApprovalsGridConfig());
            } else {
                this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                    this.lang.set(this.tipSharedService.angularDataService.returnLanguage());
                    this.ncApprovalsGridConfig.set(this.getApprovalsGridConfig());
                });
            }
        });
	}

    loadData(): void {
        // No need to check where it came from, ncList always loads current record
        this.ncData = this.domain.ncData();
        this.ncRecord = this.ncData.ncRecord;
        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.ncType();
        this.ncPwAdmin = this.domain.pwAdmin();

        if (this.userData.restrictSupplier) {
            this.getDefaultContacts();
        }

        if (!this.canEditThisRecord(this.ncRecord) || this.isShopFloorNcViewOnly()) {
            this.setIsStatusViewOnly(false);
        }

		if (this.ncRecord) {
			this.checkRecordLockStatus(this.ncRecord.ncsn).then(data => {
				if (!this.objectIsEmpty(data)) {
					if (data.message) {
						this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
					} else if (data.isLocked && this.domain.lockedByOther()) {
						this.setIsStatusViewOnly(false);
						if (data.lockedBy != this.userData.loginId) {
                            this.isStatusViewOnly.set(true);
							let warningMessage = generateRecordLockInfoMessage(this.lang(), data);
							this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
						}
					} else {
						if (this.notificationService) {
							this.manageSubscription("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this, this.domain.topicSubscribers(), this.notificationService);
						}
					}
				}
			});
		}

        if ((this.ncRecord && this.ncRecord.ncsn) || this.domain.getIsStateFromNcUIConfig() == true) {
            this.activate();
        } else {
            if (this.domain.isNcUpdating() || this.domain.isNcCreating()) {
				this.showNcApprovalsWarning(this.lang().SAVE_IDENTIFICATION_FIRST);
            }
        }
    }

    activate(): void {
        super.activate();
        this.initAttachmentBars();
        this.ApprUserName.set(this.userData.loginId);  // ✨ Signal setter
        if (this.ncRecord) {
            this.loadNCApprovalsGrid();
            this.commentsAttachSettings.attachmentGrp = this.ncRecord.attachGrpAppr;
            this.updateWithNcRecord(this.ncRecord);
        }
        this.addApprovalGrp.set(false);
        if (this.ncRecord) {
            this.allowAccess();
            if (this.ncRecord.approvalMtsn) {
                this.loadCommentMemoText();
            }
        }
        this.getApprRejectReasons();
    }

    initAttachmentBars(): void {
        this.commentsAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.updateCommentsAttachSettings = {
            "isViewOnly":          false,
            "moduleType":          "NC",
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
        this.domain.allAttachmentBarComponents.set([ this.updateCommentsAttachment() ]);
    }

	getApprRejectReasons() {
		let params = {
			"apprRejectQuery": {
				"apprRejectReason": null,
				"apprRejectDesc": null,
				"appliesToCa": null,
				"appliesToCh": null,
				"appliesToDm": null,
				"appliesToNc": 'T'
			},
			"rStatus": "A",
			"businessUnit": this.userData.businessUnit
		};
		this.ncApprovalsService.getApprRejectList(params)
			.subscribe(data => {
				if (data.message) {
					this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					const list = data.apprRejectList;
					for (let reason of list) {
						if (reason.apprRejectDesc) {
							reason.apprRejectText = `${reason.apprRejectReason} - ${reason.apprRejectDesc}`;
						} else {
							reason.apprRejectText = reason.apprRejectReason;
						}
					}
					list.sort((first, second) => {
						return first.apprRejectText.localeCompare(second.apprRejectText);
					});
					this.apprRejectReasons.set(list);
				}
			});
	}

    allowAccess(): void {
        /*Based on menu item access set following flag
        For accessType == "E" default permissions will apply*/
        if (!this.userData.menuAccessMap.NCtsApprovals349) {
			this.tipSharedService.messageDialogBoxService.show(this.lang().NOT_AUTHORIZED_NC_WA, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (this.userData.menuAccessMap.NCtsApprovals349.accessType == "E") {
            this.setIsStatusViewOnly(false);
        } else if (this.userData.menuAccessMap.NCtsApprovals349.accessType == "V") {
            this.setIsStatusViewOnly(true);
        }
        if ((this.ncRecord.ncStatus != "WA") || (this.ncData.recordAlreadyLocked)) {
            this.setIsStatusViewOnly(true);
        }
        if (this.domain.readOnlyForSupplierRestrictedUser()) {
            this.setIsStatusViewOnly(true);
        }
    }

    setIsStatusViewOnly(disabled: boolean): void {
        this.isStatusViewOnly.set(disabled);
        this.domain.processEnabled.set(!disabled);
        if (this.isStatusViewOnly()) {
            if (this.ncRecord && this.ncRecord.ncsn > 0) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        }
    }

    unlockRecord(): void {
        super.unlockNc(this.ncRecord.ncsn);
    }

    getIsStatusViewOnly(): boolean {
        return this.isStatusViewOnly();
    }

    getApprovalsGridConfig(): TipGridConfig<NcAppr> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncApprovalsGridContainer);
        gridConfig.columns = this.ncApprovalsService.getApprovalsGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.selectedRowData.set(e.data);
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (e.component) {
                var keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                    this.ncRowData.set(e.component.getSelectedRowsData()[0]);
                    this.selectedRowData.set(this.ncRowData());
                } else if (keys.length > 0) {
                    this.ncRowData.set(e.component.getSelectedRowsData()[0]);
                    this.selectedRowData.set(this.ncRowData());
                }
            }

            if (this.ncApprovalsGridData() && !this.isProcessing()) {
                if (this.ncApprovalsGridData().length > 0 && this.ncRecord.ncStatus == "WA") {
                    this.process(this.stateParams()?.canAutoProcess);  // ✨ Signal accessor with optional chaining
                }
            }
        };
        gridConfig.onRowPrepared = (e) => {
            if (e.rowType != 'data') {
                return;
            }
			// Could not migrate, not sure what is the functionality
            // e.rowElement.addClass('myRow').data('keyValue', e.key); 
        };
		gridConfig.rowDragging = {
            allowReordering: this.ncPwAdmin.alwApprGroupAdd == "T" && !this.ncData.recordAlreadyLocked,
            onReorder: this.handleApprovalReorder.bind(this),
            showDragIcons: false
        };
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }
	
    handleApprovalReorder(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const currentData = this.ncApprovalsGridData();
        const targetIndex = currentData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = currentData.indexOf(e.itemData);
        const draggingRowKey = currentData[draggingIndex];
        const targetRowKey = currentData[targetIndex];
        if (draggingRowKey.revision == this.currentRevision() && targetRowKey.revision == this.currentRevision()) {
            let draggingSequence = draggingRowKey.asmntOrder;
            let targetSequence = targetRowKey.asmntOrder;
            let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
            let moveTo = lodash.cloneDeep( targetRowKey );
            this.ncApprovalsGridData.update(arr => {
                arr.forEach(row => {
                    if (row.asmntOrder > Math.min(targetSequence, draggingSequence) && row.asmntOrder < Math.max(targetSequence, draggingSequence)) {
                        row.asmntOrder += draggingDirection;
                    }
                });
                arr[targetIndex].asmntOrder += draggingDirection;
                arr[draggingIndex].asmntOrder = moveTo.asmntOrder;
                arr.splice(draggingIndex, 1);
                arr.splice(targetIndex, 0, draggingRowKey);
                return arr;
            });
            this.ncApprovalsGrid().getGridInstance().refresh();
            this.ncApprovalsGrid().getGridInstance().repaint();
            this.sortApprovals();
        }
    }

    loadNCApprovalsGrid(): void {
        let param: NcApprovalsListRequestDTO = {
            "ncsn":         this.ncData.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
        };
        this.ncApprovalsService.getNCApprovalsData(param)
            .subscribe(data => {
                if (data.message) {
					this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.ncApprovalsGridData.set(data.approvalsResponseDTO);
                    this.getCurrentRevision(this.ncApprovalsGridData());
                    this.changeSelection(this.ncApprovalsGridData());
                }
            });
    }

    changeSelection(ncApprovalsGridData: NcAppr[]): void {
        for (let record of ncApprovalsGridData) {
            if (record.approvalStatus == null || record.approvalStatus != 'ACC') {
                let dataGrid = this.ncApprovalsGrid().getGridInstance();
                dataGrid.selectRows([record], false);
                dataGrid.refresh();
                break;
            }
        }
    }

    getCurrentRevision(data: NcAppr[]): void {
        let revisions = [];
        for (let i = 0; i < data.length; i++) {
            revisions.push(data[i].revision);
        }
        revisions.sort();
        let result = revisions[revisions.length - 1];
        this.currentRevision.set(result);
    }

    loadCommentMemoText(): void {
        let descriptionMemoReqDto: MemoRequestDTO = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         this.ncRecord.approvalMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0) {
            this.ncApprovalsService.getMemoText(descriptionMemoReqDto)
                .subscribe(data => {
                    this.ncData.descriptionText = data.text;
                    this.previousComments.set(this.ncData.descriptionText);
                });
        } else {
            this.ncData.descriptionText = '';
            this.previousComments.set('');
        }
    }

    addMemoText(): void {
        this.previousComments.set(this.ncData.descriptionText);
        this.previousMemoAttachement.set(this.ncRecord.attachGrpAppr);
        this.updateCommentsAttachSettings.attachmentGrp = this.ncRecord.attachGrpAppr;
        super.lockNc(this.ncRecord.ncsn);
		showModal("#approvalCommentsModel");
    }

    saveComments(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents()).then(() => {
            let coRecordParams = lodash.cloneDeep(this.ncRecord);
            coRecordParams.ncDateCreat = coRecordParams.ncDateCreat ? dateToFrmtDateDetailed(coRecordParams.ncDateCreat) : null;
            coRecordParams.dueDate = coRecordParams.dueDate ? dateToFrmtDate(coRecordParams.dueDate) : null;
            let descriptionMemoReqDto: NCApprovalCommentsRequestDTO = {
                "ncsn":                this.ncRecord.ncsn,
                "approvalDescription": this.ncData.descriptionText,
                "approvalMtsn":        this.ncRecord.approvalMtsn,
                "businessUnit":        this.userData.businessUnit,
                "ncRecord":            coRecordParams
            };
            this.ncApprovalsService.updateApprovalComment(descriptionMemoReqDto)
                .subscribe(data => {
                    this.ncRecord = data.ncRecord;
                    this.domain.ncData.update(d => ({ ...d, ncRecord: this.ncRecord }));
                    super.unlockNc(this.ncRecord.ncsn);
                    this.previousComments.set(this.ncData.descriptionText);
                    this.previousMemoAttachement.set(this.ncRecord.attachGrpAppr);
                    hideModal('#approvalCommentsModel');
                    this.updateDmWhereUsedList();
                });
        });
    }
    addRequirement(): void {
        super.lockNc(this.ncRecord.ncsn);
        this.addApprovalGrp.set(true);
		this.reassignFindForm.loadComponent()
            .then(element => {
                this.addApprovalGrp.set(true);
                element.showPersonApprovalFindForm(false);
            });
    }

    saveCommentAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.ncRecord.attachGrpAppr = attachmentGrp;
    }

    process(canAutoProcess: boolean = false, processButtonPressed: boolean = false): void {
        // Block if already processing
        if (this.isProcessing()) {
            return;
        }

        if (canAutoProcess) {
            // Set the flag at the start of processing
            this.isProcessing.set(true);

            let approvedList = [];
            for (let i = 0; i < this.ncApprovalsGridData().length; i++) {
                if (this.ncApprovalsGridData()[i].revision == this.ncRecord.ncRev) {
                    approvedList.push(this.ncApprovalsGridData()[i].datetimeAppr);
                }
            }
            let count = 0;
            for (let j = 0; j < approvedList.length; j++) {
                if (approvedList[j] == null) {
                    count = count + 1;
                }
            }
            if (count == 0) {
                this.processToNextNcStatus();
                // Flag will be cleared after status change or in error handler
            } else {
                // Clear flag if processing doesn't proceed
                this.isProcessing.set(false);
                if (processButtonPressed) {
                    this.warningMessage = this.lang().ALL_RECORDS_MUST_BE_APPROVED;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        }
    }

    processToNextNcStatus(): void {
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.ncApprovalsService.getNextStatusAssignTo(params).subscribe(
            data => {
                if (data.message) {
                    // Clear flag on error
                    this.isProcessing.set(false);
                    this.showNcApprovalsWarning(data.message);
                } else {
                    if (data.approvalGroup && data.approvalGroup.length > 0) {
                        this.nextStatusAssignee.set(data.approvalGroup);
                        if (this.nextStatusAssignee() === this.nextStatusAssignee().toLowerCase()) {
                            this.ncRecord.ncWhoResp = this.nextStatusAssignee();
                            this.processToNextStatus();
                        } else {
                            let params: ApprovalGroupRequestDTO = {
                                "businessUnit":  this.userData.businessUnit,
                                "approvalGroup": this.nextStatusAssignee()
                            };
                            this.ncApprovalsService.getApprovalData(params)
                                .subscribe(result => {
                                    if (result.message) {
                                        // Clear flag on error
                                        this.isProcessing.set(false);
                                        this.showNcApprovalsWarning(result.message);
                                    } else {
                                        this.loginIdGridData.set(result.loginIdList);
                                        if (this.loginIdGridData() && this.loginIdGridData().length > 0) {
                                            this.loginIdGridConfig.set(this.getLoginIdGridConfig());  // ✨ Signal setter
                                            this.doProcessToNextStatus.set(true);
                                            this.approveStatus.set("");
                                            showModal('#loginIdModal');
                                            // Keep flag set as user will continue processing
                                        } else {
                                            this.ncRecord.ncWhoResp = result.approvalGroup;
                                            this.processToNextStatus();
                                        }
                                    }
                                }, error => {
                                    // Clear flag on HTTP error
                                    this.isProcessing.set(false);
                                });
                        }
                    } else {
                        this.processToNextStatus();
                    }
                }
            },
            error => {
                // Clear flag on HTTP error
                this.isProcessing.set(false);
            }
        );
    }

    handleReverse(): void {
        let nextStatusAssignee = this.ncRecord.ncWhoResp;
        if (nextStatusAssignee === nextStatusAssignee.toLowerCase()) {
            this.ncRecord.ncWhoResp = nextStatusAssignee;
        } else {
            let params: ApprovalGroupRequestDTO = {
                "businessUnit":  this.userData.businessUnit,
                "approvalGroup": nextStatusAssignee
            };
            this.ncApprovalsService.getApprovalData(params)
                .subscribe(appData => {
                    if (appData.message) {
                        if (this.lang()[appData.message]) {
                            this.warningMessage = this.lang()[appData.message];
                        } else {
                            this.warningMessage = appData.message;
                        }
						this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.loginIdGridData.set(appData.loginIdList);
                        if (this.loginIdGridData() && this.loginIdGridData().length > 0) {
                            this.loginIdGridConfig.set(this.getLoginIdGridConfig());  // ✨ Signal setter
                            this.doProcessToNextStatus.set(false);
							this.approveStatus.set("");
                            showModal('#loginIdModal');
                        } else {
                            this.ncRecord.ncWhoResp = appData.approvalGroup;
                            super.setHeaderInfo(this.ncRecord);
                            this.domain.isNcUpdating.set(true);
                            super.saveNcData(this.ncRecord);
                        }
                    }
                });
        }
    }

    getLoginIdGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdContainer);
        gridConfig.columns = this.ncApprovalsService.getLoginIdGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (e.component) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    e.component.selectRowsByIndexes([0]);
                    this.setData(e.component.getSelectedRowsData()[0]);
                } else {
                    this.setData(e.component.getSelectedRowsData()[0]);
                }
            }
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setData(e.data);
            }
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData(data: GApprGroupsToLoginRel): void {
        if (data) {
            this.assignToTemp.set(data.loginid);
        }
    }

    loginIdModalClickOk(): void {
        hideModal('#loginIdModal');
		if (!isNullOrEmpty(this.approveStatus())) {
			this.forceLoginIdModalClickOk();
		} else {
			this.ncRecord.ncWhoResp = this.assignToTemp();
			if (this.doProcessToNextStatus()) {
				this.processToNextStatus();
			} else {
				super.setHeaderInfo(this.ncRecord);
				this.domain.isNcUpdating.set(true);
				super.saveNcData(this.ncRecord);
			}
		}
		this.approveStatus.set("");
    }

    processToNextStatus(userAcceptedAllWarnings?: boolean): void {
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                    this.ncRecord.ncsn,
            "businessUnit":            this.userData.businessUnit,
            "loginId":                 this.userData.loginId,
            "ncWhoResp":               this.ncRecord.ncWhoResp,
            "userAcceptedAllWarnings": userAcceptedAllWarnings
        };
        this.ncApprovalsService.processToNextNcStatus(params)
            .subscribe(
                data =>{
                    if (data.message && data.message.includes("PROCESSING_NC_TYPE_TO_CLOSE_STATUS_NOT_ALLOWED")) {
                        // Clear flag on error
                        this.isProcessing.set(false);
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        if (data.message == "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                            // Clear flag on error
                            this.isProcessing.set(false);
                            this.warningMessage = this.lang().DISPOSITION_PREVENT_CLOSURE_ON_WCL;
                            this.showNcApprovalsWarning();
                        } else if (data.message.includes(this.lang().A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                            // Clear flag on error
                            this.isProcessing.set(false);
                            this.warningMessage = data.message;
                            this.showNcApprovalsWarning();
                        } else if (data.message && data.messageType == "WARNING") {
                            // Keep flag set for warning messages that allow continuation
                            this.splittedWarningMsgs.set(data.message.split("%split%"));
                            this.showNextSplittedWarningMessage();
                        } else {
                            // Clear flag on error
                            this.isProcessing.set(false);
                            this.warningMessage = this.lang().COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                            this.showNcApprovalsWarning();
                        }
                    } else {
                        if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                            this.warningMessage = this.lang().IP_MOD_LINK_CAN_NOT_BE_COMPLETED;
                            this.showNcApprovalsWarning();
                        }
                        let reqParams: NonconformanceGetRequestDTO = {
                            "ncnumber":       this.ncRecord.ncnumber,
                            "loginId":        this.userData.loginId,
                            "businessUnit":   this.userData.businessUnit,
                            "ncsn":           this.ncRecord.ncsn,
                            "siteCode":       this.ncRecord.siteCode,
                            "supplierNumber": this.ncRecord.ncSupplier,
                            "securityGroups": this.userData.securityGroups
                        };
                        this.ncApprovalsService.getNcRecord(reqParams)
                            .subscribe(ncData => {
                                if (ncData.message) {
                                    // Clear flag on error
                                    this.isProcessing.set(false);
                                    this.warningMessage = ncData.message;
                                    this.showNcApprovalsWarning();
                                } else {
                                    this.domain.ncData.set(ncData);
                                    this.ncRecord = ncData.ncRecord;
                                    this.updateWithNcRecord(this.ncRecord);
                                    // Based on NC status change the state
                                    this.changeState();
                                }
                            }, error => {
                                // Clear flag on HTTP error
                                this.isProcessing.set(false);
                            });
                    }
                },
                error => {
                    // Clear flag on HTTP error
                    this.isProcessing.set(false);
                }
            );
    }

    changeState(): void {
        // Clear the processing flag as the process is complete
        this.isProcessing.set(false);

        this.clearSelectedLetterAndLine();
        if (this.ncRecord.ncStatus == 'WA') {
            super.navigateToPage('ncapprovals');
        } else if (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS') {
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyClsPop == 'T'  && this.ncRecord.ncStatus == 'WCL' && this.ncType.typeClsPopup == 84 && this.ncRecord.ncStatus == 'WCL') : false;
            super.navigateToPage( 'ncclosure' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
        } else if (this.ncRecord.ncStatus == 'WCA') {
            let isAutoDisplayPopup84 = this.ncType ? (this.ncType.frcDsplyCaPop == 'T' && this.ncType.typeCaPopup == 84) : false;
            super.navigateToPage( 'nccausecorrectiveaction' , { "autoDisplayPopup84": isAutoDisplayPopup84 });
        }
        if (this.domain.isShopFloorNc()) {
            this.tipSharedService.appDomain.dispatchEvent('UPDATE_STEP_NC_STATUS');
        }
    }

    createNCApprovalGroup(newWhoResp: string,  approvalGroup: string): void {
        this.incrementOrd();
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                       this.ncRecord.ncsn,
            "enableApprovalByLocateCode": this.ncType.enableApprovalRelation == 'T' ? true : false,
            "locateCode":                 this.ncRecord.ncLocation,
            "businessUnit":               this.userData.businessUnit,
            "loginId":                    this.userData.loginId,
            "groupId":                    approvalGroup ? approvalGroup : newWhoResp,
            "asmntOrder":                 this.nextOrder(),
            "markNoNaAppr":               this.ncApprovalsGridData && this.ncApprovalsGridData().length > 0 ? "F" : "T",
            "isCreateApprovalGroup":      true,
            "ncWhoResp":                  this.userData.loginId
        };
        this.ncApprovalsService.createOrUpdateNcApproval(params).subscribe(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.lang()[message];
                }
                this.showNcApprovalsWarning();
            } else {
                hideModal('#findAssigneeModel');
                this.ncData.ncRecord = data.ncRecord;
                this.domain.ncData.update(d => ({ ...d, ncRecord: data.ncRecord }));
                this.updateWithNcRecord(this.ncData.ncRecord);
                super.unlockNc(this.ncRecord.ncsn);
                super.navigateToPage('ncapprovals', {}, true);
            }
        });
    }

    approvalGroupFindFormGridClickCancel(): void {
        super.unlockNc(this.ncRecord.ncsn);
    }

    incrementOrd(): void {
        let orders = [];
        for (var i = 0; i < this.ncApprovalsGridData().length; i++) {
            orders.push(this.ncApprovalsGridData()[i].asmntOrder);
        }
        orders.sort();
        let lastOrder = orders.slice(-1).pop();
        this.nextOrder.set(lastOrder + 1);
    }

    sortApprovals(): void {
        let sortApprovalsReqDto: NcSortApprovalRequestDTO = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "ncApprList":   this.ncApprovalsGridData()
        };
        this.ncApprovalsService.sortApprovals(sortApprovalsReqDto)
            .subscribe(() => {
                this.loadNCApprovalsGrid();
            });
    }

    markNotApplicable(markedTrue: boolean = false, approvalGroup: string = ""): void {
        super.lockNc(this.ncRecord.ncsn);
        if (!markedTrue) {
			let infoMessage = "Do you wish to mark as 'Not Applicable' the line assigned to " + this.selectedRowData().presp + " ?";
			this.tipSharedService.messageDialogBoxService.show(infoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
				.then(response => {
					if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
						this.markNotApplicable(true);
					} else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
						this.unlockRecord();
					}
				});
        } else {
            let params: NcProcessToNextStatusRequestDTO = {
                "ncsn":           this.ncRecord.ncsn,
                "ncType":         this.ncType.typeCode,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData().presp,
                "ncWhoResp":      this.userData.loginId,
                "approvalStatus": "N/A",
                "ncApprPk":       this.selectedRowData().ncApprPk,
                "asmntOrder":     this.selectedRowData().asmntOrder,
                "revision":       this.selectedRowData().revision,
                "markNoNaAppr":   this.selectedRowData().markNoNaAppr,
                //"apprGroup":      this.selectedRowData().presp
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.ncApprovalsService.createOrUpdateNcApproval(params)
                .subscribe(data => {
                    if (data.message) {
                        if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                            this.getApprovalData(data.ncRecord.ncWhoResp, "N/A");
                        } else {
                            this.warningMessage = data.message;
                            this.showNcApprovalsWarning();
                        }
                    } else {
                        this.ncData.ncRecord = data.ncRecord;
                        this.domain.ncData.update(d => ({ ...d, ncRecord: data.ncRecord }));
                        super.setHeaderInfo(this.ncData.ncRecord);
                        super.unlockNc(this.ncRecord.ncsn);
                        super.navigateToPage('ncapprovals', { 'canAutoProcess': true }, true);
                        hideModal('#findAssigneeModel');
                    }
                });
        }
    }

    markAsApprove(clickedYes: boolean = false, approvalGroup: string = ""): void {
        super.lockNc(this.ncRecord.ncsn);
        if (!clickedYes) {
            this.apprModelClear();
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData().presp,
                "moduleName":         "NC",
                "moduleSn":           this.ncRecord.ncsn,
            };
            this.ncApprovalsService.validateApprovedGrp(params)
                    .subscribe(data => {
                        if (data.message) {
                            this.warningMessage = data.message;
                            this.showNcApprovalsWarning();
                        } else {
                            if (data.isValid == true) {
                                //alert('Admin as approver');
                                let markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.userData.loginId + " ?";
								this.showMarkAsApprovedMessage(markAsApprovalMsg);
                            } else if (this.isSamlUserWithSuppressSsoApprovalTurnedOff()) {
                                    window.localStorage.setItem('ncType', this.ncType.typeCode);
                                    window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                    window.localStorage.setItem('groupId', this.selectedRowData().presp);
                                    window.localStorage.setItem('responsibleForAppr', window.localStorage.loginId);
                                    window.localStorage.setItem('approvalStatus', 'ACC');
                                    window.localStorage.setItem('ncApprPk', (this.selectedRowData() && this.selectedRowData().ncApprPk) ? this.selectedRowData().ncApprPk.toString() : "");
                                    window.localStorage.setItem('ncApprPk', (this.selectedRowData() && this.selectedRowData().asmntOrder) ? this.selectedRowData().asmntOrder.toString() : "");
                                    window.localStorage.setItem('revision', this.selectedRowData().revision);
                                    window.localStorage.setItem('markNoNaAppr', this.selectedRowData().markNoNaAppr);
                                    window.localStorage.setItem('apprGroup', approvalGroup ? approvalGroup : '""');
                                    window.localStorage.setItem('userChanged', "true");
                                    window.localStorage.setItem('moduleName', 'NC');
                                    window.localStorage.setItem('ncApprPk', (this.selectedRowData() && this.selectedRowData().ncsn) ? this.selectedRowData().ncsn.toString() : "");
                                    window.localStorage.setItem('ncNumber', this.ncRecord.ncnumber);
                                    super.unlockNc(this.ncRecord.ncsn);
                                    window.open("../saml/login", '_blank');
									showModal('#newuserDetectMessage');
                            } else {
                                showModal('#changeApprovalModel');
                            }
                        }
                    });
        } else {
            let params: NcProcessToNextStatusRequestDTO = {
                "ncsn":           this.ncRecord.ncsn,
                "ncType":         this.ncType.typeCode,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData().presp,
                "ncWhoResp":      this.ApprUserName() ? this.ApprUserName() : this.userData.loginId,  // ✨ Signal accessor
                "approvalStatus": "ACC",
                "ncApprPk":       this.selectedRowData().ncApprPk,
                "asmntOrder":     this.selectedRowData().asmntOrder,
                "revision":       this.selectedRowData().revision,
                "markNoNaAppr":   this.selectedRowData().markNoNaAppr,
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.ncApprovalsService.createOrUpdateNcApproval(params)
                .subscribe(data => {
                    if (data.message) {
                        if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                            this.getApprovalData(data.ncRecord.ncWhoResp, "ACC");
                        } else if (data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_PROJECT_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROJECT_APPR_REL") {
                            let warningMessage = this.lang()[data.message];
                            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                                        this.forceLoginChange = () => {
                                            this.markAsApprove(true);
                                        };
                                        showModal('#changeLoginModel');
                                    }
                                });
                        } else {
                            this.warningMessage = data.message;
                            this.showNcApprovalsWarning();
                        }
                    } else {
                        this.apprModelClear();
                        this.ncData.ncRecord = data.ncRecord;
                        this.domain.ncData.update(d => ({ ...d, ncRecord: data.ncRecord }));
                        super.unlockNc(this.ncRecord.ncsn);
                        super.setHeaderInfo(this.ncData.ncRecord);
                        super.navigateToPage('ncapprovals', { 'canAutoProcess': true }, true);
                    }
                });
        }
    }

    changeLogin(): void {
        hideModal('#changeLoginModel');
        if (!this.ApprUserName() && !this.ApprPassword()) {  // ✨ Signal accessors
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            showModal('#changeLoginModel');
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.ApprUserName(),  // ✨ Signal accessor
                "passwd":             this.ApprPassword(),  // ✨ Signal accessor
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData().presp,
                "userChanged":        true,
                "moduleName":         "NC",
                "moduleSn":           this.ncRecord.ncsn,
            };
            this.ncApprovalsService.validateApprovedGrp(params)
                .subscribe(data => {
                    if (data.message) {
                        hideModal('#changeLoginModel');
                        this.warningMessage = data.message;
                        this.showNcApprovalsWarning();
                        this.apprModelClear();
                    } else {
                        if (data.isValid == true) {
                            let action = this.forceLoginChange;
                            this.forceLoginChange = null;
                            if (action) {
                                action();
                            }
                        } else {
                            this.apprModelClear();
                            showModal('#changeLoginModel');
                        }
                    }
                });
        }
    }

    getApprovalData(record: string, status: string): void {
        let self = this;
        let params: ApprovalGroupRequestDTO = {
            "businessUnit":  this.userData.businessUnit,
            "approvalGroup": record
        };
        this.ncApprovalsService.getApprovalData(params)
            .subscribe(appData =>  {
                if (appData.message) {
                    if (self.lang()[appData.message]) {
                        self.warningMessage = self.lang()[appData.message];
                    } else {
                        self.warningMessage = appData.message;
                    }
                    this.showNcApprovalsWarning();
                } else {
                    this.loginIdGridData.set(appData.loginIdList);
                    if (this.loginIdGridData() && this.loginIdGridData().length > 0) {
                        this.loginIdGridConfig.set(this.getLoginIdGridConfig());  // ✨ Signal setter
                        if (status === "ACC" || status === "REJ" || status === "N/A") {
							this.approveStatus.set(status);
                            showModal('#loginIdModal');
                        }
                    } else {
                        if (status === "ACC") {
                            this.markAsApprove(true, record);
                        } else if (status === "REJ") {
                            this.markAsReject(true, record);
                        } else if (status === "N/A") {
                            this.markNotApplicable(true, record);
                        }
                    }
                }
            });
    }

    loginIdModalClickCancel(): void {
        //do nothing else for now this might be disabled in the future - rjs
        // Clear the processing flag when user cancels
        this.isProcessing.set(false);
        super.unlockNc(this.ncRecord.ncsn);
        hideModal('#loginIdModal');
    }

    forceLoginIdModalClickOk(): void {
		switch (this.approveStatus()) {
			case "ACC":
				this.markAsApprove(true, this.assignToTemp());
				break;
			case "REJ":
				this.markAsReject(true, this.assignToTemp());
				break;
			case "N/A":
				this.markNotApplicable(true, this.assignToTemp());
				break;
		}
    }

    //copyed functionality not ideal but works for now
    markAsReject(clickedYes: boolean = false, approvalGroup: string = ""): void {
        //alert('Entering to Mark As Reject');
        super.lockNc(this.ncRecord.ncsn);
        if (!clickedYes) {
            this.apprModelClear();
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.userData.loginId,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData().presp,
                "moduleName":         "NC",
                "moduleSn":           this.ncRecord.ncsn,
            };
            this.ncApprovalsService.validateApprovedGrp(params)
                    .subscribe(data => {
                        if (data.message) {
                            this.warningMessage = data.message;
                            this.showNcApprovalsWarning();
                        } else {
                            if (data.isValid == true) {
                                let markAsRejectMsg = "Do you want to mark as 'Reject' the line assigned to " + this.selectedRowData().presp + " ?";
								this.showMarkAsRejectMessage(markAsRejectMsg);
                            } else if (this.isSamlUserWithSuppressSsoApprovalTurnedOff()) {
                                    window.localStorage.setItem('ncType', this.ncType.typeCode);
                                    window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                    window.localStorage.setItem('groupId', this.selectedRowData().presp);
                                    window.localStorage.setItem('responsibleForAppr', window.localStorage.loginId);
                                    window.localStorage.setItem('approvalStatus', 'REJ');
                                    window.localStorage.setItem('ncApprPk', (this.selectedRowData() && this.selectedRowData().ncApprPk) ? this.selectedRowData().ncApprPk.toString() : "");
                                    window.localStorage.setItem('asmntOrder', (this.selectedRowData() && this.selectedRowData().asmntOrder) ? this.selectedRowData().asmntOrder.toString() : "");
                                    window.localStorage.setItem('revision', this.selectedRowData().revision);
                                    window.localStorage.setItem('markNoNaAppr', this.selectedRowData().markNoNaAppr);
                                    window.localStorage.setItem('apprGroup', approvalGroup ? approvalGroup : '""');
                                    window.localStorage.setItem('userChanged', "true");
                                    window.localStorage.setItem('moduleName', 'NC');
                                    window.localStorage.setItem('ncsn', (this.selectedRowData() && this.selectedRowData().ncsn) ? this.selectedRowData().ncsn.toString() : "");
                                    window.localStorage.setItem('ncNumber', this.ncRecord.ncnumber);
                                    window.open("../saml/login", '_blank');
									showModal('#newuserDetectMessage');
                            } else {
                                showModal('#changeRejectModel');
                            }
                        }
                    });
        } else {
            let params: NcProcessToNextStatusRequestDTO = {
                "ncsn":           this.ncRecord.ncsn,
                "ncType":         this.ncType.typeCode,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData().presp,
                "ncWhoResp":      this.ApprUserName() ? this.ApprUserName() : this.userData.loginId,  // ✨ Signal accessor
                "approvalStatus": "REJ",
                "ncApprPk":       this.selectedRowData().ncApprPk,
                "asmntOrder":     this.selectedRowData().asmntOrder,
                "revision":       this.selectedRowData().revision,
                "markNoNaAppr":   this.selectedRowData().markNoNaAppr,
                //"apprGroup":      this.selectedRowData().presp,
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.ncApprovalsService.createOrUpdateNcApproval(params)
                .subscribe(data => {
                    if (data.message) {
                        if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                            this.getApprovalData(this.selectedRowData().presp, "REJ");
                        } else if (data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_PROJECT_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROJECT_APPR_REL") {
                            let warningMessage = this.lang()[data.message];
                            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL)
                                .then(response => {
                                    if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                                        this.forceLoginChange = () => {
                                            this.markAsReject(true);
                                        };
                                        showModal('#changeLoginModel');
                                    }
                                });
                        } else {
                            this.warningMessage = data.message;
                            this.showNcApprovalsWarning();
                        }
                    } else {
                        this.apprModelClear();
                        this.ncData.ncRecord = data.ncRecord;
                        this.domain.ncData.update(d => ({ ...d, ncRecord: data.ncRecord }));
                        super.unlockNc(this.ncRecord.ncsn);
                        super.setHeaderInfo(this.ncData.ncRecord);
                        super.navigateToPage('ncapprovals', {}, true);
                    }
                });
        }
    }

    changeAppr(): void {
        if (!this.ApprUserName() && !this.ApprPassword()) {  // ✨ Signal accessors
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            this.showNcApprovalsWarning();
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.ApprUserName(),  // ✨ Signal accessor
                "passwd":             this.ApprPassword(),  // ✨ Signal accessor
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData().presp,
                "userChanged":        true,
                "moduleName":         "NC",
                "moduleSn":           this.ncRecord.ncsn,
            };
            this.ncApprovalsService.validateApprovedGrp(params)
                .subscribe(data => {
                    if (data.message) {
                        hideModal('#changeApprovalModel');
                        this.warningMessage = data.message;
                        this.showNcApprovalsWarning();
                        this.apprModelClear();
                    } else {
                        if (data.isValid == true) {
							hideModal('#changeApprovalModel');
                            let markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.selectedRowData().presp + " ?";
							this.showMarkAsApprovedMessage(markAsApprovalMsg);
                        } else {
                            this.apprModelClear();
                            showModal('#changeApprovalModel');
                        }
                    }
                });
        }
    }

    changeRej(): void {
        if (!this.ApprUserName() && !this.ApprPassword()) {  // ✨ Signal accessors
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            this.showNcApprovalsWarning();
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.ApprUserName(),  // ✨ Signal accessor
                "passwd":             this.ApprPassword(),  // ✨ Signal accessor
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData().presp,
                "userChanged":        true,
                "moduleName":         "NC",
                "moduleSn":           this.ncRecord.ncsn,
            };
            this.ncApprovalsService.validateApprovedGrp(params)
                .subscribe(data => {
                    if (data.message) {
						hideModal('#changeRejectModel');
                        this.warningMessage = data.message;
                        this.showNcApprovalsWarning();
                        this.apprModelClear();
                    } else {
                        if (data.isValid == true) {
                            hideModal('#changeRejectModel');
							let markAsRejectMsg = "Do you want to mark as 'Reject' the line assigned to " + this.selectedRowData().presp + " ?";
							this.showMarkAsRejectMessage(markAsRejectMsg);
                        } else {
                            this.apprModelClear();
                            showModal('#changeRejectModel');
                        }
                    }
                });
        }
    }

    apprModelClear(): void {
        this.ApprUserName.set('');  // ✨ Signal setter - reset to empty string
        this.ApprPassword.set('');  // ✨ Signal setter - reset to empty string
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        if (this.ncRecord) {
            switch (eventType) {
                case "stateChange": {

                    let goingToState = transitionInfo.goingToState;
                    if(!this.checkBeforeGoingToTestInspection(goingToState)) {
                        return false;
                    }
                    super.cleanup();
                    let isFromSfeIp = this.domain.previousState && this.domain.previousState == "/sfeipinspectresult";
                    if (((!transitionInfo.goingToState.includes("/app/nonconformance") && !transitionInfo.goingToState.includes("/app/shopfloorexecution/sfenonconformance"))
                            || transitionInfo.goingToState.includes("/app/nonconformance/nclist") || transitionInfo.goingToState.includes("/app/shopfloorexecution/sfenonconformance/sfenclist"))
                        && this.ncRecord && this.ncRecord.ncsn > 0 && !isFromSfeIp) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        this.domain.stateToReturn = null;
                        this.domain.previousState = null;
                        this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
                    }
                    //this.domain.lockedByOther = false;
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    break;
                }
                case "tip:download":
					if (this.commentsAttachSettings.viewingDoc || this.updateCommentsAttachSettings.viewingDoc) {
						this.commentsAttachSettings.viewingDoc = false;
						this.updateCommentsAttachSettings.viewingDoc = false;
					}
                    break;
                case "unloadHandler": {
                    super.cleanup("unloadHandler");
                    break;
                }
                case "tip:logout":
                    super.cleanup();
                    if (this.ncRecord && this.ncRecord.ncsn > 0) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        if (this.ncRecord) {
                            this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                        }
                    }
                    break;
            }
        }
        return true;
    }

    getDefaultContacts(): void {
        if (this.ncRecord && this.ncRecord.ncSupplier) {
            let params: SupplierDefaultContactRequestDTO = {
                "supplier":     this.ncRecord.ncSupplier,
                "siteCode":     isNullOrEmpty(this.ncRecord.siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.ncRecord.siteCode,
                "businessUnit": this.ncRecord.businessUnit
            };
            this.ncApprovalsService.getSupplierDefaultContacts(params).subscribe(data =>{
                if (data.message) {
                    this.warningMessage = this.lang().VIEW_PERSON_APPR_GRP;
                    this.showNcApprovalsWarning();
                } else {
                    const contacts = [];
                    if (data.contactList.length > 0) {
                        contacts[0] = data.contactList[0];
                        if (data.contactList[1]) {
                            contacts[1] = data.contactList[1];
                        }
                    }
                    this.domain.defaultContacts.set(contacts);
                }
            });
        }
    }

    saveData(): void {
        this.checkFromState();
    }

    checkFromState(): void {
        if (this.siState == "/app/sourceinspection/sourcenccriteriaselect") {
            this.navigate(['/app/sourceinspection/sourceresults']);
        } else if (this.siState == "/app/shopfloorexecution/sfetestinspect/sfetestinspectnccreate") {
            this.navigate(['/app/shopfloorexecution/sfetestinspect/sfetestinspectcreate']);
        } else if (this.siState == "/app/shopfloorexecution/sfeipinspect/sfeipinspectresult") {
            this.navigate(['/app/shopfloorexecution/sfeipinspect/sfeipinspectresult']);
        }
    }

	drilldownApprovedBy(index: number): void {
        let datagrid = this.ncApprovalsGrid().getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.lang().TRANSACTED_BY, {
					drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
					drilldownValue: data.approvedby,
					businessUnit: data.businessUnit
				});
            });
		}
    }

	drilldownRespFor(index: number): void {
        let datagrid = this.ncApprovalsGrid().getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.lang().RESP_FOR_APPROVAL, {
					drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
					drilldownValue: data.presp,
					businessUnit: data.businessUnit
				});
            });
		}
    }

    clearComments(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents()).then(() => {
            this.ncData.descriptionText = this.previousComments();
            this.ncRecord.attachGrpAppr = this.previousMemoAttachement();
        });
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.approvalComments(), editorConfig);
        setHtmlConfigToComponent(this.instructionComments(), editorConfig);
    }

	showNcApprovalsWarning(message?: string): void {
		this.tipSharedService.messageDialogBoxService.show(message ? message : this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
			this.unlockRecord();
		});
	}

	// ✨ REMOVED: isApprovalActionDisabled() - replaced by computed signal above
	// Computed signals automatically update when dependencies change!

	showMarkAsApprovedMessage(markAsApprovalMsg: string): void {
		this.tipSharedService.messageDialogBoxService.show(markAsApprovalMsg, this.enums.MESSAGE_DIALOG_BOX.YESNO)
			.then(response => {
				if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
					this.markAsApprove(true);
				} else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
					this.unlockRecord();
				}
			});
	}

	showMarkAsRejectMessage(markAsApprovalMsg: string): void {
		this.tipSharedService.messageDialogBoxService.show(markAsApprovalMsg, this.enums.MESSAGE_DIALOG_BOX.YESNO)
			.then(response => {
				if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
					this.requestApprReject();
				} else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
					this.unlockRecord();
				}
			});
	}

	requestApprReject() {
		this.apprRejectReason.set(null);
		this.apprRejectComment.set('');
		this.apprRejectReasonConfirmed = false;
		this.apprRejectCommentConfirmed = false;
		this.reqApprRejectReason.set(this.ncType.reqApprRejectReason == 'P');
		this.reqApprRejectComment = this.ncType.reqApprRejectComment == 'P';
		showModal('#apprRejectReason');
	}

	apprReject() {
		if (this.ncType.reqApprRejectReason == 'P' && !this.apprRejectReason()) {
			this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_AN_APPROVAL_REJECTION_REASON_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK);
			this.apprRejectReasonConfirmed = false;
			this.apprRejectCommentConfirmed = false;
			this.unlockRecord();
			return;
		}
		if (this.ncType.reqApprRejectComment == 'P' && !this.stripTagsAndWhitespace(this.apprRejectComment())) {
			this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_AN_APPROVAL_REJECTION_COMMENT_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK);
			this.apprRejectReasonConfirmed = false;
			this.apprRejectCommentConfirmed = false;
			this.unlockRecord();
			return;
		}
		if (!this.apprRejectReasonConfirmed) {
			if (this.ncType.reqApprRejectReason == 'M' && !this.apprRejectReason()) {
				this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('YOU_HAVE_NOT_ENTERED_AN_APPROVAL_REJECTION_REASON_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
					if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
						this.apprRejectReasonConfirmed = true;
						this.apprReject();
						return;
					} else {
						this.apprRejectReasonConfirmed = false;
						this.apprRejectCommentConfirmed = false;
						this.unlockRecord();
					}
				});
				return;
			}
		}
		if (!this.apprRejectCommentConfirmed) {
			if (this.ncType.reqApprRejectComment == 'M' && !this.stripTagsAndWhitespace(this.apprRejectComment())) {
				this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('YOU_HAVE_NOT_ENTERED_AN_APPROVAL_REJECTION_COMMENT_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
					if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
						this.apprRejectCommentConfirmed = true;
						this.apprReject();
						return;
					} else {
						this.apprRejectReasonConfirmed = false;
						this.apprRejectCommentConfirmed = false;
						this.unlockRecord();
					}
				});
				return;
			}
		}
		hideModal('#apprRejectReason');
		// Append rejection comment to approval comments display and save
		if (this.apprRejectComment()) {
			// Ensure descriptionText is initialized (not undefined)
			if (!this.ncData.descriptionText) {
				this.ncData.descriptionText = this.apprRejectComment();
			} else if (this.ncData.descriptionText.trim() === '') {
				this.ncData.descriptionText = this.apprRejectComment();
			} else {
				this.ncData.descriptionText = this.ncData.descriptionText + '<br>' + this.apprRejectComment();
			}
		}
		let coRecordParams = lodash.cloneDeep(this.ncRecord);
		coRecordParams.ncDateCreat = coRecordParams.ncDateCreat ? dateToFrmtDateDetailed(coRecordParams.ncDateCreat) : null;
		coRecordParams.dueDate = coRecordParams.dueDate ? dateToFrmtDate(coRecordParams.dueDate) : null;
		let descriptionMemoReqDto: NCApprovalCommentsRequestDTO = {
			"ncsn":                this.ncRecord.ncsn,
			"approvalDescription": this.ncData.descriptionText,
			"approvalMtsn":        this.ncRecord.approvalMtsn,
			"businessUnit":        this.userData.businessUnit,
			"ncRecord":            coRecordParams
		};
		this.ncApprovalsService.updateApprovalComment(descriptionMemoReqDto)
			.subscribe(data => {
				this.ncRecord = data.ncRecord;
				this.domain.ncData.update(d => ({ ...d, ncRecord: this.ncRecord }));
				this.yesMarkAsReject();
			});
	}

	yesMarkAsReject() {
		let params: NcProcessToNextStatusRequestDTO = {
			"ncsn":           this.ncRecord.ncsn,
			"ncType":         this.ncType.typeCode,
			"businessUnit":   this.userData.businessUnit,
			"groupId":        this.selectedRowData().presp,
			"ncWhoResp":      this.ApprUserName() ? this.ApprUserName() : this.userData.loginId,
			"approvalStatus": "REJ",
			"ncApprPk":       this.selectedRowData().ncApprPk,
			"asmntOrder":     this.selectedRowData().asmntOrder,
			"revision":       this.selectedRowData().revision,
			"markNoNaAppr":   this.selectedRowData().markNoNaAppr,
			"apprGroup":      "",
			"apprRejectReason": this.apprRejectReason(),
			"apprRejectComment": this.apprRejectComment()
		};
		this.ncApprovalsService.createOrUpdateNcApproval(params)
			.subscribe(data => {
				if (data.message) {
					if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
						this.getApprovalData(this.selectedRowData().presp, "REJ");
					} else {
						this.warningMessage = data.message;
						this.showNcApprovalsWarning();
					}
				} else {
					this.apprModelClear();
					this.ncData.ncRecord = data.ncRecord;
					this.domain.ncData.update(d => ({ ...d, ncRecord: data.ncRecord }));
					super.unlockNc(this.ncRecord.ncsn);
					super.setHeaderInfo(this.ncData.ncRecord);
					super.navigateToPage('ncapprovals', {}, true);
				}
			});
	}

	stripTagsAndWhitespace(html: string): string {
		if (!html) return '';
		const tmp = document.createElement('DIV');
		tmp.innerHTML = html;
		return (tmp.textContent || tmp.innerText || '').trim();
	}

    showNextSplittedWarningMessage(): void {
        if (this.splittedWarningMsgs()?.length) {
            this.warningMessage = this.splittedWarningMsgs()[0];
            this.showSplittedWarningYesNo();
        } else {
            this.processToNextStatus(true);
        }
    }

	showSplittedWarningYesNo(): void {
		this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.clickSplittedWarningYes();
            }
        });
	}
    
    clickSplittedWarningYes(): void {
        this.splittedWarningMsgs.update(arr => { arr.splice(0, 1); return arr; });
        this.showNextSplittedWarningMessage();
    }

    updateDmWhereUsedList(): void {
        const settings = this.updateCommentsAttachment().settings();
        this.updateCommentsAttachSettings = {
            ...settings,
            prevAttachGrp: settings.attachmentGrp,
            attachmentGrp: this.ncRecord.attachGrpAppr,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.ncData().ncPn, null, "Approval Comments", this.ncRecord.ncsn)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.updateCommentsAttachSettings],
            this.updateCommentsAttachment().attachmentService,
            this.updateCommentsAttachment().lang()
        );
    }
}// Missing CommonModule export
