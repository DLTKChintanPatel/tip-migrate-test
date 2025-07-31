import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, NgZone, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { StateParams } from "@uirouter/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { NonconformanceCommonController } from "../nonconformanceCommon.controller";
import NonconformanceService from "../nonconformance.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import NonconformanceDomain from "../nonconformance.domain";
import { NcApprovalsService } from "./ncApprovals.service";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { DxHtmlEditorComponent } from "devextreme-angular/ui/html-editor";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { NcApprovalsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncApprovalsListRequestDTO.model";
import { NcAppr } from "src/sm_client/app/common/dataservice/domain/ncAppr.model";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import config from "devextreme/core/config";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { dateToFrmtDate, dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import lodash from "lodash";
import { NCApprovalCommentsRequestDTO } from "src/sm_client/app/common/dataservice/dto/nCApprovalCommentsRequestDTO.model";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { NcSortApprovalRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncSortApprovalRequestDTO.model";
import { RowDraggingReorderEvent } from "devextreme/ui/data_grid";
import { ValidateApprovedGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { ReassigneeFindFormComponent } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import { SubSink } from "src/sm_client/app/utils/subscription-management/subsink";
import { Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";

@Component({
    selector: 'nc-approvals',
    templateUrl: './ncApprovals.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class NcApprovalsComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {   

	@ViewChild('loginIdGrid') loginIdGrid: GridComponent;
	@ViewChild('ncApprovalsGrid') ncApprovalsGrid: GridComponent;
	ncApprovalsGridHelper: GridHelper;
	
    @ViewChild("approvalComments") approvalComments: DxHtmlEditorComponent;
    @ViewChild("instructionComments") instructionComments: DxHtmlEditorComponent;
	
    @ViewChild("updateCommentsAttachment") updateCommentsAttachment: TipAttachmentBarComponent;
    @ViewChild("commentsAttachment") commentsAttachment: TipAttachmentBarComponent;
	updateCommentsAttachSettings: TipAttachmentSettings;
	commentsAttachSettings: TipAttachmentSettings;

    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
	
	/**
	 * Resource management section
	 * These properties help ensure proper cleanup of resources when the component is destroyed
	 */
	
	/**
	 * SubSink instance for managing and cleaning up all subscriptions in ngOnDestroy.
	 * This ensures we don't leak memory due to lingering subscriptions.
	 */
	private subs = new SubSink();
	
	/**
	 * Set of active debounce timer IDs that need to be cleared on component destruction.
	 * Used primarily for HTML editor debounced updates and other delayed operations.
	 */
	private debounceTimers: Set<number> = new Set<number>();
	
	/**
	 * Map of timer IDs keyed by operation name, for easy lookup when clearing specific timers.
	 * This allows more targeted timer management than just using the Set.
	 */
	private debouncedTimers: Map<string, number> = new Map<string, number>();
	
	/**
	 * Subject that emits and completes when the component is destroyed.
	 * Used with the takeUntil() operator for proper RxJS subscription cleanup.
	 */
	private readonly destroy$ = new Subject<void>();
	
	/**
	 * Flag to indicate whether the component has been destroyed.
	 * Used to prevent executing callbacks after component destruction.
	 */
	protected componentDestroyed = false;
	
	stateName: string;
	stateParams: StateParams;
	ncApprovalsGridContainer: string = "ncApprovalsGridContainer";
	ncApprovalsGridData: NcAppr[] = [];
	currentRevision: string = "";
	ncApprovalsgridCanEdit: boolean = false;
	forceLoginChange: () => void;
	ncApprovalsGridConfig: TipGridConfig<NcAppr>;
	ApprUserName: string;
	addApprovalGrp: boolean;
	isStatusViewOnly: boolean;
	selectedRowData: NcAppr;
	ncRowData: NcAppr;
	previousComments: string;
	previousMemoAttachement: number;
	nextStatusAssignee: string;
	loginIdGridData: GApprGroupsToLoginRel[];
	loginIdGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
	assignToTemp: string;
	approveStatus: string;
	doProcessToNextStatus: boolean;
	loginIdContainer: string = 'loginIdContainer';
	nextOrder: number;
	ApprPassword: string;
	thisContext: any;
    splittedWarningMsgs: string[];

	constructor(
		public domain: NonconformanceDomain, 
		public tipSharedService: TipSharedService,
		public notificationService: NotificationService, 
		public nonconformanceService: NonconformanceService,
		private ncApprovalsService: NcApprovalsService,
		private cdr: ChangeDetectorRef,
		private ngZone: NgZone
	) {
		super('ncDiscrepancy', domain, tipSharedService, notificationService, nonconformanceService);
		
		this.internalUser = (this.userData.restrictSupplier == null ? true : false);
		this.ncData = {};
		this.ncRecord = {};
		this.thisContext = this;
	}
	
	/**
	 * Helper method to safely trigger change detection
	 * Checks if component is destroyed first to prevent errors
	 */
	private markForCheck(): void {
		if (!this.componentDestroyed) {
			this.cdr.markForCheck();
		}
	}

	ngOnInit(): void {
		super.onInit();
		this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
		this.stateParams = this.tipSharedService.uiRouter.globals.params;
		this.siState = this.domain.getSiStateData();
		
		this.setIsStatusViewOnly(false);

        // Use subs.add to ensure proper cleanup
        // Use subs.add for proper cleanup with componentDestroyed check
        this.subs.add(
            this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
                // Check if component is destroyed before processing
                if (this.componentDestroyed) return;
                
                this.isStatusViewOnly = true;
                this.markForCheck();
            })
        );
		
<<<<<<< HEAD
		this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            this.ncRecordChangedEvent();
        });
=======
		// Use subs.add to ensure proper cleanup
        this.subs.add(
            this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
                this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
            })
        );
>>>>>>> 881101f6a785928aaaff8580cea4e944df015966
		
		// Use subs.add to ensure proper cleanup
        this.subs.add(
            this.subscribeToEventQueueService(this.domain, "NC_RECORD_SAVE", () => {
                this.saveData();
            })
        );
		
		// Use subs.add to ensure proper cleanup
        this.subs.add(
            this.subscribeToEventQueueService(this.domain, "NC_RECORD_PROCESS", () => {
                this.process(true, true);
            })
        );

		if (this.stateParams.reverse) {
			this.handleReverse();
		}
		config({
			forceIsoDateParsing: false,
		})

        // Use subs.add to ensure proper cleanup
        this.subs.add(
            this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
                this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
            })
        );
	}

	ngOnDestroy(): void {
		// Mark component as destroyed to prevent executing callbacks after destruction
		this.componentDestroyed = true;
		
		try {
			// Call parent cleanup first
			super.onDestroy();
			
			// Restore config default
			config({
				forceIsoDateParsing: true,
			});
			
			// Clean up all subscriptions in the SubSink container
			// CRITICAL: this.subs is guaranteed to be initialized, remove unnecessary condition
			this.subs.unsubscribe();
			
			// Signal to all takeUntil operators that the component is being destroyed
			// HIGH: this.destroy$ is guaranteed to be initialized since it's readonly
			this.destroy$.next();
			this.destroy$.complete();
			
			// Clear all debounce timers (using Set for safety)
			// HIGH: this.debounceTimers is guaranteed to be initialized as a Set
			this.debounceTimers.forEach(timer => {
				if (timer) clearTimeout(timer);
			});
			this.debounceTimers.clear();
			
			// Clear all named debounce timers (more targeted approach)
			// HIGH: this.debouncedTimers is guaranteed to be initialized as a Map
			this.debouncedTimers.forEach((timer, key) => {
				if (timer) clearTimeout(timer);
			});
			this.debouncedTimers.clear();
		} catch (error) {
			// Log error but don't crash the app
			console.error('Error during NcApprovalsComponent cleanup:', error);
		}
	}

	ngAfterViewInit(): void {
		this.setEditorConfig();
		this.loadData();
		if (this.vari) {
			this.ncApprovalsGridConfig = this.getApprovalsGridConfig();
			this.markForCheck();
		} else {
			// Use subs.add to ensure proper cleanup
            this.subs.add(
                this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                    this.vari = this.tipSharedService.angularDataService.returnLanguage();
                    this.ncApprovalsGridConfig = this.getApprovalsGridConfig();
                    this.markForCheck();
                })
            );
		}
	}

    loadData(): void {
        // No need to check where it came from, ncList always loads current record
        this.ncData = this.domain.getNcData();
        this.ncRecord = this.ncData.ncRecord;
        this.ncType = this.ncData.ncTypeObject ? this.ncData.ncTypeObject : this.domain.getNcType();
        this.ncPwAdmin = this.domain.getPwAdmin();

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
					} else if (data.isLocked && this.domain.lockedByOther) {
						this.setIsStatusViewOnly(false);
						if (data.lockedBy != this.userData.loginId) {
                            this.isStatusViewOnly = true;
							let warningMessage = generateRecordLockInfoMessage(this.vari, data);
							this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
						}
					} else {
						if (this.notificationService) {
							this.manageSubscription("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
						}
					}
				}
				this.markForCheck();
			});
		}

        if ((this.ncRecord && this.ncRecord.ncsn) || this.domain.getIsStateFromNcUIConfig() == true) {
            this.activate();
        } else {
            if (this.domain.isNcUpdating || this.domain.isNcCreating) {
				this.showNcApprovalsWarning(this.vari[0].SAVE_IDENTIFICATION_FIRST);
            }
        }
    }

    activate(): void {
        super.activate();
        this.initAttachmentBars();
        this.ApprUserName = this.userData.loginId;
        if (this.ncRecord) {
            this.loadNCApprovalsGrid();
            this.commentsAttachSettings.attachmentGrp = this.ncRecord.attachGrpAppr;
            this.updateWithNcRecord(this.ncRecord);
        }
        this.addApprovalGrp = false;
        if (this.ncRecord) {
            this.allowAccess();
            if (this.ncRecord.approvalMtsn) {
                this.loadCommentMemoText();
            }
        }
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
        this.domain.allAttachmentBarComponents = [ this.updateCommentsAttachment ];
    }

    allowAccess(): void {
        /*Based on menu item access set following flag
        For accessType == "E" default permissions will apply*/
        if (!this.userData.menuAccessMap.NCtsApprovals349) {
			this.tipSharedService.messageDialogBoxService.show(this.vari[0].NOT_AUTHORIZED_NC_WA, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (this.userData.menuAccessMap.NCtsApprovals349.accessType == "E") {
            this.setIsStatusViewOnly(false);
        } else if (this.userData.menuAccessMap.NCtsApprovals349.accessType == "V") {
            this.setIsStatusViewOnly(true);
        }
        if ((this.ncRecord.ncStatus != "WA") || (this.ncData.recordAlreadyLocked)) {
            this.setIsStatusViewOnly(true);
        }
        if (this.domain.readOnlyForSupplierRestrictedUser) {
            this.setIsStatusViewOnly(true);
        }
    }

    setIsStatusViewOnly(disabled: boolean): void {
        this.isStatusViewOnly = disabled;
        this.domain.setProcessEnabled(!disabled);
        if (this.isStatusViewOnly) {
            if (this.ncRecord && this.ncRecord.ncsn > 0) {
                super.unlockNc(this.ncRecord.ncsn);
            }
        }
        this.markForCheck();
    }

    unlockRecord(): void {
        super.unlockNc(this.ncRecord.ncsn);
    }

    getIsStatusViewOnly(): boolean {
        return this.isStatusViewOnly;
    }

    getApprovalsGridConfig(): TipGridConfig<NcAppr> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncApprovalsGridContainer);
        gridConfig.columns = this.ncApprovalsService.getApprovalsGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        
        // Handle row clicks - ensure consistent zone boundaries
        gridConfig.onRowClick = (e) => {
            // Process row click outside Angular zone
            this.ngZone.runOutsideAngular(() => {
                if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                    // Then run UI updates inside Angular zone
                    this.ngZone.run(() => {
                        this.selectedRowData = e.data;
                        this.markForCheck();
                    });
                }
            });
        };
        
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            this.ngZone.runOutsideAngular(() => {
                try {
                    superOnContentReady(e);
                    if (e.component) {
                        var keys = e.component.getSelectedRowKeys();
                        if (keys.length == 0) {
                            e.component.selectRowsByIndexes([0]);
                            this.ncRowData = e.component.getSelectedRowsData()[0];
                            this.selectedRowData = this.ncRowData;
                        } else if (keys.length > 0) {
                            this.ncRowData = e.component.getSelectedRowsData()[0];
                            this.selectedRowData = this.ncRowData;
                        }
                    }
        
                    this.ngZone.run(() => {
                        if (this.ncApprovalsGridData) {
                            if (this.ncApprovalsGridData.length > 0 && this.ncRecord.ncStatus == "WA") {
                                this.process(this.stateParams.canAutoProcess);
                            }
                        }
                        this.markForCheck();
                    });
                } catch (error) {
                    console.error('Error in grid content ready:', error);
                    // Handle the error inside the Angular zone to ensure proper error handling
                    this.ngZone.run(() => {
                        // Log the error for diagnostics
                        console.error('Grid content ready error:', error);
                        
                        // Show user-friendly notification
                        if (this.tipSharedService && this.tipSharedService.messageDialogBoxService) {
                            this.tipSharedService.messageDialogBoxService.show(
                                'An error occurred while loading the grid. Please try refreshing the page.',
                                this.enums.MESSAGE_DIALOG_BOX.OK
                            );
                        }
                        
                        // Ensure UI is updated
                        this.markForCheck();
                    });
                }
            });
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
        const targetIndex = this.ncApprovalsGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.ncApprovalsGridData.indexOf(e.itemData);
        const draggingRowKey = this.ncApprovalsGridData[draggingIndex];
        const targetRowKey = this.ncApprovalsGridData[targetIndex];
        if (draggingRowKey.revision == this.currentRevision && targetRowKey.revision == this.currentRevision) {
            let draggingSequence = draggingRowKey.asmntOrder;
            let targetSequence = targetRowKey.asmntOrder;
            let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
            let moveTo = lodash.cloneDeep( targetRowKey );
            this.ncApprovalsGridData.forEach(row => {
                if (row.asmntOrder > Math.min(targetSequence, draggingSequence) && row.asmntOrder < Math.max(targetSequence, draggingSequence)) {
                    row.asmntOrder += draggingDirection;
                }
            });
            this.ncApprovalsGridData[targetIndex].asmntOrder += draggingDirection;
            this.ncApprovalsGridData[draggingIndex].asmntOrder = moveTo.asmntOrder;
            this.ncApprovalsGridData.splice(draggingIndex, 1);
            this.ncApprovalsGridData.splice(targetIndex, 0, draggingRowKey);
            this.ncApprovalsGrid.getGridInstance().refresh();
            this.ncApprovalsGrid.getGridInstance().repaint();
            this.sortApprovals();
            this.markForCheck();
        }
    }

    loadNCApprovalsGrid(): void {
        let param: NcApprovalsListRequestDTO = {
            "ncsn":         this.ncData.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
        };
        this.subs.add(
            this.ncApprovalsService.getNCApprovalsData(param)
                .subscribe(data => {
                    if (data.message) {
						this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.ncApprovalsGridData = data.approvalsResponseDTO;
                        this.getCurrentRevision(this.ncApprovalsGridData);
                        this.changeSelection(this.ncApprovalsGridData);
                    }
                    this.markForCheck();
                })
        );
    }

    changeSelection(ncApprovalsGridData: NcAppr[]): void {
        for (let record of ncApprovalsGridData) {
            if (record.approvalStatus == null || record.approvalStatus != 'ACC') {
                let dataGrid = this.ncApprovalsGrid.getGridInstance();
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
        this.currentRevision = result;
    }

    loadCommentMemoText(): void {
        let descriptionMemoReqDto: MemoRequestDTO = {
            "moduleType":   "NC",
            "rStatus":      "A",
            "mtsn":         this.ncRecord.approvalMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (descriptionMemoReqDto.mtsn != null && descriptionMemoReqDto.mtsn != 0) {
            this.subs.add(
                this.ncApprovalsService.getMemoText(descriptionMemoReqDto)
                    .subscribe(data => {
                        this.ncData.descriptionText = data.text;
                        this.previousComments = this.ncData.descriptionText;
                        this.markForCheck();
                    })
            );
        } else {
            this.ncData.descriptionText = '';
            this.previousComments =  '';
        }
    }

    addMemoText(): void {
        this.previousComments = this.ncData.descriptionText;
        this.previousMemoAttachement = this.ncRecord.attachGrpAppr;
        this.updateCommentsAttachSettings.attachmentGrp = this.ncRecord.attachGrpAppr;
        super.lockNc(this.ncRecord.ncsn);
		showModal("#approvalCommentsModel");
    }

    saveComments(): void {
        TipAttachmentBarComponent.saveAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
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
            this.subs.add(
                this.ncApprovalsService.updateApprovalComment(descriptionMemoReqDto)
                    .subscribe(data => {
                        this.ncRecord = data.ncRecord;
                        this.domain.ncData.ncRecord = this.ncRecord;
                        super.unlockNc(this.ncRecord.ncsn);
                        this.previousComments = this.ncData.descriptionText;
                        this.previousMemoAttachement = this.ncRecord.attachGrpAppr;
                        hideModal('#approvalCommentsModel');
                        this.updateDmWhereUsedList();
                        this.markForCheck();
                    })
            );
        });
    }
    
    addRequirement(): void {
        super.lockNc(this.ncRecord.ncsn);
        this.addApprovalGrp = true;
		this.reassignFindForm.loadComponent()
            .then(element => {
                this.addApprovalGrp = true;
                element.showPersonApprovalFindForm(false);
            });
    }

    saveCommentAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.ncRecord.attachGrpAppr = attachmentGrp;
    }

    process(canAutoProcess: boolean = false, processButtonPressed: boolean = false): void {
        if (canAutoProcess) {
            let approvedList = [];
            for (let i = 0; i < this.ncApprovalsGridData.length; i++) {
                if (this.ncApprovalsGridData[i].revision == this.ncRecord.ncRev) {
                    approvedList.push(this.ncApprovalsGridData[i].datetimeAppr);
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
            } else {
                if (processButtonPressed) {
                    this.warningMessage = this.vari[0].ALL_RECORDS_MUST_BE_APPROVED;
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
        this.subs.add(
            this.ncApprovalsService.getNextStatusAssignTo(params).subscribe(data => {
                if (data.message) {
					this.showNcApprovalsWarning(data.message);
                } else {
                    if (data.approvalGroup && data.approvalGroup.length > 0) {
                        this.nextStatusAssignee = data.approvalGroup;
                        if (this.nextStatusAssignee === this.nextStatusAssignee.toLowerCase()) {
                            this.ncRecord.ncWhoResp = this.nextStatusAssignee;
                            this.processToNextStatus();
                        } else {
                            let params: ApprovalGroupRequestDTO = {
                                "businessUnit":  this.userData.businessUnit,
                                "approvalGroup": this.nextStatusAssignee
                            };
                            this.subs.add(
                                this.ncApprovalsService.getApprovalData(params)
                                    .subscribe(result => {
                                        if (result.message) {
											this.showNcApprovalsWarning(result.message);
                                        } else {
                                            this.loginIdGridData = result.loginIdList;
                                            if (this.loginIdGridData && this.loginIdGridData.length > 0) {
                                                this.loginIdGridConfig = this.getLoginIdGridConfig();
                                                this.doProcessToNextStatus = true;
												this.approveStatus = "";
                                                showModal('#loginIdModal');
                                            } else {
                                                this.ncRecord.ncWhoResp = result.approvalGroup;
                                                this.processToNextStatus();
                                            }
                                            this.markForCheck();
                                        }
                                    })
                            );
                        }
                    } else {
                        this.processToNextStatus();
                    }
                }
            })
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
            this.subs.add(
                this.ncApprovalsService.getApprovalData(params)
                    .subscribe(appData => {
                        if (appData.message) {
                            if (this.vari[0][appData.message]) {
                                this.warningMessage = this.vari[0][appData.message];
                            } else {
                                this.warningMessage = appData.message;
                            }
							this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.loginIdGridData = appData.loginIdList;
                            if (this.loginIdGridData && this.loginIdGridData.length > 0) {
                                this.loginIdGridConfig = this.getLoginIdGridConfig();
                                this.doProcessToNextStatus = false;
								this.approveStatus = "";
                                showModal('#loginIdModal');
                            } else {
                                this.ncRecord.ncWhoResp = appData.approvalGroup;
                                super.setHeaderInfo(this.ncRecord);
                                this.domain.isNcUpdating = true;
                                super.saveNcData(this.ncRecord);
                            }
                            this.markForCheck();
                        }
                    })
            );
        }
    }

    getLoginIdGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.loginIdContainer);
        gridConfig.columns = this.ncApprovalsService.getLoginIdGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            this.ngZone.runOutsideAngular(() => {
                try {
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
                    this.markForCheck();
                } catch (error) {
                    console.error('Error in grid content ready:', error);
                }
            });
        };
        
        gridConfig.paging = {
            "pageSize": 10
        };
        
        // Handle row clicks - ensure consistent zone boundaries
        gridConfig.onRowClick = (e) => {
            // Process row click outside Angular zone
            this.ngZone.runOutsideAngular(() => {
                if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                    // Then run UI updates inside Angular zone
                    this.ngZone.run(() => {
                        this.setData(e.data);
                        this.markForCheck();
                    });
                }
            });
        };
        
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    setData(data: GApprGroupsToLoginRel): void {
        if (data) {
            this.assignToTemp = data.loginid;
        }
    }

    loginIdModalClickOk(): void {
        hideModal('#loginIdModal');
		if (!isNullOrEmpty(this.approveStatus)) {
			this.forceLoginIdModalClickOk();
		} else {
			this.ncRecord.ncWhoResp = this.assignToTemp;
			if (this.doProcessToNextStatus) {
				this.processToNextStatus();
			} else {
				super.setHeaderInfo(this.ncRecord);
				this.domain.isNcUpdating = true;
				super.saveNcData(this.ncRecord);
			}
		}
		this.approveStatus = "";
    }

    processToNextStatus(userAcceptedAllWarnings?: boolean): void {
        let params: NcProcessToNextStatusRequestDTO = {
            "ncsn":                    this.ncRecord.ncsn,
            "businessUnit":            this.userData.businessUnit,
            "loginId":                 this.userData.loginId,
            "ncWhoResp":               this.ncRecord.ncWhoResp,
            "userAcceptedAllWarnings": userAcceptedAllWarnings
        };
        this.subs.add(
            this.ncApprovalsService.processToNextNcStatus(params)
                .subscribe(data =>{
                    if (data.message && data.message.includes("PROCESSING_NC_TYPE_TO_CLOSE_STATUS_NOT_ALLOWED")) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.message && data.message != "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                        if (data.message == "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                            this.warningMessage = this.vari[0].DISPOSITION_PREVENT_CLOSURE_ON_WCL;
							this.showNcApprovalsWarning();
                        } else if (data.message.includes(this.vari[0].A_CORRECTIVE_ACTION_DOCUMENT_IS_REQUIRED_BEFORE_PROCESSING_OF_THIS_NONCONFORMANCE_CAN_CONTINUE)) {
                            this.warningMessage = data.message;
							this.showNcApprovalsWarning();
                        } else if (data.message && data.messageType == "WARNING") {
                            this.splittedWarningMsgs = data.message.split("%split%");
                            this.showNextSplittedWarningMessage();
                        } else {
                            this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
							this.showNcApprovalsWarning();
                        }
                    } else {
                        if (data.message == "IP_MOD_LINK_CAN_NOT_BE_COMPLETED") {
                            this.warningMessage = this.vari[0].IP_MOD_LINK_CAN_NOT_BE_COMPLETED;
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
                        this.subs.add(
                            this.ncApprovalsService.getNcRecord(reqParams)
                                .subscribe(ncData => {
                                    if (ncData.message) {
                                        this.warningMessage = ncData.message;
										this.showNcApprovalsWarning();
                                    } else {
                                        this.domain.setNcData(ncData);
                                        this.ncRecord = ncData.ncRecord;
                                        this.updateWithNcRecord(this.ncRecord);
                                        // Based on NC status change the state
                                        this.changeState();
                                    }
                                })
                        );
                    }
                })
        );
    }

    changeState(): void {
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
        if (this.domain.isShopFloorNc) {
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
            "asmntOrder":                 this.nextOrder,
            "markNoNaAppr":               this.ncApprovalsGridData && this.ncApprovalsGridData.length > 0 ? "F" : "T",
            "isCreateApprovalGroup":      true,
            "ncWhoResp":                  this.userData.loginId
        };
        this.subs.add(
            this.ncApprovalsService.createOrUpdateNcApproval(params).subscribe(data => {
                let message = data.message;
                if (message) {
                    if (message.indexOf("exception") >= 0) {
                        this.warningMessage = message;
                    } else {
                        this.warningMessage = this.vari[0][message];
                    }
                    this.showNcApprovalsWarning();
                } else {
                    hideModal('#findAssigneeModel');
                    this.ncData.ncRecord = data.ncRecord;
                    this.updateWithNcRecord(this.ncData.ncRecord);
                    super.unlockNc(this.ncRecord.ncsn);
                    super.navigateToPage('ncapprovals', {}, true);
                }
            })
        );
    }

    approvalGroupFindFormGridClickCancel(): void {
        super.unlockNc(this.ncRecord.ncsn);
    }

    incrementOrd(): void {
        let orders = [];
        for (var i = 0; i < this.ncApprovalsGridData.length; i++) {
            orders.push(this.ncApprovalsGridData[i].asmntOrder);
        }
        orders.sort();
        let lastOrder = orders.slice(-1).pop();
        this.nextOrder = lastOrder + 1;
    }

    sortApprovals(): void {
        let sortApprovalsReqDto: NcSortApprovalRequestDTO = {
            "ncsn":         this.ncRecord.ncsn,
            "businessUnit": this.userData.businessUnit,
            "ncApprList":   this.ncApprovalsGridData
        };
        this.subs.add(
            this.ncApprovalsService.sortApprovals(sortApprovalsReqDto)
                .subscribe(() => {
                    this.loadNCApprovalsGrid();
                })
        );
    }

    markNotApplicable(markedTrue: boolean = false, approvalGroup: string = ""): void {
        super.lockNc(this.ncRecord.ncsn);
        if (!markedTrue) {
			let infoMessage = "Do you wish to mark as 'Not Applicable' the line assigned to " + this.selectedRowData.presp + " ?";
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
                "groupId":        this.selectedRowData.presp,
                "ncWhoResp":      this.userData.loginId,
                "approvalStatus": "N/A",
                "ncApprPk":       this.selectedRowData.ncApprPk,
                "asmntOrder":     this.selectedRowData.asmntOrder,
                "revision":       this.selectedRowData.revision,
                "markNoNaAppr":   this.selectedRowData.markNoNaAppr,
                //"apprGroup":      this.selectedRowData.presp
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.subs.add(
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
                            super.setHeaderInfo(this.ncData.ncRecord);
                            super.unlockNc(this.ncRecord.ncsn);
                            super.navigateToPage('ncapprovals', { 'canAutoProcess': true }, true);
                            hideModal('#findAssigneeModel');
                        }
                    })
            );
        }
    }

    markAsApprove(clickedYes: boolean = false, approvalGroup: string = ""): void {
        super.lockNc(this.ncRecord.ncsn);
        if (!clickedYes) {
            if (this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby) {
                this.warningMessage = "This approval has already been marked.";
                this.showNcApprovalsWarning();
            } else {
                this.apprModelClear();
                let params: ValidateApprovedGrpRequestDTO = {
                    "loginid":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "responsibleForAppr": this.selectedRowData.presp,
                    "moduleName":         "NC",
                    "moduleSn":           this.ncRecord.ncsn,
                };
                this.subs.add(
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
                                        window.localStorage.setItem('groupId', this.selectedRowData.presp);
                                        window.localStorage.setItem('responsibleForAppr', window.localStorage.loginId);
                                        window.localStorage.setItem('approvalStatus', 'ACC');
                                        window.localStorage.setItem('ncApprPk', (this.selectedRowData && this.selectedRowData.ncApprPk) ? this.selectedRowData.ncApprPk.toString() : "");
                                        window.localStorage.setItem('ncApprPk', (this.selectedRowData && this.selectedRowData.asmntOrder) ? this.selectedRowData.asmntOrder.toString() : "");
                                        window.localStorage.setItem('revision', this.selectedRowData.revision);
                                        window.localStorage.setItem('markNoNaAppr', this.selectedRowData.markNoNaAppr);
                                        window.localStorage.setItem('apprGroup', approvalGroup ? approvalGroup : '""');
                                        window.localStorage.setItem('userChanged', "true");
                                        window.localStorage.setItem('moduleName', 'NC');
                                        window.localStorage.setItem('ncApprPk', (this.selectedRowData && this.selectedRowData.ncsn) ? this.selectedRowData.ncsn.toString() : "");
                                        window.localStorage.setItem('ncNumber', this.ncRecord.ncnumber);
                                        super.unlockNc(this.ncRecord.ncsn);
                                        window.open("../saml/login", '_blank');
										showModal('#newuserDetectMessage');
                                } else {
                                    showModal('#changeApprovalModel');
                                }
                            }
                        })
                );
            }
        } else {
            let params: NcProcessToNextStatusRequestDTO = {
                "ncsn":           this.ncRecord.ncsn,
                "ncType":         this.ncType.typeCode,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData.presp,
                "ncWhoResp":      this.ApprUserName ? this.ApprUserName : this.userData.loginId,
                "approvalStatus": "ACC",
                "ncApprPk":       this.selectedRowData.ncApprPk,
                "asmntOrder":     this.selectedRowData.asmntOrder,
                "revision":       this.selectedRowData.revision,
                "markNoNaAppr":   this.selectedRowData.markNoNaAppr,
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.subs.add(
                this.ncApprovalsService.createOrUpdateNcApproval(params)
                    .subscribe(data => {
                        if (data.message) {
                            if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                                this.getApprovalData(data.ncRecord.ncWhoResp, "ACC");
                            } else if (data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_PROJECT_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROJECT_APPR_REL") {
                                let warningMessage = this.vari[0][data.message];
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
                            super.unlockNc(this.ncRecord.ncsn);
                            super.setHeaderInfo(this.ncData.ncRecord);
                            super.navigateToPage('ncapprovals', { 'canAutoProcess': true }, true);
                        }
                    })
            );
        }
    }

    changeLogin(): void {
        hideModal('#changeLoginModel');
        if (!this.ApprUserName && !this.ApprPassword) {
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            showModal('#changeLoginModel');
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "NC",
                "moduleSn":           this.ncRecord.ncsn,
            };
            this.subs.add(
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
                    })
            );
        }
    }

    getApprovalData(record: string, status: string): void {
        let self = this;
        let params: ApprovalGroupRequestDTO = {
            "businessUnit":  this.userData.businessUnit,
            "approvalGroup": record
        };
        this.subs.add(
            this.ncApprovalsService.getApprovalData(params)
                .subscribe(appData =>  {
                    if (appData.message) {
                        if (self.vari[0][appData.message]) {
                            self.warningMessage = self.vari[0][appData.message];
                        } else {
                            self.warningMessage = appData.message;
                        }
                        this.showNcApprovalsWarning();
                    } else {
                        this.loginIdGridData = appData.loginIdList;
                        if (this.loginIdGridData && this.loginIdGridData.length > 0) {
                            this.loginIdGridConfig = this.getLoginIdGridConfig();
                            if (status === "ACC" || status === "REJ" || status === "N/A") {
								this.approveStatus = status;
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
                        this.markForCheck();
                    }
                })
        );
    }

    loginIdModalClickCancel(): void {
        //do nothing else for now this might be disabled in the future - rjs
        super.unlockNc(this.ncRecord.ncsn);
        hideModal('#loginIdModal');
    }

    forceLoginIdModalClickOk(): void {
		switch (this.approveStatus) {
			case "ACC":
				this.markAsApprove(true, this.assignToTemp);
				break;
			case "REJ":
				this.markAsReject(true, this.assignToTemp);
				break;
			case "N/A":
				this.markNotApplicable(true, this.assignToTemp);
				break;
		}
    }

    //copyed functionality not ideal but works for now
    markAsReject(clickedYes: boolean = false, approvalGroup: string = ""): void {
        //alert('Entering to Mark As Reject');
        super.lockNc(this.ncRecord.ncsn);
        if (!clickedYes) {
            if (this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby) {
                this.warningMessage = "This approval has already been marked.";
                this.showNcApprovalsWarning();
            } else {
                this.apprModelClear();
                let params: ValidateApprovedGrpRequestDTO = {
                    "loginid":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "responsibleForAppr": this.selectedRowData.presp,
                    "moduleName":         "NC",
                    "moduleSn":           this.ncRecord.ncsn,
                };
                this.subs.add(
                    this.ncApprovalsService.validateApprovedGrp(params)
                        .subscribe(data => {
                            if (data.message) {
                                this.warningMessage = data.message;
                                this.showNcApprovalsWarning();
                            } else {
                                if (data.isValid == true) {
                                    let markAsRejectMsg = "Do you want to mark as 'Reject' the line assigned to " + this.selectedRowData.presp + " ?";
									this.showMarkAsRejectMessage(markAsRejectMsg);
                                } else if (this.isSamlUserWithSuppressSsoApprovalTurnedOff()) {
                                        window.localStorage.setItem('ncType', this.ncType.typeCode);
                                        window.localStorage.setItem('businessUnit', this.userData.businessUnit);
                                        window.localStorage.setItem('groupId', this.selectedRowData.presp);
                                        window.localStorage.setItem('responsibleForAppr', window.localStorage.loginId);
                                        window.localStorage.setItem('approvalStatus', 'REJ');
                                        window.localStorage.setItem('ncApprPk', (this.selectedRowData && this.selectedRowData.ncApprPk) ? this.selectedRowData.ncApprPk.toString() : "");
                                        window.localStorage.setItem('asmntOrder', (this.selectedRowData && this.selectedRowData.asmntOrder) ? this.selectedRowData.asmntOrder.toString() : "");
                                        window.localStorage.setItem('revision', this.selectedRowData.revision);
                                        window.localStorage.setItem('markNoNaAppr', this.selectedRowData.markNoNaAppr);
                                        window.localStorage.setItem('apprGroup', approvalGroup ? approvalGroup : '""');
                                        window.localStorage.setItem('userChanged', "true");
                                        window.localStorage.setItem('moduleName', 'NC');
                                        window.localStorage.setItem('ncsn', (this.selectedRowData && this.selectedRowData.ncsn) ? this.selectedRowData.ncsn.toString() : "");
                                        window.localStorage.setItem('ncNumber', this.ncRecord.ncnumber);
                                        window.open("../saml/login", '_blank');
										showModal('#newuserDetectMessage');
                                } else {
                                    showModal('#changeRejectModel');
                                }
                            }
                        })
                );
            }
        } else {
            let params: NcProcessToNextStatusRequestDTO = {
                "ncsn":           this.ncRecord.ncsn,
                "ncType":         this.ncType.typeCode,
                "businessUnit":   this.userData.businessUnit,
                "groupId":        this.selectedRowData.presp,
                "ncWhoResp":      this.ApprUserName ? this.ApprUserName : this.userData.loginId,
                "approvalStatus": "REJ",
                "ncApprPk":       this.selectedRowData.ncApprPk,
                "asmntOrder":     this.selectedRowData.asmntOrder,
                "revision":       this.selectedRowData.revision,
                "markNoNaAppr":   this.selectedRowData.markNoNaAppr,
                //"apprGroup":      this.selectedRowData.presp,
                "apprGroup":      approvalGroup ? approvalGroup : "",
            };
            this.subs.add(
                this.ncApprovalsService.createOrUpdateNcApproval(params)
                    .subscribe(data => {
                        if (data.message) {
                            if (data.message == "CHECK_APPROVAL_FORCE_APPROVAL") {
                                this.getApprovalData(this.selectedRowData.presp, "REJ");
                            } else if (data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_PROJECT_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROGRAM_APPR_REL" || data.message == "USER_NOT_ASSIGNED_TO_PROJECT_APPR_REL") {
                                let warningMessage = this.vari[0][data.message];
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
                            super.unlockNc(this.ncRecord.ncsn);
                            super.setHeaderInfo(this.ncData.ncRecord);
                            super.navigateToPage('ncapprovals', {}, true);
                        }
                    })
            );
        }
    }

    changeAppr(): void {
        if (!this.ApprUserName && !this.ApprPassword) {
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            this.showNcApprovalsWarning();
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "NC",
                "moduleSn":           this.ncRecord.ncsn,
            };
            this.subs.add(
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
                                let markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.selectedRowData.presp + " ?";
								this.showMarkAsApprovedMessage(markAsApprovalMsg);
                            } else {
                                this.apprModelClear();
                                showModal('#changeApprovalModel');
                            }
                        }
                    })
            );
        }
    }

    changeRej(): void {
        if (!this.ApprUserName && !this.ApprPassword) {
            this.warningMessage = "Please enter a valid login and Password combination before continuing.";
            this.showNcApprovalsWarning();
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "NC",
                "moduleSn":           this.ncRecord.ncsn,
            };
            this.subs.add(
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
								let markAsRejectMsg = "Do you want to mark as 'Reject' the line assigned to " + this.selectedRowData.presp + " ?";
								this.showMarkAsRejectMessage(markAsRejectMsg);
                            } else {
                                this.apprModelClear();
                                showModal('#changeRejectModel');
                            }
                        }
                    })
            );
        }
    }

    apprModelClear(): void {
        this.ApprUserName = null;
        this.ApprPassword = null;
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
                    if (((!transitionInfo.goingToState.includes("app.nonconformance") && !transitionInfo.goingToState.includes("app.shopfloorexecution.sfenonconformance"))
                            || transitionInfo.goingToState.includes("app.nonconformance.nclist") || transitionInfo.goingToState.includes("app.shopfloorexecution.sfenonconformance.sfenclist"))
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
            this.subs.add(
                this.ncApprovalsService.getSupplierDefaultContacts(params).subscribe(data =>{
                    if (data.message) {
                        this.warningMessage = this.vari[0].VIEW_PERSON_APPR_GRP;
                        this.showNcApprovalsWarning();
                    } else {
                        this.domain.defaultContacts = [];
                        if (data.contactList.length > 0) {
                            this.domain.defaultContacts[0] = data.contactList[0];
                            if (data.contactList[1]) {
                                this.domain.defaultContacts[1] = data.contactList[1];
                            }
                        }
                    }
                })
            );
        }
    }

    saveData(): void {
        this.checkFromState();
    }

    checkFromState(): void {
        if (this.siState == "app.sourceinspection.sourcenccriteriaselect") {
            this.tipSharedService.uiRouter.stateService.go('app.sourceinspection.sourceresults');
        } else if (this.siState == "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate") {
            this.tipSharedService.uiRouter.stateService.go('app.shopfloorexecution.sfetestinspect.sfetestinspectcreate');
        } else if (this.siState == "app.shopfloorexecution.sfeipinspect.sfeipinspectresult") {
            this.tipSharedService.uiRouter.stateService.go('app.shopfloorexecution.sfeipinspect.sfeipinspectresult');
        }
    }

	drilldownApprovedBy(index: number): void {
        let datagrid = this.ncApprovalsGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].TRANSACTED_BY, {
					drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
					drilldownValue: data.approvedby,
					businessUnit: data.businessUnit
				});
            });
		}
    }

	drilldownRespFor(index: number): void {
        let datagrid = this.ncApprovalsGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].RESP_FOR_APPROVAL, {
					drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
					drilldownValue: data.presp,
					businessUnit: data.businessUnit
				});
            });
		}
    }

    clearComments(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.ncData.descriptionText = this.previousComments;
            this.ncRecord.attachGrpAppr = this.previousMemoAttachement;
        });
    }

    /**
     * Configures HTML editors with optimized performance settings.
     * Creates separate configurations for read-only and editable editors.
     */
    /**
     * Creates a debounced function that delays invoking `func` until after `wait` milliseconds
     * have elapsed since the last time the debounced function was invoked.
     * @param func The function to debounce
     * @param wait The number of milliseconds to delay
     * @param editorId Unique identifier for this editor instance (for tracking timers)
     * @returns A debounced function
     */
    private createDebouncedFunction(func: Function, wait: number, editorId: string): Function {
        // Check if we already have a timer for this editor
        if (this.debouncedTimers.has(editorId)) {
            const existingTimer = this.debouncedTimers.get(editorId);
            clearTimeout(existingTimer);
            this.debouncedTimers.delete(editorId);
        }
        
        return (...args: any[]) => {
            const context = this;
            const executeFunction = () => {
                // Execute the original function with the provided arguments
                func.apply(context, args);
                
                // Clean up the timer reference
                this.debouncedTimers.delete(editorId);
            };
            
            // Create and store the new timer
            const timerId = window.setTimeout(executeFunction, wait);
            this.debouncedTimers.set(editorId, timerId);
            
            // Also add to the Set for redundant cleanup (safety mechanism)
            this.debounceTimers.add(timerId);
            
            return timerId;
        };
    }
    
    /**
     * Configures HTML editors with optimized performance settings
     * Creates separate configurations for read-only and editable editors
     */
    setEditorConfig() {
        // Create base editor config
        let editorConfig = getDefaultHtmlEditorConfig();
        
        // Run editor operations outside Angular zone for better performance
        this.ngZone.runOutsideAngular(() => {
            editorConfig.onContentReady = (e) => {
                const instance = e.component;
                const quillInstance = instance.getQuillInstance();
                if (!quillInstance) return;
                
                // Apply paste filter - this is a performance enhancement
                // that prevents unnecessary font processing on paste
                removeFontOnPasteFromHtml(quillInstance);
                
                // Only add text change handling for editable editors
                // Read-only editors don't need this event handling
                if (!instance.option('readOnly')) {
                    // Generate a unique editor ID for tracking its debounce timer
                    const editorId = `editor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
                    
                    // Create an optimized handler function that will be debounced
                    const updateModelAndUI = () => {
                        // Run UI updates inside Angular zone for proper change detection
                        this.ngZone.run(() => {
                            // Set data model as updated if applicable
                            this.domain.isNcUpdating = true;
                            
                            // Ensure change detection runs
                            this.markForCheck();
                        });
                    };
                    
                    // Create the debounced function with 200ms delay - optimal for typing
                    const debouncedUpdate = this.createDebouncedFunction(updateModelAndUI, 200, editorId);
                    
                    // Attach the optimized event handler to text-change events
                    quillInstance.on('text-change', (delta: any, oldDelta: any, source: string) => {
                        // Skip non-user changes (programmatic updates) to avoid feedback loops
                        if (source !== 'user') return;
                        
                        // Invoke the debounced update function
                        debouncedUpdate();
                    });
                }
            };
            
            // Apply editor-specific settings
            
            // Apply config to read-only approval comments editor
            if (this.approvalComments) {
                const readOnlyConfig = {...editorConfig};
                readOnlyConfig.readOnly = true;
                readOnlyConfig.height = 350;  // Match template height
                setHtmlConfigToComponent(this.approvalComments, readOnlyConfig);
            }
            
            // Apply config to editable instruction comments editor
            if (this.instructionComments) {
                const editableConfig = {...editorConfig};
                editableConfig.readOnly = false;
                editableConfig.height = 250;  // Match template height
                setHtmlConfigToComponent(this.instructionComments, editableConfig);
            }
        });
    }

	showNcApprovalsWarning(message?: string): void {
		this.tipSharedService.messageDialogBoxService.show(message ? message : this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
			this.unlockRecord();
		});
	}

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
					this.markAsReject(true);
				} else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
					this.unlockRecord();
				}
			});
	}

    showNextSplittedWarningMessage(): void {
        if (this.splittedWarningMsgs?.length) {
            this.warningMessage = this.splittedWarningMsgs[0];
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
        this.splittedWarningMsgs.splice(0, 1);
        this.showNextSplittedWarningMessage();
    }

    updateDmWhereUsedList(): void {
        this.updateCommentsAttachment.settings.prevAttachGrp = this.updateCommentsAttachment.settings.attachmentGrp;
        this.updateCommentsAttachment.settings.attachmentGrp = this.ncRecord.attachGrpAppr;
        this.updateCommentsAttachment.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.ncData.ncPn, null, "Approval Comments", this.ncRecord.ncsn);
        TipAttachmentBarComponent.updateDmWhereUsedList([this.updateCommentsAttachment]);
    }
}