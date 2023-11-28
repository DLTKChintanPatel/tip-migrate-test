import { AfterViewInit, ChangeDetectorRef, Component, OnDestroy, OnInit, QueryList, ViewChild, ViewChildren } from "@angular/core";
import { StateParams } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import $log from 'hlog';
import lodash from "lodash";
import { CaLineItem, CorrectiveActionCommonController } from "../correctiveActionCommon.controller";
import { CaData, CorrectiveActionDomain, ExtendedCaRecord } from "../correctiveAction.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { CorrectiveActionService } from "../correctiveAction.service";
import { CaTypeDomain } from "../caAdministration/caModuleSetup/caType/caType.domain";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipZoomMemoFormComponent } from "../../common/tipZoomMemoForm/tipZoomMemoForm.component";
import { ReassigneeFindFormComponent } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { TipQaUiElement, TipQaUiElementId, TipQaUiEvent } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { isNullOrEmpty, objectIsEmpty } from "../../../utils/objectUtils";
import { hideModal, showModal } from "../../../utils/htmlComponentUtils";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { CaTaskPlanTemplateResponseDTO } from "../../../common/dataservice/dto/CaTaskPlanTemplateResponseDTO.model";
import { CaTaskPlanTemplateLower } from "../../../common/dataservice/domain/caTaskPlanTemplateLower.model";
import { GCaCode } from "../../../common/dataservice/domain/gCaCode.model";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { CaTaskPlanDTO } from "../../../common/dataservice/dto/caTaskPlanDTO.model";
import { CaTaskPlanService } from "./caTaskPlan.service";
import { dateToFrmtDate } from "../../../utils/dateUtils";
import { AttachmentCopyRequestDTO } from "../../../common/dataservice/dto/attachmentCopyRequestDTO.model";
import { MemoRequestDTO } from "../../../common/dataservice/dto/memoRequestDTO.model";
import { AssigneeRecordDataDTO } from "../../../common/dataservice/dto/assigneeRecordDataDTO.model";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "../../../utils/dxUtils/dxHtmlUtils";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { LazyLoadedChildHelper } from "../../../sharedTools/LazyLoadedChildHelper";
import { LoginIdFindFormComponent } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { firstValueFrom } from "../../../utils/observableUtils";
import { CaTaskPlanTemplateDTO } from "../../../common/dataservice/dto/CaTaskPlanTemplateDTO.model";
import { TipInfoDrilldownComponent } from "../../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { CAToAMRelationRequestDTO } from "src/sm_client/app/common/dataservice/dto/cAToAMRelationRequestDTO.model";

@Component({
	selector: 'ca-task-plan',
	templateUrl: './caTaskPlan.html',
})
export class CaTaskPlanComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
	stateName: string;
	fromState: string;
	stateParams: StateParams;
	caRecord: ExtendedCaRecord;
	canEditWithoutReverse: boolean = false;
	canEditThisStatus: boolean = false;

	caTaskPlanGridContainer: string = 'caTaskPlanGridContainer';
	caCodesGridContainer: string = 'caCodesGridContainer';
	taskPlanTemplateUpperGridContainer: string = 'taskPlanTemplateUpperGridContainer';
	taskPlanTemplateLowerGridContainer: string = 'taskPlanTemplateLowerGridContainer';
	caTaskPlanGridGenericName: string = 'cataskplan';
	gridCanEdit: boolean;
	recordIsViewOnly: boolean;
	screenReadOnly: boolean;
	selectTask: boolean = false;
	taskPlanTemplates: CaTaskPlanTemplateResponseDTO[];
	taskPlanTemplateLower: CaTaskPlanTemplateLower[];
	taskPlanTemplateUpperGridConfig: TipGridConfig<CaTaskPlanTemplateResponseDTO>;
	taskPlanTemplateLowerGridConfig: TipGridConfig<CaTaskPlanTemplateLower>;
	caTaskTemplateCodeText: string;
	caTaskCodeText: string;
	zoomElement: TipQaUiElement;
	caCodesGridData: GCaCode[];
	caTCodesGridConfig: TipGridConfig<GCaCode>;
	gridKey: CaTaskPlanDTO;
	caTaskPlanGridHelper: GridHelper;
	capaAttachSettings: TipAttachmentSettings;
	followUpAttachSettings: TipAttachmentSettings;
	taskElement: TipQaUiElement;
	followElement: TipQaUiElement;
	currentLetter: string;
	caTaskPlanGridConfig: TipGridConfig<CaTaskPlanDTO>;
	caCodesGridConfig: TipGridConfig<GCaCode>;
	taskPlanAttachmentBarComponents: TipAttachmentBarComponent[] = [];
	letterList: { letter: string }[];
	followupText: string;
	taskPlanText: string;
	caTaskPlanGridData: CaTaskPlanDTO[];
	validFail: boolean;

	canAddFollowupComments: boolean = true;
	canCompleteReopen: boolean = true;
	deleteTaskplanData: boolean = false;
	isDataValid: boolean = false;
	isModified?: boolean = false;
	caTaskPlanSaved?: boolean = false;
	savedDataWarningMsgs: any[];
	thisContext: any;
	lookUp: {};
	caRecordOrig: ExtendedCaRecord;
	standardTextModalValue: string;
	changeDetectorRef: ChangeDetectorRef;
	continueWithoutSaving: boolean;
	caLineItemOrig: CaLineItem;
	caData: CaData;
	updateHeader: boolean = true;
	targetRow: null;
	caRowData: any;
	selectedRowIndex: number;
	taskPlanTextChanged: boolean = false;
	followUpTextChanged: boolean = false;
	canEditTextBox: boolean;
    taskPlanGridDataCopy: CaTaskPlanDTO[];

	@ViewChild('caTaskPlanGrid') caTaskPlanGrid: GridComponent;
	@ViewChild('caCodesGrid') caCodesGrid: GridComponent;
	@ViewChild('taskPlanTemplateUpperGrid') taskPlanTemplateUpperGrid: GridComponent;
	@ViewChild('taskPlanTemplateLowerGrid') taskPlanTemplateLowerGrid: GridComponent;

	@ViewChild("taskInsAttachment") taskInsAttachment: TipAttachmentBarComponent;
	@ViewChild("followUpAttachment") followUpAttachment: TipAttachmentBarComponent;

	@ViewChild("taskPlanComments") taskPlanComments: DxHtmlEditorComponent;
	@ViewChild("followUpComments") followUpComments: DxHtmlEditorComponent;

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
    this.loginIdFindForm.componentSetter(element);
    }

	@ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
	reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
	loginIdFindFormClickIndex: any;
	@ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
		this.reassignFindForm.componentSetter(element);
	}
	
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

	constructor(public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService,
		public notificationService: NotificationService, public caTypeDomain: CaTypeDomain,
		public correctiveActionService: CorrectiveActionService,
		private caTaskPlanService: CaTaskPlanService) {
		super('caClosure', domain, tipSharedService, notificationService, correctiveActionService);

		this.caData = this.domain.getCaData();
		this.caPwadmin = this.domain.getCaPwadmin();
		this.caRecord = this.caData.caResults;
		this.caTypeDomain = caTypeDomain;
		this.angularDataService = tipSharedService.angularDataService;
		this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
		this.internalUser = (this.userData.restrictSupplier == null ? true : false);
		this.caLineItem = {};
		this.thisContext = this;
		this.caType = this.caData.caTypes ? this.caData.caTypes : this.domain.getCaType();
	}

	ngOnInit(): void {
		super.onInit();
		this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
		this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
		this.stateParams = this.tipSharedService.uiRouter.globals.params;
		this.isFromCaUIConfig = false;
		this.domain.sName = this.tipSharedService.stateInfoService.getCurrentState();
		this.recordIsViewOnly = this.stateParams.screenReadOnly != null ? this.stateParams.screenReadOnly : true;//fromState Params
		this.gridCanEdit = !this.recordIsViewOnly;
		this.currentLetter = this.stateParams.currentLetter;
		this.domain.setProcessEnabled(false);
		this.screenReadOnly = this.stateParams.screenReadOnly;
		this.canEditTextBox = true;

		this.taskElement = {
			"id": "taTask",
			"isReadOnly": this.caRecord.caStatus !== 'WCA' || this.screenReadOnly || !this.canEditTextBox,
			"dataSource": this,
			"bindValue": "taskPlanText",
			"ngChangeEvent": this.updateTaskPlanText.bind(this)
		};

		this.followElement = {
			"id": "taFollow",
			"isReadOnly": this.caRecord.caStatus !== 'WFL' || !this.canAddFollowupComments || this.screenReadOnly || !this.canEditTextBox,
			"dataSource": this,
			"bindValue": "followupText",
			"ngChangeEvent": this.updateFollowupText.bind(this)
		};
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {
		this.caTaskPlanGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.caCodesGridContainer, this.caTaskPlanGridGenericName, this.caTaskPlanGrid.getGridInstance());	
		if (this.vari) {
            this.activate();
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.angularDataService.returnLanguage();
                this.activate();
            });
        }

		if (this.recordIsViewOnly == false &&
			((this.caRecord.caStatus == 'CLS' || this.caRecord.caStatus == 'VD' || this.caRecord.caStatus == 'WA')
				|| (this.caPwadmin.alwEditTaskPlanFlw === "F" && this.caRecord.caStatus === "WFL")
				|| (this.caPwadmin.allowTaskPlanWca === "F" && this.caRecord.caStatus === "WCA")
			)) {
			this.recordIsViewOnly = true;
			this.canCompleteReopen = false;
			this.canAddFollowupComments = false;
			this.followUpAttachSettings.isViewOnly = true;
		}

        this.setEditorConfigForTaskPlan();
		this.setEditorConfigForFollowUpText();
	}

	activate() {
		super.activate();
		this.caData = this.domain.getCaData();
		this.caPwadmin = this.domain.getCaPwadmin();
		this.caRecord = this.caData.caResults;
		this.letterList = [];
		if (this.caType.consolidateTaskPlan === 'T' && this.caRecord.caStatus === 'WCA') {
			for (var i = 0; i < this.caData?.calineD?.length; i++) {
				this.letterList.push({
					"letter": this.caData?.calineD[i]?.caLetter
				});
			}
		}
		this.caTaskPlanGridConfig = this.getTaskPlanGridConfig();
		this.initAttachmentBars();
		this.loadTaskPlanGrid();
		if (!this.screenReadOnly) {
			this.applyEditCapabilities();
		}

		if (this.caRecord && this.caRecord.casn > 0) {
			//Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
			this.checkRecordLockStatus(this.caRecord.casn).then(data => {
				if (!objectIsEmpty(data)) {
					if (data.message) {
						this.warningMessage = this.getVariMessage(data.message);
						this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
					} else if (data.isLocked && this.domain.lockedByOther) {
						if (data.lockedBy != this.userData.loginId) {
							this.warningMessage = this.generateRecordLockInfoMessage(data);
							this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
						}
					} else {
						if (this.notificationService) {
							this.notificationService.subscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
						}
					}
				}
			});
		}
	}

	initAttachmentBars() {
		this.capaAttachSettings = {
			"isViewOnly": (this.screenReadOnly || this.caRecord.caStatus !== 'WCA') ? true : false,
			"moduleType": "CA",
			"canInsertAttachment": true,
			"maxAttachmentSize": 0,
			"allowProprietary": false,
			"canShowProprietary": false,
			"businessUnit": "",
			"attachmentGrp": 0,
			"viewingDoc": false
		};
		this.followUpAttachSettings = {
			"isViewOnly": (this.screenReadOnly || this.caRecord.caStatus !== 'WFL') ? true : false,
			"moduleType": "CA",
			"canInsertAttachment": true,
			"maxAttachmentSize": 0,
			"allowProprietary": false,
			"canShowProprietary": false,
			"businessUnit": "",
			"attachmentGrp": 0,
			"viewingDoc": false
		};
		this.setupAttachBars(this.capaAttachSettings);
		this.setupAttachBars(this.followUpAttachSettings);
		this.taskPlanAttachmentBarComponents = [this.taskInsAttachment, this.followUpAttachment];
	}

	getTaskPlanGridConfig(): TipGridConfig<CaTaskPlanDTO> {
		let gridConfig = GridComponent.getGridDefaultConfig(this.caTaskPlanGridContainer);
		gridConfig.columns = this.caTaskPlanService.getTaskPlanGridColumns(this.vari[0], this.caData, this.caPwadmin, this.caRecord);
		gridConfig.editing = {
			"mode": 'cell',
			"allowUpdating": this.gridCanEdit
		};
		// if(this.caPwadmin.allowTaskPlanSequence === "T"){
		//     gridConfig.bindingOptions['editing.allowDeleting'] = 'vm.gridcanedit';
		// }
		gridConfig.selection = {
			"mode": "multiple"
		};
		gridConfig.scrolling = {
			"mode": 'virtual'
		};
		gridConfig.height = 400;
		let superCustomizeColumns = gridConfig.customizeColumns;
		gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
			superCustomizeColumns(columns);
			if (refreshColumnOnly) {
				return;
			}
            $.each(columns,  (index, col) => {
				if (this.caType.consolidateTaskPlan === 'T' && this.caRecord.caStatus === 'WCA') {
					if (col.dataField === 'caLetter') {
						col.lookup = {
							"dataSource": (options) => {
								var dataSourceConfiguration = {
									"store": this.letterList
								};
								return dataSourceConfiguration;
							},
							"valueExpr": 'letter',
							"displayExpr": 'letter'
						};
					}
				}
				if (col.dataField === 'correctOrPrevent') {
					col.lookup = {
						"dataSource": [
							{ "key": 'C', "value": 'C' },
							{ "key": 'P', "value": 'P' },
							{ "key": '', "value": '' }],
						"valueExpr": 'key',
						"displayExpr": 'value'
					};
				}
			});
		};
		let superOnContentReady = gridConfig.onContentReady;
		gridConfig.onContentReady = (e) => {
			$log.info('onContentReady');
			superOnContentReady(e);
			var keys = e.component.getSelectedRowKeys();
			if (keys.length == 0) {
				e.component.selectRowsByIndexes([0]);
				this.caRowData = e.component.getSelectedRowsData()[0];
			} else {
                let row: CaTaskPlanDTO = this.caTaskPlanGridData.find(x => x.tpsn == keys[0].tpsn);
                if (row != keys[0] || this.taskPlanTextChanged || this.followUpTextChanged) {
                    e.component.selectRows([row], false);
                    this.taskPlanTextChanged = false;
                    this.followUpTextChanged = false;
                }
            }
			// if (this.caPwadmin.allowTaskPlanSequence === "T") {
			// 	this.initDragging(e.element);
			// }
		};
		gridConfig.onEditorPreparing = (e) => {
			$log.info('onEditorPreparing', e);
			if (e.parentType == 'dataRow' && e.dataField == 'assignTo') {
				e.editorOptions.maxLength = 8;
			}
		};
		gridConfig.onCellClick = (e) => {
			$log.info('onCellClick ', e);
			if (e.columnIndex != 0 && e.column) { //Exclude multi select checkbox
				e.component.selectRows(e.key, false);
			}
		};
		gridConfig.onEditingStart = (e) => {
			$log.info('onEditingStart', e);
			let currentRow = e.component.getRowIndexByKey(e.key);
			if (this.selectedRowIndex !== currentRow) {
				e.component.selectRows(e.key, false);
			}

			if (e.data) {
				if (e.data.daysRequired && (e.data.daysRequired > 0) && (e.column?.dataField == 'dateActionDue')) {
					e.cancel = true;
				}
			}
			// if(this.caPwadmin.allowTaskPlanSequence === "F"){
			//     e.component.columnOption("taskSequence", "allowEditing", false);
			// }
		};
		gridConfig.onSelectionChanged = (e) => {
			$log.info('onSelectionChanged', e);
			//On grid data update this event is getting fired with null selected data
			if (e.selectedRowsData.length > 0) {
				this.capaAttachSettings.isViewOnly = (this.screenReadOnly || this.caRecord.caStatus !== 'WCA') ? true : false;
				this.followUpAttachSettings.isViewOnly = (this.screenReadOnly || this.caRecord.caStatus !== 'WFL') ? true : false;
				this.canEditTextBox = true;
				let currentRow = e.component.getRowIndexByKey(e.selectedRowsData[0]);
				if ((this.selectedRowIndex !== currentRow) && (currentRow != -1)) {
					e.component.saveEditData().then(() => {
						let promise: Promise<void>;
						// if (e.currentDeselectedRowKeys[0]) {
						//     this.targetRow = e.currentDeselectedRowKeys[0];
						//     if (this.targetRow) {
						//         promise = saveAttachmentBars(this.taskPlanAttachmentBarSettings).then(() => {
						//             this.targetRow = null;
						//         });
						//     }
						// }
						// promise.then(() => {
						//     if ( this.isModified ) {
						//         this.saveTaskPlans(false, false, true).then( () => {
						//             this.updateViews();
						//         } );
						//     } else {
						//         this.updateViews();
						//     }
						// });
						if (this.isModified) {
							this.saveTaskPlans(false, false).then(() => {
								e.component.selectRowsByIndexes([currentRow]);
								this.updateViews();
							});
						} else {
							this.updateViews();
						}
					});
				}
			} else {
				this.canEditTextBox = false;
				this.capaAttachSettings.isViewOnly = true;
				this.followUpAttachSettings.isViewOnly = true;
				this.taskPlanText = "";
				this.followupText = "";
				this.selectedRowIndex = -1;
			}
		};
		gridConfig.onRowRemoved = (e) => {
			$log.info('onRowRemoved', e);
			e.component.saveEditData();
			this.isModified = true;
			this.saveTaskPlans(true);
		};
		gridConfig.onRowPrepared = (e) => {
			$log.info('rowPrepared', e);
			if (e.rowType != 'data') {
				return;
			}
			$(e.rowElement).addClass('myRow').data('keyValue', e.key);
		};
		gridConfig.onRowUpdated = (e) => {
			$log.info('onRowUpdated', e);
			if (this.domain.lockedSn != this.caRecord.casn) {
				super.lockCa(this.caRecord.casn);
			}
		};
		gridConfig.onRowUpdating = (e) => {
			$log.info('onRowUpdating', e);
			this.isModified = true;
			if ((e.oldData.assignTo != e.newData.assignTo) && e.newData.assignTo) {
				let params = {
					"loginId": e.newData.assignTo,
					"businessUnit": this.userData.businessUnit
				};
				e.cancel = firstValueFrom(this.caTaskPlanService.validateAssignToData(params)).then(data => {
					if (data.message) {
						if (data.message.includes("INVALID")) {
							e.component.cancelEditData();
							this.warningMessage = this.vari[0][data.message] || this.vari[0].ENTER_VALID_LOGINID;
							this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
							return Promise.reject();
						}
					} else {
						e.key.assignTo = e.newData.assignTo;
						this.isModified = true;
						return Promise.resolve();
					}
				});
			} else {
				e.cancel = Promise.resolve();
			}
		};
		gridConfig.stateStoring = this.caTaskPlanGridHelper.initGridStateStoring()
		gridConfig.toolbar = this.caTaskPlanGridHelper.getToolBarConfig(gridConfig.columns);
		gridConfig.hoverStateEnabled = true;
		return gridConfig;
	}

	loadTaskPlanGrid() {
		let params = {
			"businessUnit": this.userData.businessUnit,
			"casn": this.caRecord.casn,
			"letter": this.caData?.caTypes?.consolidateTaskPlan === 'T' ? null : (this.currentLetter ? [this.currentLetter] : null) //Don't send anything if tasks are consolidated into one letter
		};
		this.caTaskPlanService.caTaskPlanGridData(params)
			.subscribe(data => {
				$log.info('Received: ', data);
				let message = data?.message;
				if (message && data?.messageType === 'ERROR') {
					if (message.indexOf("exception") >= 0) {
						this.warningMessage = message;
					} else {
						this.warningMessage = this.vari[0][message];
					}
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					this.caTaskPlanGridData = data?.caTaskPlans;
					this.sortTaskPlansBySequence(this.caTaskPlanGridData);
					this.resetRevisionFlag();
					this.taskPlanGridDataCopy = lodash.cloneDeep(this.caTaskPlanGridData);
					if (message && data?.messageType === 'INFO') {
						this.warningMessage = this.vari[0][message];
						this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
					}
				}
			});
	}

	updateViews() {
		$log.info("updateViews");
		let row = this.getSelectedRow();
		if (row) {
			this.updateMemoText(row);
			this.capaAttachSettings.attachmentGrp = row.attachGrpTaskPlan;
			this.followUpAttachSettings.attachmentGrp = row.attachGrpFollowup;
			this.selectedRowIndex = this.caTaskPlanGrid.getGridInstance().getRowIndexByKey(row);
		}
	}

	updateMemoText(rowData) {
		$log.info("updateMemoText");
		if (rowData) {
			let taskPlanTextReqDto = {
				"moduleType": "CA",
				"rStatus": "A",
				"mtsn": rowData.taskPlanMtsn,
				"businessUnit": this.userData.businessUnit
			};
			if (taskPlanTextReqDto.mtsn != null && taskPlanTextReqDto.mtsn != 0) {
				this.caTaskPlanService.getMemoText(taskPlanTextReqDto)
					.then(data => {
						this.taskPlanText = data?.text;
					});
			} else {
				this.taskPlanText = '';
			}

			let followupTextReqDto = {
				"moduleType": "CA",
				"rStatus": "A",
				"mtsn": rowData.followupMtsn,
				"businessUnit": this.userData.businessUnit
			};
			if (followupTextReqDto.mtsn != null && followupTextReqDto.mtsn != 0) {
				this.caTaskPlanService.getMemoText(followupTextReqDto)
					.then(data => {
						this.followupText = data?.text;
					});
			} else {
				this.followupText = '';
			}

			let row = this.getSelectedRow();
			if (row != null) {
				row.isTaskPlanTextRevised = 'F';
				row.isTaskPlanTextRevised = 'F';
				// this.caTaskPlanGridData[this.selectedRowIndex].isTaskPlanTextRevised = 'F';
				// this.caTaskPlanGridData[this.selectedRowIndex].isTaskPlanTextRevised = 'F';
			}
		}
	}

	saveTaskPlans(hideLoadPanel: boolean = false, cleanup: boolean = false, fromInsertTask: boolean = false): Promise<void> {
		// let deferred = this.$q.defer();
		// deferred.resolve([]);
		this.validFail = false;
		$log.info('saveTaskPlans');
		if (this.isModified) {
			for (let i = 0; i < this.caTaskPlanGridData.length; i++) {
				if(!fromInsertTask)
				{
					if(((this.caRecord.caStatus == 'WCA' && this.caType.validateAssignedToDueDateWca == 'T') || (this.caRecord.caStatus == 'WFL' && this.caType.validateAssignedToDueDateWfl == 'T')) && (isNullOrEmpty(this.caTaskPlanGridData[i].assignTo) || isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue))){
						if(isNullOrEmpty(this.caTaskPlanGridData[i].assignTo) && isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue))
						{
							this.tipSharedService.messageDialogBoxService.show(this.vari[0].DUE_DATE_AND_ASSIGNED_TO_REQUIRED_FOR_TASK_CODE+","+this.caTaskPlanGridData[i].correctCode, this.enums.MESSAGE_DIALOG_BOX.OK);
							this.validFail = true;
							return Promise.resolve();
						}else if(isNullOrEmpty(this.caTaskPlanGridData[i].assignTo) && !isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue)){

							this.tipSharedService.messageDialogBoxService.show(this.vari[0].ASSIGNED_TO_REQUIRED_FOR_TASK_CODE+","+this.caTaskPlanGridData[i].correctCode, this.enums.MESSAGE_DIALOG_BOX.OK);
							this.validFail = true;
							return Promise.resolve();
						}else if(isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue) && !isNullOrEmpty(this.caTaskPlanGridData[i].assignTo)){

							this.tipSharedService.messageDialogBoxService.show(this.vari[0].DUE_DATE_REQUIRED_FOR_TASK_CODE+","+this.caTaskPlanGridData[i].correctCode, this.enums.MESSAGE_DIALOG_BOX.OK);
							this.validFail = true;
							return Promise.resolve();
						}
						
					}
				}

				if (!isNullOrEmpty(this.caTaskPlanGridData[i].assignTo) && this.caData?.caTypes?.caTypeExt?.reqTaskActionDueDate == "T"
					&& isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue)) {
					let message = this.getVariMessage("AN_ACTION_DUE_DATE_IS_REQUIRED_FOR_TASK_CODE");
					message = message.replace("%1%", this.caTaskPlanGridData[i].correctCode);
					this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
					this.validFail = true;
					return Promise.resolve();
				}
			}
			// if (!doNotSaveAttachmentBars) {
			//     promise = saveAttachmentBars(this.taskPlanAttachmentBarSettings);
			// }
			return TipAttachmentBarComponent.saveAttachmentBars(this.taskPlanAttachmentBarComponents).then(() => {
				this.dateToString();
				this.fillMemoText();
				let request = {
					"businessUnit": this.userData.businessUnit,
					"casn": this.caRecord.casn,
					"loginId": this.userData.loginId,
					"escNotifyWfl": this.caData?.caTypes?.escNotifyWfl,
					"caTaskPlans": this.caTaskPlanGridData,
					"letters": this.caData?.caTypes?.consolidateTaskPlan === 'T' ? null : (this.currentLetter ? [this.currentLetter] : null)
				};
				if (cleanup) {
					super.saveAndCleanup(request, cleanup);
				} else {
					return firstValueFrom(this.caTaskPlanService.saveTaskPlans(request, hideLoadPanel))
						.then(data => {
							$log.info('Received: ', data);
							let message = data?.message;
							if (message) {
								/*if ( message.indexOf( "exception" ) >= 0 ) {
									this.warningMessage = message;
								} else {
									this.warningMessage = this.vari[0][message];
								}*/
								this.warningMessage = this.vari[0][message];
								if (!this.warningMessage) {
									this.warningMessage = message;
								}
								this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
							} else {
								if (data?.caTaskPlans) {
									this.caTaskPlanGridData = data.caTaskPlans;
								} else {
									this.caTaskPlanGridData = [];
								}

								this.resetRevisionFlag();
								this.updateDmWhereUsedList();
								this.taskPlanGridDataCopy = lodash.cloneDeep(this.caTaskPlanGridData);
								let self = this;
								setTimeout(() => {
									self.updateViews();
									self.fillMemoText();
								}, 400);
								this.isModified = false;

								this.caTaskPlanSaved = true;
							}
						});
				}
			});
		} else {
			return Promise.resolve();
		}
	}

	fillMemoText() {
		let row = this.getSelectedRow();
		if (row != null) {
			row.taskPlanText = this.taskPlanText;
			row.followupText = this.followupText;
		}
	}

	/**Set screen in view only mode */
	setScreenViewOnly() {
		setTimeout(() => {
			this.screenReadOnly = true;
			this.gridCanEdit = false;
			this.capaAttachSettings.isViewOnly = true;
			this.followUpAttachSettings.isViewOnly = true;
		});
	}

	dateToString() {
		/**Convert date object to string before saving */
		for (var i = 0; i < this.caTaskPlanGridData.length; i++) {
			/**Check if object is date type
				 * If we modify date in grid, it change string into yyyy/mm/dd format instead of mm/dd/yyyy
				 * So we need to convert date yyyy/mm/dd strig into date object then convert that date object into mm/dd/yyyy string.
			 */
			this.caTaskPlanGridData[i].dateExtended = this.caTaskPlanGridData[i].dateExtended ? dateToFrmtDate(this.caTaskPlanGridData[i].dateExtended) : this.caTaskPlanGridData[i].dateExtended ? dateToFrmtDate(new Date(this.caTaskPlanGridData[i].dateExtended)) : null;
			this.caTaskPlanGridData[i].dateActionDue = this.caTaskPlanGridData[i].dateActionDue ? dateToFrmtDate(this.caTaskPlanGridData[i].dateActionDue) : this.caTaskPlanGridData[i].dateActionDue ? dateToFrmtDate(new Date(this.caTaskPlanGridData[i].dateActionDue)) : null;
			this.caTaskPlanGridData[i].dateVerified = this.caTaskPlanGridData[i].dateVerified ? dateToFrmtDate(this.caTaskPlanGridData[i].dateVerified) : this.caTaskPlanGridData[i].dateVerified ? dateToFrmtDate(new Date(this.caTaskPlanGridData[i].dateVerified)) : null;
		}
	}

	applyEditCapabilities() {
		if (this.caPwadmin.allowTaskPlanWca === 'F' && this.caRecord.caStatus === 'WCA') {
			this.canCompleteReopen = false;
			this.canAddFollowupComments = false;
			this.followUpAttachSettings.isViewOnly = true;
		}
		if (this.caPwadmin.alwEditTaskPlanFlw === "F" && this.caRecord.caStatus === "WFL") {
			this.gridCanEdit = false;
		}
		if (this.caRecord.caStatus !== "WFL" && this.caRecord.caStatus !== "WCA") { // Badri sent email to fix in NC and CA on WA status
			this.canCompleteReopen = false;
			this.canAddFollowupComments = false;
			this.followUpAttachSettings.isViewOnly = true;
			this.gridCanEdit = false;
		}

		// if (this.gridCanEdit) {
		//     //Lock the record
		//     if (this.domain.lockedSn != this.caRecord.casn) {
		//         super.lockCa(this.caRecord.casn);
		//     }
		// }
	}

	saveButtonClick() {
		if (this.validateRequiredFields()) {
			let dataGrid = this.caTaskPlanGrid.getGridInstance();
			dataGrid.saveEditData().then(() => {
				this.saveTaskPlans();
			});
		}
	}

	closeAndNavBack() {
		let validationMsg = "";
		if (this.isModified) {
			this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
		} else {
			validationMsg = this.validateDueDateAssignToForTaskCode();
			if(isNullOrEmpty(validationMsg)){
				this.changeStateOnCloseOrCancel();
			}
		}
	}

	cancelAndNavBack() {
		let validationMsg = "";
		TipAttachmentBarComponent.cancelAttachmentBars(this.taskPlanAttachmentBarComponents).then(() => {
			this.isModified = false;
			validationMsg = this.validateDueDateAssignToForTaskCode();
			if(isNullOrEmpty(validationMsg)){
				this.changeStateOnCloseOrCancel();
			}	
		});
	}

	changeStateOnCloseOrCancel() {
		if (this.fromState == "app.correctiveaction.cacausecorrectiveaction") {
			this.tipSharedService.uiRouter.stateService.go('app.correctiveaction.cacausecorrectiveaction', { "caTaskPlanSaved": this.caTaskPlanSaved });
		} else if (this.fromState == "app.correctiveaction.cafollowup") {
			this.tipSharedService.uiRouter.stateService.go('app.correctiveaction.cafollowup', {});
		}
	}

	validateRequiredFields() {
		$log.info("validateRequiredFields");
		if (!this.isDataValid) {
			if (!this.followElement.isReadOnly && this.caRecord.caStatus === 'WFL' && this.isNullOrEmpty(this.followupText) && this.caData.caTypes.reqFollowupCommentTask != 'N') {
				if (this.caData?.caTypes?.reqFollowupCommentTask === 'M') {
					this.warningMessage = this.vari[0].YES_NO_VARIABLE;
					this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].FOLLOW_UP_COMMENTS);
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
						.then(response => {
							if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
								this.isDataValid = true;
							}
						});
				}
				if (this.caData?.caTypes?.reqFollowupCommentTask === 'P') {
					this.warningMessage = this.vari[0].FOLLOW_UP_COMMENTS_REQUIRED;
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				}
			} else {
				this.isDataValid = true;
			}
		}

		return (this.isDataValid);
	}

	clickComplete() {
		let row = this.getSelectedRow();
		if (this.caData?.caTypes?.restrictTaskCompletion == 'T' && row && !row.dateVerified && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, row.assignTo, this.enums.MODULE_NAME.CA)) {
			this.warningMessage = this.vari[0].RESTRICT_TASK_PLAN_TO_ASSIGN_TO_LOGIN_ID;
			this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
		} else if (row) {
			row.isTaskCompleting = !row.dateVerified ? true : false;
			row.isTaskReopening = row.dateVerified ? true : false;
			this.isModified = true;
			this.saveTaskPlans();
		}
	}

    deleteTasks(): void {
        let dataGrid = this.caTaskPlanGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        for ( var dataIndex = 0; dataIndex < selectedRows.length; dataIndex++ ) {
            let selectedRowIndex = this.caTaskPlanGridData.indexOf( selectedRows[dataIndex] );
            this.caTaskPlanGridData.splice( selectedRowIndex, 1 );
        }
        this.isModified = true;
        this.saveTaskPlans();
    }

	insertTaskByCaCodes () {
        $log.info( 'insertTask' );
        if (this.domain.lockedSn != this.caRecord.casn) {
            super.lockCa(this.caRecord.casn);
        }
		let dataGrid = this.caCodesGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
		hideModal('#CategoryCodeSelect');
        let lastSequence = this.findLastSequenceNumber();
        let row = this.getSelectedRow();
        if ( row ) {
            lastSequence = row.taskSequence;
            let offset = selectedRows.length;
            for ( var dataIndex = 0; dataIndex < this.caTaskPlanGridData.length; dataIndex++ ) {
                if ( ( this.caTaskPlanGridData[dataIndex].taskSequence > lastSequence ) ) {
                    this.caTaskPlanGridData[dataIndex].taskSequence += offset;
                }
            }
        }
        this.insertTask( selectedRows, lastSequence );
    }

	insertTask ( selectedRows: CaTaskPlanTemplateLower[], lastSequence: number): void {
        if ( !selectedRows ) {
            return;
        }

        for ( var i = 0; i < selectedRows.length; i++ ) {
            let taskObject = {
                "index":                 0,
                "tpsn":                  0,
                "parentTpsn":            0,
                "casn":                  this.caRecord.casn,
                "caLetter":              this.currentLetter ? this.currentLetter : 'A',
                "businessUnit":          this.userData.businessUnit,
                "correctCode":           selectedRows[i].correctCode,
                "correctLongDesc":       selectedRows[i].correctLongDesc,
                "taskPlanMtsn":          0,
                "attachGrpTaskPlan":     selectedRows[i].attachGrpTaskPlan,
                "isTaskPlanTextRevised": selectedRows[i]?.caTaskCodeText ? "T" : "F",
                "correctOrPrevent":      "C",
                "assignTo":              null,
                "daysRequired":          0,
                "dateActionDue":         null,
                "dateExtended":          null,
                "extendedBy":            null,
                "dateVerified":          null,
                "verifiedBy":            null,
                "nextEscDate":           null,
                "lastEscLoginid":        null,
                "revision":              1,
                "whoModified":           this.userData.loginId,
                "dateModified":          null,
                "taskId":                1,
                "predecessorId":         0,
                "caLetterOrd":           null,
                "followupMtsn":          0,
                "attachGrpFollowup":     0,
                "isFollowupTextRevised": "F",
                "escsn":                 1,
                "taskSequence":          ++lastSequence,
                "followupText":          null,
                "taskPlanText":          selectedRows[i].caTaskCodeText
            };
			this.caTaskPlanGridData.splice(lastSequence-1, 0, taskObject);
        }
        this.isModified = true;
        this.saveTaskPlans( true, false, true);
        this.isModified = false;
    }

    insertTasksUsingTemplate(): void {
        $log.info( 'insertTask' );
        if (this.domain.lockedSn != this.caRecord.casn) {
            super.lockCa(this.caRecord.casn);
        }
		hideModal('#TaskPlanTemplateSelect');
        let lastSequence = this.findLastSequenceNumber();
        let selectedRowsCopy = lodash.cloneDeep(this.taskPlanTemplateLower);
        this.updateAttachmentAndMemoText(selectedRowsCopy, lastSequence);
    }

    findLastSequenceNumber(): number {
        let sequences = [];
        for ( var i = 0; i < this.caTaskPlanGridData.length; i++ ) {
            sequences.push( this.caTaskPlanGridData[i].taskSequence );
        }
        if ( sequences.length > 0 ) {
            return Math.max.apply( null, sequences );
        } else {
            return 0;
        }
    }

	updateAttachmentAndMemoText( selectedRows: CaTaskPlanTemplateLower[], lastSequence: number): void {
        let promiseList = [];
        let self = this;
        selectedRows.forEach( function ( rowData ) {
            if (rowData.attachGrpTaskPlan) {
                let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                    "copyFromAttachmentDTO": {},
                    "copyToAttachmentDTO":   {}
                };
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'CA';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = rowData.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = rowData.attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'CA';
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = self.userData.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;
                let promise = self.angularDataService.copyAttachments( copyAttachmentsDTO )
                    .subscribe( result => {
                        rowData.attachGrpTaskPlan = result;
                    } );
                promiseList.push(promise);
            }
        } );
        selectedRows.forEach( function ( rowData ) {
            if (rowData.taskPlanMtsn) {
                let caTaskCodeTextReqDto: MemoRequestDTO = {
                    "moduleType":   "CA",
                    "rStatus":      "A",
                    "mtsn":         rowData.taskPlanMtsn,
                    "businessUnit": rowData.businessUnit
                };
                if ( caTaskCodeTextReqDto.mtsn != null && caTaskCodeTextReqDto.mtsn != 0 ) {
                    let promise = self.caTaskPlanService.getMemoText( caTaskCodeTextReqDto )
                        .then( data => {
                            rowData.caTaskCodeText = data.text;
                        } );
                    promiseList.push(promise);
                } else {
                    rowData.caTaskCodeText = '';
                }
            }
        } );
        Promise.all( promiseList ).then( function () {
            self.insertTask( selectedRows, lastSequence );
        } );
    }

	openCorrectiveActionCodeGrid () {
        this.caCodesGridConfig = this.getCaCodesGridConfig();
        this.caCodesGridData = lodash.cloneDeep(this.caData.caCode);
        this.caCodesGridData = this.caCodesGridData.filter(e => e.correctCode != "");
		showModal('#CategoryCodeSelect');
    }

	getCaCodesGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.caCodesGridContainer);
		gridConfig.columns = this.caTaskPlanService.getCaCodesGridColumns( this.vari[0]);
        gridConfig.selection = {
            "mode": "multiple"
        };
        return gridConfig;
    }

	sortTaskPlansBySequence(caTaskPlans: CaTaskPlanDTO[]): void {
        caTaskPlans.sort((a, b) => {
            if (a.taskSequence < b.taskSequence) {
                return -1;
            }
            if (a.taskSequence > b.taskSequence) {
                return 1;
            }
            return 0;
        });
    }

	resequence () {
        let sortedList = lodash.cloneDeep( this.caTaskPlanGridData );
		this.sortTaskPlansBySequence(sortedList);
        for ( var i = 0; i < sortedList.length; i++ ) {
            sortedList[i].taskSequence = i + 1;
        }
        this.caTaskPlanGridData = lodash.cloneDeep( sortedList );
        this.isModified = true;
        this.saveTaskPlans();
    }

    openTaskPlanTemplatesGrid(): void {
		this.taskPlanTemplates = [];
        this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
        this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
        let request = {
            "caType":       this.caRecord.caType,
            "businessUnit": this.userData.businessUnit
        };
        this.caTaskPlanService.getTaskPlanTemplate( request )
            .subscribe( data => {
                $log.info( 'Received: ', data );
                if ( data?.message ) {
					this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.taskPlanTemplates = data.taskPlanTemplates;
                }
            } );
		showModal('#TaskPlanTemplateSelect');
    }

	getTaskPlanTemplateUpperGridConfig () {
		let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateUpperGridContainer);
        gridConfig.columns = this.caTaskPlanService.getTaskPlanGridTemplateUpperColumns( this.vari[0]);
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let rows = this.taskPlanTemplateUpperGrid.getGridInstance().getSelectedRowsData();
                this.taskPlanTemplateLower = rows[0].taskPlanTemplateLower;
            }
        };
        gridConfig.paging = {
            "pageSize": 5
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateLowerGridContainer);
        gridConfig.columns = this.caTaskPlanService.getTaskPlanGridTemplateLowerColumns( this.vari[0]);
        gridConfig.paging = {
            "pageSize": 5
        };
        return gridConfig;
    }

	updateTaskPlanText(): void {
		if (this.domain.lockedSn != this.caRecord.casn) {
			this.lockCa(this.caRecord.casn);
		}
		$log.info('updateTaskPlanText ');
		let row = this.getSelectedRow();
		if (row != null) {
			this.taskPlanTextChanged = true;
			this.isModified = true;
			row.isTaskPlanTextRevised = 'T';
			row.taskPlanText = this.taskPlanText;
		}
	}

	updateFollowupText(): void {
		if (this.domain.lockedSn != this.caRecord.casn) {
			this.lockCa(this.caRecord.casn);
		}
		$log.info('updateFollowupText ');
		let row = this.getSelectedRow();
		if (row != null) {
			this.followUpTextChanged = true;
			this.isModified = true;
			row.isFollowupTextRevised = 'T';
			row.followupText = this.followupText;
		}
	}

	getSelectedRow() {
		if (this.caTaskPlanGrid.getGridInstance()) {
			let rows: any = this.caTaskPlanGrid.getGridInstance().getSelectedRowsData();
			return rows[0];
		} else {
			return null;
		}
	}

	resetRevisionFlag() {
		for (var i = 0; this.caTaskPlanGridData && i < this.caTaskPlanGridData.length; i++) {
			this.caTaskPlanGridData[i].isTaskPlanTextRevised = 'F';
			this.caTaskPlanGridData[i].isFollowupTextRevised = 'F';
		}
	}

	
    saveCapaAttachments (attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        let row = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if ( row != null ) {
            this.isModified = true;
            row.attachGrpTaskPlan = attachmentGrp;
        }
    }

    saveFollowUpAttachments (attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        let row = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if ( row != null ) {
            this.isModified = true;
            row.attachGrpFollowup = attachmentGrp;
        }
    }

	openZoomMemoFormTaskPlan: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.zoomMemoForm.openZoomMemoForm(element);
    }

	openPersonApprovalGroupModal(rowIndex: number) {
		this.loginIdFindFormClickIndex = rowIndex;
        this.reassignFindForm.loadComponent()
            .then(element => {
                element.showPersonApprovalFindForm(false);
            })
    }

    approvalGroupFindFormGridClickOK(selectedRow: AssigneeRecordDataDTO[]): void {
		let index = this.loginIdFindFormClickIndex;
        this.isModified = true;
		let datagrid = this.caTaskPlanGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (selectedRow && selectedRow[0]) {
            datagrid.byKey(key).then(data => {
                if (selectedRow[0].apprGrp || selectedRow[0].description) {
                    data.assignTo = selectedRow[0].apprGrp;
                } else if (selectedRow[0].loginId) {
                    data.assignTo = selectedRow[0].loginId;
                }
                if (this.domain.lockedSn != this.caRecord.casn) {
                    super.lockCa(this.caRecord.casn);
                }
            });
        }
    
    }

	drilldownAssignedTo(index: number): void {
        let datagrid = this.caTaskPlanGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.infoDrillDown.loadComponent()
                    .then(element => {
                        element.showInfoDrilldown(this.vari[0].ASSIGNED_TO, {
							drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
							drilldownValue: data.assignTo,
							businessUnit: data.businessUnit
                        });
                    })
            });
		}
    }

	drilldownCompletedBy(index) {
        let datagrid = this.caTaskPlanGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
			datagrid.byKey(key).then(data => {
                this.infoDrillDown.loadComponent()
                    .then(element => {
                        element.showInfoDrilldown(this.vari[0].COMPLETED_BY, {
							drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
							drilldownValue: data.verifiedBy,
							businessUnit: data.businessUnit
                        });
                    })
            });
        }
    }

	openLoginIdFindFormModal(index) {
        this.loginIdFindFormClickIndex = index;
        this.loginIdFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    loginIdFindFormGridClickOK(selectedRow) {
		let datagrid = this.caTaskPlanGrid.getGridInstance();
		let key = datagrid.getKeyByRowIndex(this.loginIdFindFormClickIndex);
        if (selectedRow && selectedRow[0]) {
            this.isModified = true;
            datagrid.byKey(key).then(data => {
                data.verifiedBy = selectedRow[0].loginId;
                if (this.domain.lockedSn != this.caRecord.casn) {
                    super.lockCa(this.caRecord.casn);
                }
            });
        }
    }

    setEditorConfigForTaskPlan() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateTaskPlanText();
                }
            });
			removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.taskPlanComments, editorConfig);
    }

    setEditorConfigForFollowUpText() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateFollowupText();
                }
            });
			removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.followUpComments, editorConfig);
    }

	canEditCompleteBy(data) {
		return this.caPwadmin.alwEditTaskPlanFlw === 'T'
			&& this.caData?.caTypes?.editTaskPlanDateComplete === 'T'
			&& this.caRecord.caStatus === 'WFL' && !this.screenReadOnly
	}

	initDragging($gridElement) {
		$gridElement.find('.myRow').draggable({
			"cursor": "move",
			"helper": 'clone',
			"start":  ( event, ui ) => {
				var $originalRow = $(this),
					$clonedRow = ui.helper;
				var $originalRowCells = $originalRow.children(),
					$clonedRowCells = $clonedRow.children();
				for (var i = 0; i < $originalRowCells.length; i++) {
					$($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
				}
				$clonedRow
					.width($originalRow.width())
					.addClass('drag-helper');
			}
		});
		$gridElement.find('.myRow').droppable({
			"drop":  ( event, ui ) => {
				let draggingRowKey = ui.draggable.data("keyValue");
				let targetRowKey = $(event.target).data("keyValue");
				let draggingIndex = null;
				let targetIndex = null;
				draggingIndex = this.caTaskPlanGridData.indexOf(draggingRowKey);
				targetIndex = this.caTaskPlanGridData.indexOf(targetRowKey);
				let draggingSequence = null;
				let targetSequence = null;
				draggingSequence = draggingRowKey.taskSequence;
				targetSequence = targetRowKey.taskSequence;
				var draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
				var moveTo = lodash.clone(this.caTaskPlanGridData[targetIndex]);
				for (var dataIndex = 0; dataIndex < this.caTaskPlanGridData.length; dataIndex++) {
					if ((this.caTaskPlanGridData[dataIndex].taskSequence > Math.min(targetSequence, draggingSequence)) && (this.caTaskPlanGridData[dataIndex].taskSequence < Math.max(targetSequence, draggingSequence))) {
						this.caTaskPlanGridData[dataIndex].taskSequence += draggingDirection;
					}
				}
				this.caTaskPlanGridData[targetIndex].taskSequence += draggingDirection;
				this.caTaskPlanGridData[draggingIndex].taskSequence = moveTo.taskSequence;
				$gridElement.dxDataGrid("instance").refresh();
				$gridElement.dxDataGrid("instance").repaint();
			}
		});
	}

validateDueDateAssignToForTaskCode(){
	let validationMsg = "";
	for (let i = 0; i < this.caTaskPlanGridData.length; i++) {
		if(((this.caRecord.caStatus == 'WCA' && this.caType.validateAssignedToDueDateWca == 'T') || (this.caRecord.caStatus == 'WFL' && this.caType.validateAssignedToDueDateWfl == 'T')) && (isNullOrEmpty(this.caTaskPlanGridData[i].assignTo) || isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue))){
				if(isNullOrEmpty(this.caTaskPlanGridData[i].assignTo) && isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue))
				{
					validationMsg = this.vari[0].DUE_DATE_AND_ASSIGNED_TO_REQUIRED_FOR_TASK_CODE;
				}else if(isNullOrEmpty(this.caTaskPlanGridData[i].assignTo) && !isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue)){
					validationMsg = this.vari[0].ASSIGNED_TO_REQUIRED_FOR_TASK_CODE;	
				}else if(isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue) && !isNullOrEmpty(this.caTaskPlanGridData[i].assignTo)){
					validationMsg = this.vari[0].DUE_DATE_REQUIRED_FOR_TASK_CODE;
				}
				if(validationMsg.length > 0)
				{
					this.tipSharedService.messageDialogBoxService.show(validationMsg+","+this.caTaskPlanGridData[i].correctCode, this.enums.MESSAGE_DIALOG_BOX.OK);
				}	
			}
		}
	return validationMsg;
}	

	updateDmWhereUsedList(): void {
        this.taskInsAttachment.settings.dmWhereUsedDTOList = [];
        this.followUpAttachment.settings.dmWhereUsedDTOList = [];
        for (let savedRow of this.caTaskPlanGridData) {
            let prevRow = this.taskPlanGridDataCopy?.find(row => row.tpsn == savedRow.tpsn);
            if (!prevRow || savedRow.attachGrpTaskPlan != prevRow.attachGrpTaskPlan) {
                this.taskInsAttachment.settings.dmWhereUsedDTOList.push({
                prevAttachGrp: prevRow ? prevRow.attachGrpTaskPlan : 0,
                attachmentGrp: savedRow.attachGrpTaskPlan ?? 0,
                moduleType:    this.taskInsAttachment.settings.moduleType,
                businessUnit:  this.taskInsAttachment.settings.businessUnit,
                });
            }
            if (!prevRow || savedRow.attachGrpFollowup != prevRow.attachGrpFollowup) {
                this.followUpAttachment.settings.dmWhereUsedDTOList.push({
                prevAttachGrp: prevRow ? prevRow.attachGrpFollowup : 0,
                attachmentGrp: savedRow.attachGrpFollowup ?? 0,
                moduleType:    this.followUpAttachment.settings.moduleType,
                businessUnit:  this.followUpAttachment.settings.businessUnit,
                });
            }
        };
        TipAttachmentBarComponent.updateDmWhereUsedList([this.taskInsAttachment, this.followUpAttachment]);
	}

	cleanup ( eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange":
				if (this.isModified) {
					this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
					return false;
				}
				let validationMsg = this.validateDueDateAssignToForTaskCode();
				if(!isNullOrEmpty(validationMsg)){
					return false;
				}
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState );
                // this.saveData();
                if (this.caRecord && this.caRecord.casn > 0 ) {
                    super.unlockCa( this.caRecord.casn );
                }
                if (this.caRecord) {
                    this.notificationService.unsubscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
                }
                // this.domain.setCaReturnState(null);
                this.domain.clearPreviousStateData();
                break;
            case "tip:download":
                if ( this.capaAttachSettings.viewingDoc || this.followUpAttachSettings.viewingDoc ) {
                    this.capaAttachSettings.viewingDoc = false;
                    this.followUpAttachSettings.viewingDoc = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                if ( this.caRecord && this.caRecord.casn > 0 ) {
                    if ( this.isModified ) {
                        this.saveTaskPlans( true, true ).then( () => {
                            super.unlockCa( this.caRecord.casn );
                            if (this.caRecord) {
                                this.notificationService.unsubscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
                            }
                        } );
                    } else {
                        super.unlockCa( this.caRecord.casn );
                        if (this.caRecord) {
                            this.notificationService.unsubscribe("CA" + this.caRecord.casn + this.userData.businessUnit, this);
                        }
                    }
                }
                break;
        }
        return true;
    }

}