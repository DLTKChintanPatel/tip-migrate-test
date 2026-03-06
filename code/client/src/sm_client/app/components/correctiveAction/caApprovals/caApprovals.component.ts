import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit, viewChild, signal, effect } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { DxHtmlEditorComponent } from "devextreme-angular/ui/html-editor";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { generateRecordLockInfoMessage } from "src/sm_client/app/utils/recordLockUtils";
import config from "devextreme/core/config";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { dateToFrmtDate, dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import * as lodash from 'lodash';
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { isNullOrEmpty, isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { RowDraggingReorderEvent } from "devextreme/ui/data_grid";
import { ValidateApprovedGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { CorrectiveActionCommonController } from "../correctiveActionCommon.controller";
import { CorrectiveActionDomain } from "../correctiveAction.domain";
import { CorrectiveActionService } from "../correctiveAction.service";
import { CaApprovalsService } from "./caApprovals.service";
import { CaTypeDomain } from "../caAdministration/caModuleSetup/caType/caType.domain";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { CaAppr } from "src/sm_client/app/common/dataservice/domain/caAppr.model";
import { CorrectHist } from "src/sm_client/app/common/dataservice/domain/correctHist.model";
import { GApprReject } from "src/sm_client/app/common/dataservice/domain/gApprReject.model";
import { CaApprovalsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/caApprovalsListRequestDTO.model";
import { stripTagsAndWhitespaceFromHTML } from "src/sm_client/app/utils/stringUtils";
import { InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import DataSource from "devextreme/data/data_source";
import { TipTrimSpaceDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.directive";
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";

@Component({
	selector: 'ca-approvals',
	templateUrl: './caApprovals.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [
        CommonModule,
        ReassigneeFindFormComponent,
        TipInfoDrilldownComponent,
        TipAttachmentBarComponent,
        DxHtmlEditorModule,
        GridComponent,
        FormsModule,
		TipTrimSpaceModule
    ],    
})
export class CaApprovalsComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
	stateName: string;
	// MIGRATION: StateParams replaced with any type for Angular Router compatibility
	stateParams: any;
	caApprovalsGridContainer: string = "caApprovalsGridContainer";
	caApprovalsGridData = signal<CaAppr[]>([]);
	caApprovalsGridResult = signal<CaAppr[]>([]);
	currentRevision: string = "";
	caApprovalsgridCanEdit = signal<boolean>(false);
	correctHistList = signal<CorrectHist[]>([]);
	caApprovalsGridConfig: TipGridConfig<CaAppr>;
	forceLoginChange: () => void;
	ApprUserName: string;
	addApprovalGrp = signal<boolean>(false);
	isStatusViewOnly: boolean;
	selectedRowData: CaAppr;
	ncRowData: CaAppr;
	previousComments: string;
	previousMemoAttachement: number;
	nextStatusAssignee: string;
	assignToTemp: string;
	approveStatus: string;
	doProcessToNextStatus = signal<boolean>(false);
	forceLoginIdApprContainer: string = 'forceLoginIdApprContainer';
	forceLoginIdApprGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
	forceLoginIdApprGridData = signal<GApprGroupsToLoginRel[]>([]);
	nextOrder: number;
	ApprPassword: string;
	thisContext: any;
	apprRejectReasons: any[];
	commentsReadOnly = signal<boolean>(false);
	caRowData: CaAppr;
	assignToNext: any;
	forceLoginIdApprAction: Function;
	changeApprovalType: string;
	apprRejectReason: any;
	apprRejectComment: string;
	apprRejectReasonConfirmed = signal<boolean>(false);
	reqApprRejectReason = signal<boolean>(false);
	reqApprRejectComment = signal<boolean>(false);
	apprRejectCommentConfirmed = signal<boolean>(false);
	mapSource: DataSource;
	isReverse = signal<boolean>(false);

	reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();

	forceLoginIdApprGrid = viewChild<GridComponent>('forceLoginIdApprGrid');
	caApprovalsGrid = viewChild<GridComponent>('caApprovalsGrid');
	forceLoginIdListGrid = viewChild<GridComponent>('forceLoginIdListGrid');
	approvalComments = viewChild<DxHtmlEditorComponent>('approvalComments');
	instructionComments = viewChild<DxHtmlEditorComponent>('instructionComments');
	updateCommentsAttachment = viewChild<TipAttachmentBarComponent>('updateCommentsAttachment');
	commentsAttachment = viewChild<TipAttachmentBarComponent>('commentsAttachment');
	apprRejectComments = viewChild<DxHtmlEditorComponent>('apprRejectComments');
	updateCommentsAttachSettings: TipAttachmentSettings;
	commentsAttachSettings: TipAttachmentSettings;

    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownComponentSignal = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);

	reassignFindFormSignal = viewChild<ReassigneeFindFormComponent>(ReassigneeFindFormComponent);

	constructor(public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public caTypeDomain: CaTypeDomain, public correctiveActionService: CorrectiveActionService, private caApprovalsService: CaApprovalsService, router: Router, private cdr: ChangeDetectorRef) {
        super('caApprovals', domain, tipSharedService, notificationService, correctiveActionService, router);
		this.caData.set({});
		this.caRecord.set({});
		this.caTypeDomain = caTypeDomain;
		this.thisContext = this;
		this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
		this.internalUser = (this.userData.restrictSupplier == null ? true : false);

		// Effects for setter-based viewChild signals
		effect(() => {
			const element = this.infoDrillDownComponentSignal();
			if (element) {
				this.infoDrillDownComponent.componentSetter(element);
			}
		});

		effect(() => {
			const element = this.reassignFindFormSignal();
			if (element) {
				this.reassignFindForm.componentSetter(element);
			}
		});
	}
	

	ngOnInit(): void {
		super.onInit();
		this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
		this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
		this.domain.sName = this.tipSharedService.stateInfoService.getCurrentState();
		if (this.userData.restrictSupplier) {
			this.getDefaultContacts();
		}

		this.setIsStatusViewOnly(true);
		this.getHistory();

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_CHANGED", () => {
			this.navigate([this.tipSharedService.stateInfoService.getCurrentState()], {});
			this.activate();
		});

		this.subscribeToEventQueueService(this.domain, "CA_RECORD_PROCESS", (assignTo) => {
			if (assignTo  && assignTo.payload && assignTo.payload.assignTo && typeof assignTo.payload.assignTo === 'string') {
				console.log("child", assignTo);
				this.process(assignTo.payload?.assignTo, true);
			} else {
				this.process(null, true);
			}
		});

		this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED', () => {
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
			this.activate();
        });

		this.subscribeToEventQueueService(this.domain, "OPEN_FORCE_LOGIN_MODAL", (queryArg) => {
			this.forceLoginIdOpen(queryArg.payload);
			this.isReverse.set(true);
		});

		this.activate();
		config({
			forceIsoDateParsing: false,
		})
	}

	ngOnDestroy(): void {
		super.onDestroy();
		config({
			forceIsoDateParsing: true,
		})
	}

	ngAfterViewInit(): void {
		this.setEditorConfig();
		if (isObjectNullOrEmpty(this.lang())) {
			this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
				this.caApprovalsGridConfig = this.getApprovalsGridConfig();
			});
		} else {
			this.caApprovalsGridConfig = this.getApprovalsGridConfig();
		}
		this.forceLoginIdApprGridConfig = this.getForceLoginIdApprGridConfig();
		this.refreshMapSource();
	}

	 refreshMapSource() {
			this.mapSource = new DataSource({
				"store"     : this.caApprovalsGridData()? this.caApprovalsGridData().slice() : [],
				"paginate"  : false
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
		setHtmlConfigToComponent(this.apprRejectComments(), editorConfig);
	}

	setIsStatusViewOnly(disabled: boolean): void {
		disabled = disabled || !this.domain.relatedCaTypeAllowsEdit();
		this.isStatusViewOnly = disabled;
	}

	activate() {
		super.activate();
		this.initAttachmentBars();
		this.caData.set(this.domain.getCaData());
		this.caPwadmin = this.domain.getCaPwadmin();
		this.caRecord.set(this.caData().caResults);
		this.caData.set({ ...this.caData(), descriptionText: "" });
		this.currentRevision = "";
		this.getApprRejectReasons();
		this.caType = this.caData().caTypes ? this.caData().caTypes : this.domain.getCaType();
		this.ApprUserName = this.userData.loginId;
		if (this.caRecord() && this.caRecord().casn > 0) {
			this.loadCAApprovalsGrid();
			this.currentRevision = this.caRecord().caRev ? this.caRecord().caRev : "";
			this.commentsAttachSettings.attachmentGrp = this.caRecord().attachGrpAppr;
			this.checkRecordLockStatus(this.caRecord().casn).then(data => {
				if (!this.objectIsEmpty(data)) {
					if (data.message) {
						this.warningMessage = this.getVariMessage(data.message);
						this.showCaApprovalsWarning(this.warningMessage);
					} else if (data.isLocked && this.domain.lockedByOther) {
						this.setScreenViewOnly(true);
						if (data.lockedBy != this.userData.loginId) {
							this.warningMessage = this.generateRecordLockInfoMessage(data);
							this.showCaApprovalsWarning(this.warningMessage);
						}
					} else {
						if (this.notificationService) {
							this.manageSubscription("CA" + this.caRecord().casn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
						}
					}
				}
			});
		} else {
			this.domain.setProcessEnabled(false);
		}
		this.addApprovalGrp.set(false);
		if (this.caRecord() && this.caRecord().casn > 0) {
			this.applyMenuItemAccess();
			this.loadCommentMemoText();
			// super.lockCa( this.caRecord.casn );
			this.domain.setHeaderInfo(this.caRecord());
		}
	}

	initAttachmentBars(): void {
		this.commentsAttachSettings = {
			"isViewOnly": true,
			"moduleType": "CA",
			"canInsertAttachment": false,
			"maxAttachmentSize": 0,
			"allowProprietary": false,
			"canShowProprietary": false,
			"businessUnit": "",
			"attachmentGrp": 0,
			"viewingDoc": false
		};

		this.updateCommentsAttachSettings = {
			"isViewOnly": false,
			"moduleType": "CA",
			"canInsertAttachment": true,
			"maxAttachmentSize": 0,
			"allowProprietary": false,
			"canShowProprietary": false,
			"businessUnit": "",
			"attachmentGrp": 0,
			"viewingDoc": false
		};

		this.setupAttachBars(this.commentsAttachSettings);
		this.setupAttachBars(this.updateCommentsAttachSettings);
		this.domain.allAttachmentBarSettings = [this.updateCommentsAttachment];
	}

	applyMenuItemAccess() {
		this.domain.userHasEditAccess.set(false);
		if (super.getUserCanViewPage(this, this.userData.menuAccessMap.CAtsApprovals336)) {
			if (super.getUserHasEditAccess(this, this.userData.menuAccessMap.CAtsApprovals336)) {
				this.setIsStatusViewOnly(!this.caRecord() || this.caRecord().caStatus != "WA");
				this.domain.userHasEditAccess.set(true);
			} else {
				this.setIsStatusViewOnly(true);
			}
		} else {
			this.setIsStatusViewOnly(true);
			this.warningMessage = this.lang().NOT_AUTHORIZED_CA_WA;
			this.navigate(['error'], { "data": this.warningMessage });
		}
	}

	getApprovalsGridConfig(): TipGridConfig<CaAppr> {
		let gridConfig = GridComponent.getGridDefaultConfig(this.caApprovalsGridContainer);
		gridConfig.columns = this.caApprovalsService.getApprovalsGridColumns(this.lang());
		gridConfig.columnAutoWidth = true;
		gridConfig.sorting = {
			"mode": 'multiple'
		};
		gridConfig.editing = {
			"mode": 'row'
		};
		gridConfig.onSelectionChanged = (e) => {
			// TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
			let selectedRow = e.component.getSelectedRowsData()[0];
			this.commentsReadOnly.set(selectedRow.revision != this.currentRevision);
			if (!this.commentsReadOnly()) {
				this.caData.set({ ...this.caData(), currentDescriptionText: this.caData().descriptionText });
				this.commentsAttachSettings.attachmentGrp = this.caRecord().attachGrpAppr;
			} else {
				for (let item of this.correctHistList()) {
					if (selectedRow.revision == item.caRev) {
						this.commentsAttachSettings.attachmentGrp = item.attachGrpAppr;
						let descriptionMemoReqDto = {
							"moduleType": "CA",
							"rStatus": "A",
							"mtsn": item.approvalMtsn ? item.approvalMtsn : 0,
							"businessUnit": item.businessUnit
						};
						this.caApprovalsService.getMemoText(descriptionMemoReqDto).subscribe(data => {
							this.caData.set({ ...this.caData(), currentDescriptionText: data.text });
						});
						break;
					}
				}
			}
		};
		gridConfig.onRowClick = (e) => {
			// TODO: Fix hlog usage - $log.info('onRowClick', e);
			if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
				this.selectedRowData = e.data;
			}
		};
		let superOnContentReady = gridConfig.onContentReady;
		gridConfig.onContentReady = (e) => {
			if (this.caApprovalsGridData() && this.caApprovalsGridData().length > 0) {
				// TODO: Fix hlog usage - $log.info('onContentReady');
				superOnContentReady(e);
				let dataGrid = this.caApprovalsGrid()?.getGridInstance();
				if (dataGrid) {
					let keys = dataGrid.getSelectedRowKeys();
					if (this.domain.nextRowIndex != -1) {
						this.selectAndUpdateRecord(e, this.domain.nextRowIndex);
						this.domain.nextRowIndex = -1;
					} else {
						if (keys.length == 0) {
							this.selectAndUpdateRecord(e, 0);
						}
					}
				}
				if (this.caApprovalsGridData()) {
					if (this.caApprovalsGridData().length > 0 && this.caRecord().caStatus == "WA") {
						this.process(null, this.stateParams.canAutoProcess);
					}
				}
				let filter =  dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
				this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);
				this.caApprovalsGridResult.set((this.mapSource.store() as any)._array.slice());
				if (filter || sortOptions) {
                    this.mapSource.load().then((items)=>{
                        // TODO: Fix hlog usage - $log.info('filtered datasource', items);
                        this.caApprovalsGridResult.set(items);
                    });
                }
			}
		};
		gridConfig.rowDragging = {
			allowReordering: this.caPwadmin.alwApprGroupAdd == "T" && !this.caData().recordAlreadyLocked,
			onReorder: this.handleApprovalReorder.bind(this),
			showDragIcons: false
		};
		gridConfig.onRowPrepared = (e) => {
			// TODO: Fix hlog usage - $log.info('rowPrepared', e);
			if (e.rowType != 'data') {
				return;
			}
			// e.rowElement.addClass( 'myRow' ).data( 'keyValue', e.key );
		};
		gridConfig.hoverStateEnabled = true;
		//gridConfig['stateStoring'] = initGridStateStoring(this, this.caListGridContainer, this.caListConfigGenericName);
		// gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.caListGridContainer, this.caListConfigGenericName, this.gridConfigList, this.lang(), this.qyeryButton);
		return gridConfig;
	}

	selectAndUpdateRecord(e, index: number) {
		e.component.selectRowsByIndexes([index]);
		this.caRowData = e.component.getSelectedRowsData()[0];
		this.selectedRowData = this.caRowData;
	}

	loadCommentMemoText(): void {
		let descriptionMemoReqDto: MemoRequestDTO = {
			"moduleType": "CA",
			"rStatus": "A",
			"mtsn": this.caRecord().approvalMtsn ? this.caRecord().approvalMtsn : 0,
			"businessUnit": this.userData.businessUnit
		};
		this.caApprovalsService.getMemoText(descriptionMemoReqDto)
			.subscribe(data => {
				this.caData.set({ ...this.caData(), descriptionText: data.text });
			});
	}

	loadCAApprovalsGrid(): void {
		let param: CaApprovalsListRequestDTO = {
			"casn": this.caData().caResults.casn,
			"businessUnit": this.userData.businessUnit,
		};
		this.caApprovalsService.getCAApprovalsData(param)
			.subscribe(data => {
				// TODO: Fix hlog usage - $log.info('Received: ', data);
				if (data.message) {
					this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					this.caApprovalsGridData.set(data.approvalsResponseDTO);
					this.domain.setProcessEnabled(this.caRecord().caStatus == "WA" && this.checkAllApproved());
					let dataGrid = this.caApprovalsGrid()?.getGridInstance();
					this.refreshMapSource();
					dataGrid.refresh();
				}
			});
	}

	checkAllApproved() {
		for (let i = 0; i < this.caApprovalsGridData().length; i++) {
			if (this.caApprovalsGridData()[i].revision == this.caRecord().caRev) {
				if (isNullOrEmpty(this.caApprovalsGridData()[i].datetimeAppr)) {
					return false;
				}
			}
		}
		return true;
	}

	createCAApprovalGroup(newWhoResp: string) {
		this.incrementOrd();
		let params = {

			"casn": this.caRecord().casn,
			"caType": this.caType.type,
			"enableApprovalByLocateCode": this.caType.enableApprovalRelation == 'T' ? true : false,
			"locateCode": this.caRecord().caLocation,
			"businessUnit": this.userData.businessUnit,
			"loginId": this.userData.loginId,
			"groupId": newWhoResp,
			"asmntOrder": this.nextOrder,
			"isInternalUser": this.internalUser,
			"isInsert": true

		};
		this.caApprovalsService.createOrUpdateCaApproval(params).subscribe(data => {
			let message = data.message;
			if (message) {
				if (message.indexOf("exception") >= 0) {
					this.warningMessage = message;
				} else {
					this.warningMessage = this.lang()[message];
				}
				this.showCaApprovalsWarning(this.warningMessage);
			} else {
				hideModal('#findAssigneeModel');
				this.caData.set({ ...this.caData(), caResults: data.caRecord });
				this.domain.setHeaderInfo(this.caData().caResults);
				super.unlockCa(this.caRecord().casn);
				// Bug Fix: Use navigateWithReload to refresh approval grid after adding requirement
				this.navigateWithReload('/app/correctiveaction/caapprovals', { 'reload': '/app/correctiveaction/caapprovals' });
			}
		});
	}

	incrementOrd(): void {
		let orders = [];
		for (var i = 0; i < this.caApprovalsGridData().length; i++) {
			orders.push(this.caApprovalsGridData()[i].asmntOrder);
		}
		orders.sort();
		let lastOrder = orders.slice(-1).pop();
		this.nextOrder = lastOrder + 1;
	}

	getApprRejectReasons() {
		let params = {
			"apprRejectQuery": {
				"apprRejectReason": null,
				"apprRejectDesc": null,
				"appliesToCa": 'T',
				"appliesToCh": null,
				"appliesToDm": null,
				"appliesToNc": null
			},
			"rStatus": "A",
			"businessUnit": this.userData.businessUnit
		};
		this.caApprovalsService.getApprRejectList(params)
			.subscribe(data => {
				// TODO: Fix hlog usage - $log.info('apprRejectList: ', data);
				if (data.message) {
					this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					this.apprRejectReasons = data.apprRejectList;
					for (let reason of this.apprRejectReasons) {
						if (reason.apprRejectDesc) {
							reason.apprRejectText = `${reason.apprRejectReason} - ${reason.apprRejectDesc}`;
						} else {
							reason.apprRejectText = reason.apprRejectReason;
						}
					}
					this.apprRejectReasons.sort((first, second) => {
						return first.apprRejectText.localeCompare(second.apprRejectText);
					});
				}
			});
	}

	process(reassignTo: string, canAutoProcess: boolean = false): void {
		if (canAutoProcess) {
			if (this.checkAllApproved()) {
				this.processToWFL(reassignTo);
			}
		}
	}

	processToWFL(reassignTo) {
		let params = {
			"nextState": 'WFL',
			"currentState": this.caRecord().caStatus,
			"casn": this.caRecord().casn,
			"caType": this.caType.type,
			"enableApprovalByLocateCode": this.caType.enableApprovalRelation == 'T' ? true : false,
			"locateCode": this.caRecord().caLocation,
			"businessUnit": this.userData.businessUnit,
			"loginId": this.userData.loginId,
			"isCreateApprovalGroup": false,
			"isInternalUser": this.internalUser,
			"reassignTo": reassignTo,
		};
		this.correctiveActionService.processCa(params).subscribe(data => {
			let message = data.message;
			if (message === "ASSIGN_LOGIN") {
				this.forceLoginIdOpen(data.loginIdList);
			} else if (message) {
				if (message.indexOf("exception") >= 0) {
					this.warningMessage = message;
				} else {
					this.warningMessage = this.lang()[message];
				}
				this.showCaApprovalsWarning(this.warningMessage)
			} else {
				this.caData.set({ ...this.caData(), caResults: data.caRecord });
                this.domain.setHeaderInfo( this.caData().caResults );
				this.setCurrentRecord( this.caData().caResults, true).then(response => {
					if(response) {
						if (this.getMenuAccessMatch('CAtsFollowup336') == 'N') {
							this.navigate([this.tipSharedService.stateInfoService.getCurrentState()], {});
						} else {
							this.domain.canLoadFollowUpCommentData = true;
							this.navigate(['/app/correctiveaction/cafollowup'], params);
						}
					}
				});
			}
		});
	}

	showCaApprovalsWarning(message?: string): void {
		this.tipSharedService.messageDialogBoxService.show(message ? message : this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
			this.unlockRecord();
		});
	}

	showMarkAsApprovedMessage(markAsApprovalMsg: string): void {
		this.tipSharedService.messageDialogBoxService.show(markAsApprovalMsg, this.enums.MESSAGE_DIALOG_BOX.YESNO)
			.then(response => {
				if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
					this.yesMarkAsApproved();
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

	unlockRecord() {
		super.unlockCa(this.caRecord().casn);
	}

	addRequirement(): void {
		this.lockCaRecord(this.caRecord().casn);
		this.reassignFindForm.loadComponent()
			.then(element => {
				this.addApprovalGrp.set(true);
				element.showPersonApprovalFindForm(false);
			});
	}

	markNotAppli() {
		this.lockCaRecord(this.caRecord().casn);
		if (this.selectedRowData.datetimeAppr != null) {
			this.warningMessage = "This approval has already been marked.";
			this.showCaApprovalsWarning(this.warningMessage)
		} else {
			let infoMessage = "Do you wish to mark as 'Not Applicable' the line assigned to " + this.selectedRowData.presp + " ?";
			this.tipSharedService.messageDialogBoxService.show(infoMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
				.then(response => {
					if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
						this.yesMarkNotAppli();
					} else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
						this.unlockRecord();
					}
				});
		}
	}

	yesMarkNotAppli(reassignTo?: string) {
		let params = {
			"casn": this.caRecord().casn,
			"caType": this.caType.type,
			"businessUnit": this.userData.businessUnit,
			"groupId": this.selectedRowData.presp,
			"caWhoResp": this.userData.loginId,
			"approvalStatus": "N/A",
			"caApprPk": this.selectedRowData.caApprPk,
			"asmntOrder": this.selectedRowData.asmntOrder,
			"revision": this.selectedRowData.revision,
			"isInsert": false,
			"reassignTo": reassignTo,
		};
		this.caApprovalsService.markNotApplicable(params)
			.subscribe(data => {
				// TODO: Fix hlog usage - $log.info('Received: ', data);
				if (data.message) {
					if (data.message === "ASSIGN_LOGIN") {
						this.forceLoginIdApprAction = () => {
							this.yesMarkNotAppli(this.assignToNext);
						};
						this.forceLoginIdAppr(data.loginIdList);
					} else {
						if (this.lang()[data.message]) {
							this.warningMessage = this.lang()[data.message];
							this.showCaApprovalsWarning(this.warningMessage);
						} else {
							this.warningMessage = data.message;
							this.showCaApprovalsWarning(this.warningMessage);
						}
					}
				} else {
					this.caData.set({ ...this.caData(), caResults: data.caRecord });
					this.domain.setHeaderInfo(this.caData().caResults);
					super.unlockCa(this.caRecord().casn);
					this.domain.nextRowIndex = (this.caApprovalsGridResult().indexOf(this.selectedRowData) + 1) % this.caApprovalsGridResult().length;
					this.navigateWithReload('/app/correctiveaction/caapprovals', { 'canAutoProcess': true, "reload": '/app/correctiveaction/caapprovals' });
				}
			});
	}

	markAsApprove() {
		this.lockCaRecord(this.caRecord().casn);
		if (this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby) {
			this.warningMessage = "This approval has already been marked.";
			this.showCaApprovalsWarning(this.warningMessage);
		} else {
			let params: ValidateApprovedGrpRequestDTO = {
				"loginid": this.userData.loginId,
				"businessUnit": this.userData.businessUnit,
				"responsibleForAppr": this.selectedRowData.presp,
				"moduleName": "CA"
			};
			this.caApprovalsService.validateApprovedGrp(params)
				.subscribe(data => {
					// TODO: Fix hlog usage - $log.info('Received: ', data);
					if (data.message) {
						this.warningMessage = data.message;
						this.showCaApprovalsWarning(this.warningMessage);
					} else {
						if (data.isValid == true) {
							let markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.selectedRowData.presp + " ?";
							this.ApprUserName = this.userData.loginId;
							this.showMarkAsApprovedMessage(markAsApprovalMsg);
						} else if (this.isSamlUserWithSuppressSsoApprovalTurnedOff()) {
								window.localStorage.setItem('moduleSn', this.caRecord().casn.toString());
								window.localStorage.setItem('caType', this.caType.type);
								window.localStorage.setItem('businessUnit', this.userData.businessUnit);
								window.localStorage.setItem('groupId', this.selectedRowData.presp);
								window.localStorage.setItem('caWhoResp', this.ApprUserName ? this.ApprUserName : this.userData.loginId);
								window.localStorage.setItem('approvalStatus', "ACC");
								window.localStorage.setItem('caApprPk', this.selectedRowData.caApprPk.toString());
								window.localStorage.setItem('asmntOrder', this.selectedRowData.asmntOrder.toString());
								window.localStorage.setItem('revision', this.selectedRowData.revision);
								window.localStorage.setItem('isInsert', "false");
								window.localStorage.setItem('moduleName', 'CA');
								window.localStorage.setItem('userChanged', "true");

								super.unlockCa(this.caRecord().casn);
								window.open("../saml/login", '_blank');
								showModal('#newuserDetectMessage');
						} else {
							this.changeApprovalType = "APR";
							showModal('#changeApprovalModel');
						}
					}
				});
		}
	}

	markAsReject(): void {
		this.lockCaRecord(this.caRecord().casn);
		if (this.selectedRowData.datetimeAppr || this.selectedRowData.approvedby) {
			this.warningMessage = "This approval has already been marked.";
			this.showCaApprovalsWarning(this.warningMessage);
		} else {
			let params: ValidateApprovedGrpRequestDTO = {
				"loginid": this.userData.loginId,
				"businessUnit": this.userData.businessUnit,
				"responsibleForAppr": this.selectedRowData.presp,
				"moduleName": "CA"
			};
			this.caApprovalsService.validateApprovedGrp(params)
				.subscribe(data => {
					// TODO: Fix hlog usage - $log.info('Received: ', data);
					if (data.message) {
						this.warningMessage = data.message;
						this.showCaApprovalsWarning(this.warningMessage);
					} else {
						if (data.isValid == true) {
							let markAsRejectMsg = this.lang().MARK_LINE_AS_REJECT;
							markAsRejectMsg = markAsRejectMsg.replace("%1%", this.selectedRowData.presp);
							this.showMarkAsRejectMessage(markAsRejectMsg);
						} else if (this.isSamlUserWithSuppressSsoApprovalTurnedOff()) {
								window.localStorage.setItem('moduleSn', this.caRecord().casn.toString());
								window.localStorage.setItem('caType', this.caType.type);
								window.localStorage.setItem('businessUnit', this.userData.businessUnit);
								window.localStorage.setItem('groupId', this.selectedRowData.presp);
								window.localStorage.setItem('caWhoResp', this.ApprUserName ? this.ApprUserName : this.userData.loginId);
								window.localStorage.setItem('approvalStatus', "REJ");
								window.localStorage.setItem('caApprPk', this.selectedRowData.caApprPk.toString());
								window.localStorage.setItem('asmntOrder', this.selectedRowData.asmntOrder.toString());
								window.localStorage.setItem('revision', this.selectedRowData.revision);
								window.localStorage.setItem('isInsert', "false");
								window.localStorage.setItem('moduleName', 'CA');
								window.localStorage.setItem('userChanged', "true");

								window.open("../saml/login", '_blank');
								showModal('#newuserDetectMessage');
						} else {
							this.changeApprovalType = "REJ";
							showModal('#changeApprovalModel');
						}
					}
				});
		}
	}

	changeAppr(): void {
        if ( !this.ApprUserName && !this.ApprPassword ) {
			hideModal('#changeApprovalModel');
            this.warningMessage = this.lang().INVALID_LOGIN_CREDENTIAL;
			this.showCaApprovalsWarning(this.warningMessage);
        } else {
            let params: ValidateApprovedGrpRequestDTO = {
                "loginid":            this.ApprUserName,
                "passwd":             this.ApprPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.selectedRowData.presp,
                "userChanged":        true,
                "moduleName":         "CA"
            };
            this.caApprovalsService.validateApprovedGrp( params )
                .subscribe( data => {
                    // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                    if ( data.message ) {
                        hideModal('#changeApprovalModel');
                        this.warningMessage = data.message;
                        this.showCaApprovalsWarning(this.warningMessage);
                        this.apprModelClear();
                    } else {
                        if ( data.isValid == true ) {
							hideModal('#changeApprovalModel');
                            if (this.changeApprovalType == "REJ") {
                                let markAsRejMsg = this.lang().MARK_LINE_AS_REJECT;
                                markAsRejMsg = markAsRejMsg.replace("%1%", this.selectedRowData.presp);
								this.showMarkAsRejectMessage(markAsRejMsg);
                            } else {
                                let markAsApprovalMsg = "Do you want to mark as 'Approved' the line assigned to " + this.selectedRowData.presp + " ?";
								this.showMarkAsApprovedMessage(markAsApprovalMsg);
                            }
                        } else {
                            hideModal('#changeApprovalModel');
                            this.warningMessage = this.lang().INVALID_LOGIN_CREDENTIAL;
							this.showCaApprovalsWarning(this.warningMessage);
                            this.apprModelClear();
                        }
                    }
                } );
        }
    }

	requestApprReject() {
		this.apprRejectReason = null;
		this.apprRejectComment = "";
		this.apprRejectReasonConfirmed.set(false);
		this.apprRejectCommentConfirmed.set(false);
		this.reqApprRejectReason.set(this.caType.caTypeExt.reqApprRejectReason == 'P');
		this.reqApprRejectComment.set(this.caType.caTypeExt.reqApprRejectComment == 'P');
		showModal('#apprRejectReason');
	}

	yesMarkAsApproved(reassignTo?: string): void {
		let dataGrid = this.caApprovalsGrid()?.getGridInstance();
		let selectedRowData = dataGrid.getSelectedRowsData()[0];
		// TODO: Fix hlog usage - $log.info('ApprUserName: ', this.ApprUserName);
		let params = {
			"casn": this.caRecord().casn,
			"caType": this.caType.type,
			"businessUnit": this.userData.businessUnit,
			"groupId": selectedRowData.presp,
			"caWhoResp": this.ApprUserName ? this.ApprUserName : this.userData.loginId,
			"approvalStatus": "ACC",
			"caApprPk": selectedRowData.caApprPk,
			"asmntOrder": selectedRowData.asmntOrder,
			"revision": selectedRowData.revision,
			"isInsert": false,
			"reassignTo": reassignTo,
		};
		this.caApprovalsService.markNotApplicable(params)
			.subscribe(data => {
				// TODO: Fix hlog usage - $log.info('Received: ', data);
				if (data.message) {
					if (data.message === "ASSIGN_LOGIN") {
						this.forceLoginIdApprAction = () => {
							this.yesMarkAsApproved(this.assignToNext);
						};
						this.forceLoginIdAppr(data.loginIdList);
					} else {
						if (this.lang()[data.message]) {
							this.warningMessage = this.lang()[data.message];
							this.showCaApprovalsWarning(this.warningMessage);
						} else {
							this.warningMessage = data.message;
							this.showCaApprovalsWarning(this.warningMessage);
						}
					}
				} else {
					this.caData.set({ ...this.caData(), caResults: data.caRecord });
					this.apprModelClear();
					this.domain.setHeaderInfo(this.caData().caResults);
					super.unlockCa(this.caRecord().casn);
					this.domain.nextRowIndex = (this.caApprovalsGridResult().indexOf(this.selectedRowData) + 1) % this.caApprovalsGridResult().length;
					this.navigateWithReload('/app/correctiveaction/caapprovals', { 'canAutoProcess': true, "reload": '/app/correctiveaction/caapprovals' });
				}
			});
	}

	yesMarkAsReject(reassignTo?: string): void {
		//yesMarkAsReject () {
		let dataGrid = this.caApprovalsGrid()?.getGridInstance();
		let selectedRowData = dataGrid.getSelectedRowsData()[0];
		// TODO: Fix hlog usage - $log.info('ApprUserName: ', this.ApprUserName);
		let params = {
			"casn": this.caRecord().casn,
			"caType": this.caType.type,
			"businessUnit": this.userData.businessUnit,
			"groupId": selectedRowData.presp,
			"caWhoResp": this.ApprUserName ? this.ApprUserName : this.userData.loginId,
			"approvalStatus": "REJ",
			"caApprPk": selectedRowData.caApprPk,
			"asmntOrder": selectedRowData.asmntOrder,
			"revision": selectedRowData.revision,
			"isInsert": false,
			//"reassignTo":     this.caRecord().caWhoResp,
			"reassignTo": reassignTo,
			"apprRejectReason": this.apprRejectReason,
			"apprRejectComment": this.apprRejectComment
		};
		this.caApprovalsService.markNotApplicable(params)
			.subscribe(data => {
				// TODO: Fix hlog usage - $log.info('Received: ', data);
				if (data.message) {
					//should never go into this logic based on badri but im keeping it here incase we want to add it back in
					if (data.message === "ASSIGN_LOGIN") {
						this.forceLoginIdApprAction = () => {
							this.yesMarkAsReject(this.assignToNext);
						};
						this.forceLoginIdAppr(data.loginIdList);
					} else {
						this.warningMessage = data.message;
						this.showCaApprovalsWarning(this.warningMessage);
					}
				} else {
					this.caData.set({ ...this.caData(), caResults: data.caRecord });
					this.apprModelClear();
					this.domain.setHeaderInfo(this.caData().caResults);
					super.unlockCa(this.caRecord().casn);
					this.domain.nextRowIndex = (this.caApprovalsGridResult().indexOf(this.selectedRowData) + 1) % this.caApprovalsGridResult().length;
					this.navigateWithReload('/app/correctiveaction/caapprovals', {});
				}
			});
	}

	apprReject () {
        if (this.caType.caTypeExt.reqApprRejectReason == 'P' && !this.apprRejectReason) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_AN_APPROVAL_REJECTION_REASON_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            this.apprRejectReasonConfirmed.set(false);
            this.apprRejectCommentConfirmed.set(false);
            setTimeout(() => {
                $('#apprRejectReasonField').focus();
            }, 100);
            this.unlockRecord();
            return;
        }
        if (this.caType.caTypeExt.reqApprRejectComment == 'P' && !stripTagsAndWhitespaceFromHTML(this.apprRejectComment)) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('PLEASE_ENTER_AN_APPROVAL_REJECTION_COMMENT_BEFORE_CONTINUING'), this.enums.MESSAGE_DIALOG_BOX.OK);
            this.apprRejectReasonConfirmed.set(false);
            this.apprRejectCommentConfirmed.set(false);
            setTimeout(() => {
                $('#apprRejectCommentField').focus();
            }, 100);
            this.unlockRecord();
            return;
        }
        if (!this.apprRejectReasonConfirmed()) {
            if (this.caType.caTypeExt.reqApprRejectReason == 'M' && !this.apprRejectReason) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('YOU_HAVE_NOT_ENTERED_AN_APPROVAL_REJECTION_REASON_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.apprRejectReasonConfirmed.set(true);
                        this.apprReject();
                        return;
                    } else {
                        this.apprRejectReasonConfirmed.set(false);
                        this.apprRejectCommentConfirmed.set(false);
                        setTimeout(() => {
                            $('#apprRejectReasonField').focus();
                        }, 100);
                        this.unlockRecord();
                    }
                });
                return;
            }
        }
        if (!this.apprRejectCommentConfirmed()) {
            if (this.caType.caTypeExt.reqApprRejectComment == 'M' && !stripTagsAndWhitespaceFromHTML(this.apprRejectComment)) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('YOU_HAVE_NOT_ENTERED_AN_APPROVAL_REJECTION_COMMENT_DO_YOU_WISH_TO_CONTINUE'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.apprRejectCommentConfirmed.set(true);
                        this.apprReject();
                        return;
                    } else {
                        this.apprRejectReasonConfirmed.set(false);
                        this.apprRejectCommentConfirmed.set(false);
                        setTimeout(() => {
                            $('#apprRejectCommentField').focus();
                        }, 100);
                        this.unlockRecord();
                    }
                });
                return;
            }
        }
		hideModal('#apprRejectReason');
		let newComment = this.caData().descriptionText;
        if (this.apprRejectComment) {
            this.caData.set({ ...this.caData(), descriptionText: this.caData().descriptionText + '<br>' + this.apprRejectComment });
            this.caData.set({ ...this.caData(), currentDescriptionText: this.caData().descriptionText });
        }
        let coRecordParams = lodash.clone( this.caRecord() );
        super.formatDatesDB ( coRecordParams );
        let descriptionMemoReqDto = {
            "casn":                this.caRecord().casn,
            "approvalDescription": this.caData().descriptionText,
            "approvalMtsn":        this.caRecord().approvalMtsn,
            "businessUnit":        this.userData.businessUnit,
            "caRecord":            coRecordParams
        };
        this.caApprovalsService.updateApprovalComment( descriptionMemoReqDto )
            .subscribe( data => {
                this.domain.setCaRecord( data.caRecord );
                this.yesMarkAsReject();
            } );
    }

	apprModelClear() {
		this.ApprUserName = null;
		this.ApprPassword = null;
	}

	getForceLoginIdApprGridConfig(): TipGridConfig<GApprGroupsToLoginRel> {
		let gridConfig = GridComponent.getGridDefaultConfig(this.forceLoginIdApprContainer);
		gridConfig.columns = this.caApprovalsService.getLoginIdGridColumns(this.lang());
		gridConfig.columnAutoWidth = true;
		gridConfig.wordWrapEnabled = true;
		let superOnContentReady = gridConfig.onContentReady;
		gridConfig.onContentReady = (e) => {
			if (this.forceLoginIdApprGridData() && this.forceLoginIdApprGridData().length > 0) {
				// TODO: Fix hlog usage - $log.info('onContentReady', e);
				superOnContentReady(e);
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
			// TODO: Fix hlog usage - $log.info('onRowClick getLoginIdGridConfig', e);
			if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
				this.setData(e.data);
			}
		};
		gridConfig.onSelectionChanged = (e) => {
			// TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
		};
		gridConfig.export = {
			"enabled": false
		};
		return gridConfig;
	}

	setData(data: GApprGroupsToLoginRel): void {
		if (data) {
			this.assignToNext = data.loginid;
		}
	}

	forceLoginIdAppr(loginList) {
		this.forceLoginIdApprGridData.set(loginList);
		showModal('#forceLoginIdApprModal');
	}

	forceLoginIdApprCancel() {
		this.forceLoginIdApprAction = null;
		super.unlockCa(this.caRecord().casn);
		hideModal('#forceLoginIdApprModal');
	}

	forceLoginIdApprOk() {
		let dataGrid = this.forceLoginIdApprGrid()?.getGridInstance();
		let selectedRows = dataGrid.getSelectedRowsData();
		this.assignToNext = selectedRows[0].loginid;
		hideModal('#forceLoginIdApprModal');
		let action = this.forceLoginIdApprAction;
		this.forceLoginIdApprAction = null;
		if (action) {
			action();
		}
	}

	addMemoText(): void {
        this.previousComments = this.caData().descriptionText;
        this.previousMemoAttachement = this.caRecord().attachGrpAppr;
        this.updateCommentsAttachSettings.attachmentGrp = this.caRecord().attachGrpAppr;
        this.lockCaRecord(this.caRecord().casn);
		showModal("#approvalCommentsModel");
    }

	saveComments(): void {
        TipAttachmentBarComponent.saveAttachmentBars([this.updateCommentsAttachment()]).then(() => {
			let coRecordParams = lodash.clone( this.caRecord() );
            super.formatDatesDB ( coRecordParams );
            // coRecordParams.caDateReq = coRecordParams.caDateReq ? this.dateToFrmtDate( coRecordParams.caDateReq ) : null;
            // coRecordParams.dateResponseReceived = coRecordParams.dateResponseReceived ? this.dateToFrmtDate( coRecordParams.dateResponseReceived ) : null;
            // coRecordParams.caExtension = coRecordParams.caExtension ? this.dateToFrmtDate( coRecordParams.caExtension ) : null;
            let descriptionMemoReqDto = {
                "casn":                this.caRecord().casn,
                "approvalDescription": this.caData().descriptionText,
                "approvalMtsn":        this.caRecord().approvalMtsn,
                "businessUnit":        this.userData.businessUnit,
                "caRecord":            coRecordParams
            };
            this.caApprovalsService.updateApprovalComment(descriptionMemoReqDto)
                .subscribe(data => {
					this.domain.setCaRecord( data.caRecord );
                    super.unlockCa( this.caRecord().casn );
                    hideModal('#approvalCommentsModel');
                    this.caData.set({ ...this.caData(), currentDescriptionText: this.caData().descriptionText });
                    this.updateDmWhereUsedList();
                });
        });
    }

	saveCommentAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.caRecord.set({ ...this.caRecord(), attachGrpAppr: attachmentGrp });
    }

	clearComments(): void {
        TipAttachmentBarComponent.cancelAttachmentBars([this.updateCommentsAttachment()]).then(() => {
            this.caData.set({ ...this.caData(), descriptionText: this.previousComments });
            this.caRecord.set({ ...this.caRecord(), attachGrpAppr: this.previousMemoAttachement });
        });
    }

	drilldownApprovedBy(index: number): void {
        let datagrid = this.caApprovalsGrid()?.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.lang().APPROVED_BY, {
					drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
					drilldownValue: data.approvedby,
					businessUnit: data.businessUnit
				});
            });
		}
    }

	drilldownRespFor(index: number): void {
        let datagrid = this.caApprovalsGrid()?.getGridInstance();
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

	getHistory() {
		if (this.domain.caData()?.caResults) {
			let params = {
				"casn": this.domain.caData().caResults.casn,
				"businessUnit": this.userData.businessUnit
			};
			this.caApprovalsService.getCorrectHistList(params).subscribe(data => {
				if (data.message) {
					this.warningMessage = data.message;
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					if (data.correctHistList) {
						this.correctHistList.set(data.correctHistList);
					} else {
						this.correctHistList.set([]);
					}
				}
			});
		} else {
			this.correctHistList.set([]);
		}
	}

	handleApprovalReorder(e: RowDraggingReorderEvent) {
		const visibleRows = e.component.getVisibleRows();
		const targetIndex = this.caApprovalsGridData().indexOf(visibleRows[e.toIndex].data);
		const draggingIndex = this.caApprovalsGridData().indexOf(e.itemData);
		const draggingRowKey = this.caApprovalsGridData()[draggingIndex];
		const targetRowKey = this.caApprovalsGridData()[targetIndex];
		if (draggingRowKey.revision == this.currentRevision && targetRowKey.revision == this.currentRevision) {
			let draggingSequence = draggingRowKey.asmntOrder;
			let targetSequence = targetRowKey.asmntOrder;
			let draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
			let moveTo = lodash.cloneDeep(targetRowKey);

			this.caApprovalsGridData.update(data => {
				const newData = [...data];
				newData.forEach(row => {
					if (row.asmntOrder > Math.min(targetSequence, draggingSequence) && row.asmntOrder < Math.max(targetSequence, draggingSequence)) {
						row.asmntOrder += draggingDirection;
					}
				});
				newData[targetIndex].asmntOrder += draggingDirection;
				newData[draggingIndex].asmntOrder = moveTo.asmntOrder;
				newData.splice(draggingIndex, 1);
				newData.splice(targetIndex, 0, draggingRowKey);
				return newData;
			});

			this.caApprovalsGrid()?.getGridInstance().refresh();
			this.caApprovalsGrid()?.getGridInstance().repaint();
			this.sortApprovals();
		}
	}

	sortApprovals() {
		let sortApprovalsReqDto = {
			"casn": this.caRecord().casn,
			"businessUnit": this.userData.businessUnit,
			"caApprList": this.caApprovalsGridData()
		};
		this.caApprovalsService.sortApprovals(sortApprovalsReqDto)
			.subscribe(() => {
				this.loadCAApprovalsGrid();
			});
	}

	forceLoginIdOpen(loginList) {
		this.loginIdContainer = 'loginIdContainer';
		this.loginIdGridConfig = this.getLoginIdGridConfig(this.loginIdContainer, this.forceLoginIdListGrid());
		this.loginIdGridData = loginList;
		showModal('#forceLoginIdModal');
	}

	forceLoginIdModalClickCancel() {
		//do nothing else for now this might be disabled in the future - rjs
		hideModal('#forceLoginIdModal');
	}

	forceLoginIdModalClickOk() {
		let dataGrid = this.forceLoginIdListGrid()?.getGridInstance();
		let selectedRows = dataGrid.getSelectedRowsData();
		this.assignToTemp = selectedRows[0].loginid;
		hideModal('#forceLoginIdModal');
		console.log("parent", this.assignToTemp);
		if (this.isReverse()) {
			this.domain.dispatchEvent("REVERSE_CA", {"comments": this.domain.reverseComments, "assignTo": this.assignToTemp});
		} else {
			this.domain.dispatchEvent('CA_RECORD_PROCESS', { "assignTo": this.assignToTemp });

		}

	}

	getDefaultContacts(): void {
		if (this.caRecord() && this.caRecord().caSupplier) {
			let params = {
				"supplier": this.caRecord().caSupplier,
				"siteCode": isNullOrEmpty(this.caRecord().siteCode) ? this.userData.businessUnitObj.defaultSiteCode : this.caRecord().siteCode,
				"businessUnit": this.caRecord().businessUnit
			};

			this.caApprovalsService.getSupplierDefaultContacts(params).subscribe(data => {
				if (data.message) {
					this.warningMessage = data.message;
					this.showCaApprovalsWarning(this.warningMessage);
				} else {
                    this.domain.defaultContacts = [];
					if (!listNullOrEmpty(data.contactList)) {
						this.domain.defaultContacts[0] = data.contactList[0];
						if (data.contactList[1]) {
							this.domain.defaultContacts[1] = data.contactList[1];
						}
					}
				}
			});
		}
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
        const settings = this.updateCommentsAttachment()?.settings();
        this.updateCommentsAttachSettings = {
            ...settings,
            prevAttachGrp: this.previousMemoAttachement,
            attachmentGrp: this.caRecord().attachGrpAppr,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.getCaRecord().caPn,
                null, "Approval Comments", this.domain.getCaRecord().casn)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.updateCommentsAttachSettings],
            this.updateCommentsAttachment()?.attachmentService,
            this.updateCommentsAttachment()?.lang()
        );
    }

	cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                // this.saveData();
                if ( ( !transitionInfo.goingToState.includes( "/app/correctiveaction" ) || transitionInfo.goingToState.includes( "/app/correctiveaction/calist" ) ) && this.caRecord() && this.caRecord().casn > 0 ) {
                    super.unlockCa( this.caRecord().casn );
                    //this.domain.lockedByOther = false;
                }
                if ( !transitionInfo.goingToState.includes( "/app/correctiveaction" ) ) {
                    this.domain.setCaReturnState(null);
                    this.domain.clearPreviousStateData();
                }
                break;
            case "tip:download":
                if ( this.commentsAttachSettings.viewingDoc || this.updateCommentsAttachSettings.viewingDoc ) {
                    this.commentsAttachSettings.viewingDoc = false;
                    this.updateCommentsAttachSettings.viewingDoc = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.caRecord() && this.caRecord().casn > 0 ) {
                    super.unlockCa( this.caRecord().casn );
                }
                break;
        }
		return true;
    }

}
