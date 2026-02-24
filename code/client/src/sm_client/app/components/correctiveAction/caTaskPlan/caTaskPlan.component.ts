import { AfterViewInit, ChangeDetectorRef, Component, OnDestroy, OnInit, effect, signal, viewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import * as lodash from 'lodash';
import { CaLineItem, CorrectiveActionCommonController } from "../correctiveActionCommon.controller";
import { CaData, CorrectiveActionDomain, ExtendedCaRecord } from "../correctiveAction.domain";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { CorrectiveActionService } from "../correctiveAction.service";
import { CaTypeDomain } from "../caAdministration/caModuleSetup/caType/caType.domain";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipQaUiElement, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { isNullOrEmpty, objectIsEmpty, isNullOrUndefined, isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { hideModal, showModal } from "../../../utils/htmlComponentUtils";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { CaTaskPlanTemplateResponseDTO } from "src/sm_client/app/common/dataservice/dto/caTaskPlanTemplateResponseDTO.model";
import { CaTaskPlanTemplateLower } from "src/sm_client/app/common/dataservice/domain/caTaskPlanTemplateLower.model";
import { GCaCode } from "src/sm_client/app/common/dataservice/domain/gCaCode.model";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { CaTaskPlanDTO } from "src/sm_client/app/common/dataservice/dto/caTaskPlanDTO.model";
import { CaTaskPlan } from "src/sm_client/app/common/dataservice/domain/caTaskPlan.model";
import { CaTaskPlanService } from "./caTaskPlan.service";
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from "../../../utils/dateUtils";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { AssigneeRecordDataDTO } from "src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "../../../utils/dxUtils/dxHtmlUtils";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { LazyLoadedChildHelper } from "../../../sharedTools/LazyLoadedChildHelper";
import { LoginIdFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { firstValueFrom } from "../../../utils/observableUtils";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";
import TaskPlanUtil from "src/sm_client/app/utils/taskPlan.util";
import { TaskPlanUtilParamsType } from "src/sm_client/app/utils/utilTypes";
import { ReasonDateExtendedModalClosedEvent, TipTaskPlanCommonComponent } from "../../tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.component";
import DataSource from "devextreme/data/data_source";
import { ValueChangedEvent } from "devextreme/ui/number_box";
import { ColumnEditCellTemplateData } from "devextreme/ui/data_grid";

@Component({
	selector: 'ca-task-plan',
	templateUrl: './caTaskPlan.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ReassigneeFindFormComponent,
        TipAttachmentBarComponent,
        TipZoomMemoFormComponent,
        DxHtmlEditorModule,
        GridComponent,
        LoginIdFindFormComponent,
        TipInfoDrilldownComponent,
        TipTaskPlanCommonComponent
    ]
})
export class CaTaskPlanComponent extends CorrectiveActionCommonController implements OnInit, OnDestroy, AfterViewInit {
	stateName: string;
	fromState: string;
	// MIGRATION: StateParams replaced with any type for Angular Router compatibility
	stateParams: any;
	//caRecord: ExtendedCaRecord;
	canEditWithoutReverse = signal<boolean>(false);
	canEditThisStatus = signal<boolean>(false);
	mapSource: DataSource;

	caTaskPlanGridContainer: string = 'caTaskPlanGridContainer';
	caCodesGridContainer: string = 'caCodesGridContainer';
	taskPlanTemplateUpperGridContainer: string = 'taskPlanTemplateUpperGridContainer';
	taskPlanTemplateLowerGridContainer: string = 'taskPlanTemplateLowerGridContainer';
	caTaskPlanGridGenericName: string = 'cataskplan';
	gridCanEdit = signal<boolean>(false);
	recordIsViewOnly = signal<boolean>(false);
	screenReadOnly = signal<boolean>(false);
	selectTask = signal<boolean>(false);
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
	currentGridResults: CaTaskPlanDTO[];
	validFail = signal<boolean>(false);

	canAddFollowupComments = signal<boolean>(true);
	canCompleteReopen = signal<boolean>(true);
	deleteTaskplanData = signal<boolean>(false);
	isDataValid = signal<boolean>(false);
	isModified = signal<boolean>(false);
	caTaskPlanSaved = signal<boolean>(false);
	savedDataWarningMsgs: any[];
	thisContext: any;
	lookUp: {};
	caRecordOrig: ExtendedCaRecord;
	standardTextModalValue: string;
	changeDetectorRef: ChangeDetectorRef;
	continueWithoutSaving = signal<boolean>(false);
	caLineItemOrig: CaLineItem;
	//: CaData;
	updateHeader = signal<boolean>(true);
	targetRow: null;
	caRowData: any;
	selectedRowIndex: number;
	taskPlanTextChanged = signal<boolean>(false);
	followUpTextChanged = signal<boolean>(false);
	canEditTextBox = signal<boolean>(false);
    taskPlanGridDataCopy: CaTaskPlanDTO[];
	reasonDateExtended: string;
	dateExtendedRecordIndex: number;
    hideLoadPanel = signal<boolean>(false);
    cleanUp = signal<boolean>(false);
    isSaveButtonClicked = signal<boolean>(false);
	isSelectionForceChanged = signal<boolean>(false);
	islastSelectedTypeOpen = signal<boolean>(false);
	editableColumns: string[] = [];
	assignToChangedTaskPlanList: any = {caTaskPlans: []};
	caTaskPlanListBeforeSendingEmail: CaTaskPlanDTO[] = [];

	caTaskPlanGrid = viewChild<GridComponent>('caTaskPlanGrid');
	caCodesGrid = viewChild<GridComponent>('caCodesGrid');
	taskPlanTemplateUpperGrid = viewChild<GridComponent>('taskPlanTemplateUpperGrid');
	taskPlanTemplateLowerGrid = viewChild<GridComponent>('taskPlanTemplateLowerGrid');

	taskInsAttachment = viewChild<TipAttachmentBarComponent>('taskInsAttachment');
	followUpAttachment = viewChild<TipAttachmentBarComponent>('followUpAttachment');

	taskPlanComments = viewChild<DxHtmlEditorComponent>('taskPlanComments');
	followUpComments = viewChild<DxHtmlEditorComponent>('followUpComments');

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
	firstLoad = signal<boolean>(false);
    loginIdFindFormSignal = viewChild<LoginIdFindFormComponent>(LoginIdFindFormComponent);

	private zoomMemoFormSignal = viewChild<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
	reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
	loginIdFindFormClickIndex: any;
	reassignFindFormSignal = viewChild<ReassigneeFindFormComponent>(ReassigneeFindFormComponent);

    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownSignal = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);

	taskPlanCommonComponent = new LazyLoadedChildHelper<TipTaskPlanCommonComponent>();
    taskPlanCommonComponentSignal = viewChild<TipTaskPlanCommonComponent>(TipTaskPlanCommonComponent);

	constructor(public domain: CorrectiveActionDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public caTypeDomain: CaTypeDomain, public correctiveActionService: CorrectiveActionService, private caTaskPlanService: CaTaskPlanService, router: Router) {
        super('caClosure', domain, tipSharedService, notificationService, correctiveActionService, router);

		this.caData.set(this.domain.getCaData());
		this.caPwadmin = this.domain.getCaPwadmin();
		this.caRecord.set(this.caData().caResults);
		this.caTypeDomain = caTypeDomain;
		this.angularDataService = tipSharedService.angularDataService;
		this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
		this.internalUser = (this.userData.restrictSupplier == null ? true : false);
		this.caLineItem.set({});
		this.thisContext = this;
		this.caType = this.caData().caTypes ? this.caData().caTypes : this.domain.getCaType();
		effect(() => {
			const element = this.zoomMemoFormSignal();
			if (element) {
				this.zoomMemoForm.set(element);
			}
		});

		effect(() => {
			const element = this.loginIdFindFormSignal();
			if (element) {
				this.loginIdFindForm.componentSetter(element);
			}
		});

		effect(() => {
			const element = this.reassignFindFormSignal();
			if (element) {
				this.reassignFindForm.componentSetter(element);
			}
		});

		effect(() => {
			const element = this.infoDrillDownSignal();
			if (element) {
				this.infoDrillDown.componentSetter(element);
			}
		});

		effect(() => {
			const element = this.taskPlanCommonComponentSignal();
			if (element) {
				this.taskPlanCommonComponent.componentSetter(element);
			}
		});
	}

	ngOnInit(): void {
		super.onInit();
		this.isSelectionForceChanged.set(false);
		this.stateName = this.tipSharedService.stateInfoService.getCurrentState();
		this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
		this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
		this.isFromCaUIConfig = false;
		this.domain.sName = this.tipSharedService.stateInfoService.getCurrentState();
		this.recordIsViewOnly.set(this.stateParams.screenReadOnly != null ? this.stateParams.screenReadOnly : true);//fromState Params
		this.gridCanEdit.set(!this.recordIsViewOnly());
		this.currentLetter = this.stateParams.currentLetter;
		this.domain.setProcessEnabled(false);
		this.screenReadOnly.set(this.stateParams.screenReadOnly);
		this.canEditTextBox.set(true);

		this.taskElement = {
			"id": "taTask",
			"isReadOnly": this.shouldTaskPlanCommentsBeViewOnly(),
			"dataSource": this,
			"bindValue": "taskPlanText",
			"ngChangeEvent": this.updateTaskPlanText.bind(this)
		};

		this.followElement = {
			"id": "taFollow",
			"isReadOnly": this.shouldFollowUpCommentsBeViewOnly(),
			"dataSource": this,
			"bindValue": "followupText",
			"ngChangeEvent": this.updateFollowupText.bind(this)
		};
		this.subscribeToEventQueueService( this.domain, "CA_RECORD_CHANGED", () => {
            if (this.isModified()) {
                this.saveTaskPlans().then( () => {
                    this.isModified.set(false);
					this.activate();
                });
            } else {
				this.activate();
            }
        } );
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

	ngAfterViewInit(): void {
		this.caTaskPlanGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.caCodesGridContainer, this.caTaskPlanGridGenericName, this.caTaskPlanGrid()?.getGridInstance());
		if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.activate();
            });
        } else {
            this.activate();
        }

	}

	activate() {
		super.activate();
		if (this.recordIsViewOnly() == false &&
			((this.caRecord().caStatus == 'CLS' || this.caRecord().caStatus == 'VD' || this.caRecord().caStatus == 'WA')
				|| (this.caPwadmin.alwEditTaskPlanFlw === "F" && this.caRecord().caStatus === "WFL")
				|| (this.caPwadmin.allowTaskPlanWca === "F" && this.caRecord().caStatus === "WCA")
			)) {
			this.recordIsViewOnly.set(true);
			if(this.caPwadmin.alwEditTaskPlanFlw === "F" && this.caRecord().caStatus === "WFL"){
				this.canCompleteReopen.set(true);
				this.gridCanEdit.set(false);
			}else{
				this.canCompleteReopen.set(false);
			}
		}

        this.setEditorConfigForTaskPlan();
		this.setEditorConfigForFollowUpText();

		this.caData.set(this.domain.getCaData());
		this.caPwadmin = this.domain.getCaPwadmin();
		this.letterList = [];
		if (this.caType.consolidateTaskPlan === 'T' && this.caRecord().caStatus === 'WCA') {
			for (var i = 0; i < this.caData()?.calineD?.length; i++) {
				this.letterList.push({
					"letter": this.caData()?.calineD[i]?.caLetter
				});
			}
		}
		this.caTaskPlanGridConfig = this.getTaskPlanGridConfig();
		this.initAttachmentBars();
		if(this.caRecord().caStatus === "WFL"){
			this.canAddFollowupComments.set(true);
			this.followUpAttachSettings.isViewOnly = false;
		}else{
			this.canAddFollowupComments.set(false);
			if(this.followUpAttachSettings)	{
				this.followUpAttachSettings.isViewOnly = true;
			}
		}
		this.loadTaskPlanGrid();
		if (!this.screenReadOnly()) {
			this.applyEditCapabilities();
		}

		if (this.caRecord() && this.caRecord().casn > 0) {
			//Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
			this.checkRecordLockStatus(this.caRecord().casn).then(data => {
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
							this.manageSubscription("CA" + this.caRecord().casn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
						}
					}
				}
			});
		}

		this.refreshMapsource();
		this.firstLoad.set(true);
	}

	initAttachmentBars() {
		this.capaAttachSettings = {
			"isViewOnly": (this.screenReadOnly() || this.caRecord().caStatus !== 'WCA') ? true : false,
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
			"isViewOnly": (this.screenReadOnly() || this.caRecord().caStatus !== 'WFL') ? true : false,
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
		this.taskPlanAttachmentBarComponents = [this.taskInsAttachment(), this.followUpAttachment()].filter(Boolean);
	}

	getTaskPlanGridConfig(): TipGridConfig<CaTaskPlanDTO> {
		const params: TaskPlanUtilParamsType<CaTaskPlanComponent> = {
			parentComponent: this,
			module: "CA",
			container: this.caTaskPlanGridContainer,
			gridCanEdit: this.gridCanEdit(),
			columns: this.caTaskPlanService.getTaskPlanGridColumns(this.lang(), this.caData(),
				this.caPwadmin, this.caRecord()),
			taskPlanGridDataName: "caTaskPlanGridData",
			taskPlanGridName: "caTaskPlanGrid",
			gridHelper: this.caTaskPlanGridHelper,
		}
		//Load default config for Task Plan Grid Component
		let gridConfig = TaskPlanUtil.getTaskPlanGridConfig<CaTaskPlanComponent, CaTaskPlanDTO>(params);
		this.editableColumns = GridHelper.getEditableColumns(params.columns);
		let superCustomizeColumns = gridConfig.customizeColumns;
		gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
			superCustomizeColumns(columns);
			if (refreshColumnOnly) {
				return;
			}
            $.each(columns,  (index, col) => {
				if (this.caType.consolidateTaskPlan === 'T' && this.caRecord().caStatus === 'WCA') {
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
			// TODO: Fix hlog usage - $log.info('onContentReady');
			superOnContentReady(e);
			var keys = e.component.getSelectedRowKeys();
			if (keys.length == 0) {
				e.component.selectRowsByIndexes([0]);
				this.caRowData = e.component.getSelectedRowsData()[0];
			} else {
                let row: CaTaskPlanDTO = this.caTaskPlanGridData.find(x => x.tpsn == keys[0].tpsn);
                if (row != keys[0] || this.taskPlanTextChanged() || this.followUpTextChanged()) {
                    e.component.selectRows([row], false);
                    this.taskPlanTextChanged.set(false);
                    this.followUpTextChanged.set(false);
                }
            }

			let dataGrid = this.caTaskPlanGrid()?.getGridInstance();
			if (dataGrid && this.mapSource) {
				let filter = dataGrid.getCombinedFilter();
				// TODO: Fix hlog usage - $log.info('filter', filter);
				let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
				this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);
				this.currentGridResults = this.mapSource.store() ? (this.mapSource.store() as any)._array : [];

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                            this.currentGridResults = items;
							let currentRowIndex = -1;
							if (this.caRowData) {
								currentRowIndex = this.currentGridResults.findIndex(rec => rec.tpsn == this.caRowData.tpsn && rec.businessUnit == this.caRowData.businessUnit);
							}
							this.selectedRowIndex = currentRowIndex == -1 ? 0 : currentRowIndex;
                            if (!this.firstLoad()) {
								this.caRowData = lodash.cloneDeep(this.currentGridResults[this.selectedRowIndex]);
                                dataGrid.selectRows([this.caRowData], false);
								this.updateViews();
                            } else {
                                this.firstLoad.set(false);
                            }
                        });
                }
			}
		};
		gridConfig.onEditorPreparing = (e) => {
			// TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
			if (e.parentType == 'dataRow' && e.dataField == 'assignTo') {
				e.editorOptions.maxLength = 8;
			}
			let dataFields = ["taskSequence", "assignTo", "dateActionDue", "dateExtended", "daysRequired"];
			if(dataFields.indexOf(e.dataField) != -1) {
				e.editorOptions.onValueChanged = (args) => {
					if (e.dataField == 'taskSequence' && isNullOrEmpty(e.value)) {
						this.tipSharedService.messageDialogBoxService.show("INVALID_TASK_SEQUENCE", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
							let dataGrid = this.caTaskPlanGrid()?.getGridInstance();
							let selectedRowIndex = e.component.getRowIndexByKey(e.component.getSelectedRowKeys());
							dataGrid.focus(dataGrid.getCellElement(selectedRowIndex, "taskSequence"));
							dataGrid.editCell(selectedRowIndex, "taskSequence");
						});
					} else {
						e.row.data[e.dataField] = args.value;
						e.row.data.isDateExtendedUpdated = e.dataField === "dateExtended" ? true : e.row.data.isDateExtendedUpdated;
						e.setValue(args.value);
						this.isModified.set(true);
						this.lockCaRecord(this.caRecord().casn);
					}
				}
			}

		};

		gridConfig.onCellPrepared = (e) => {
			if (e.rowType == "data" && e.data) {
                GridHelper.addRemoveReadOnly(e, this.editableColumns, (data) => this.isTaskCompleted(data));
                let selectedRowsData: CaTaskPlanDTO[] = GridHelper.getSelectedRowsData<CaTaskPlanDTO>(this.caTaskPlanGrid());
                GridHelper.disableCheckboxes(
                    e,
                    selectedRowsData,
                    (row) => this.isTaskCompleted(row)
                );
            }
		};

		gridConfig.onCellClick = (e) => {
			if(e.data) {
				// TODO: Fix hlog usage - $log.info('onCellClick ', e);
				GridHelper.addRemoveReadOnly(e, this.editableColumns, (data) => this.isTaskCompleted(data));
				if (e.columnIndex != 0 && e.column) { //Exclude multi select checkbox
					this.caRowData = e.key;
					e.component.selectRows(e.key, false);
				}
			}
		};
		gridConfig.onRowClick = ( e ) => {
            console.log( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
				this.caRowData = e.data;
            }
        };
		gridConfig.onEditingStart = (e) => {
			// TODO: Fix hlog usage - $log.info('onEditingStart', e);
			if (e.data && this.isTaskCompleted(e.data)) {
                e.cancel = true;
                return;
            }
			let currentRow = e.component.getRowIndexByKey(e.key);

			if (this.selectedRowIndex !== currentRow) {
				this.caRowData = e.key;
				e.component.selectRows(e.key, false);
			}
			if(this.caRecord().caStatus === 'WA'){
				e.cancel =  true;
				return;
			}
			if (e.data) {
				if (e.data.daysRequired && (e.data.daysRequired > 0) && (e.column?.dataField == 'dateActionDue')) {
					e.cancel = true;
				}
			}
		};
		gridConfig.onSelectionChanged = (e) => {
			// TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
			//On grid data update this event is getting fired with null selected data
			this.islastSelectedTypeOpen.set(GridHelper.handleMutualExclusiveSelection(
				e,
				(row) => this.isTaskCompleted(row),
				this.islastSelectedTypeOpen(),
			));
			if (e.selectedRowsData.length > 0) {
				this.capaAttachSettings.isViewOnly = (this.screenReadOnly() || this.caRecord().caStatus !== 'WCA') ? true : false;
				this.followUpAttachSettings.isViewOnly = (this.screenReadOnly() || this.caRecord().caStatus !== 'WFL') ? true : false;
				this.canEditTextBox.set(true);
				let currentRow = e.component.getRowIndexByKey(e.selectedRowsData[0]);
				if ((this.selectedRowIndex !== currentRow) && (currentRow != -1)) {
					e.component.saveEditData().then(() => {
						if (this.isModified() && !this.isSelectionForceChanged()) {
							this.saveTaskPlans(false, false).then(() => {
								e.component.selectRowsByIndexes([currentRow]);
								this.updateViews();
							});
						} else {
							this.isSelectionForceChanged.set(false);
							this.updateViews();
						}
					});
				}
			} else {
				this.canEditTextBox.set(false);
				this.capaAttachSettings.isViewOnly = true;
				this.followUpAttachSettings.isViewOnly = true;
				this.taskPlanText = "";
				this.followupText = "";
				this.selectedRowIndex = -1;
			}
		};
		gridConfig.onRowRemoved = (e) => {
			// TODO: Fix hlog usage - $log.info('onRowRemoved', e);
			e.component.saveEditData();
			this.isModified.set(true);
			this.saveTaskPlans(true);
		};
		gridConfig.onRowPrepared = (e) => {
			// TODO: Fix hlog usage - $log.info('rowPrepared', e);
			if (e.rowType != 'data') {
				return;
			}
			$(e.rowElement).addClass('myRow').data('keyValue', e.key);
		};
		gridConfig.onRowUpdated = (e) => {
			// TODO: Fix hlog usage - $log.info('onRowUpdated', e);
			this.lockCaRecord(this.caRecord().casn);
		};
		gridConfig.onRowUpdating = (e) => {
			// TODO: Fix hlog usage - $log.info('onRowUpdating', e);
			this.isModified.set(true);
			if ((e.oldData.assignTo != e.newData.assignTo) && e.newData.assignTo) {
				let params = {
					"loginId": e.newData.assignTo,
					"businessUnit": this.userData.businessUnit
				};
				e.cancel = firstValueFrom(this.caTaskPlanService.validateAssignToData(params)).then(data => {
					if (data.message) {
						if (data.message.includes("INVALID")) {
							e.component.cancelEditData();
							this.warningMessage = this.lang()[data.message] || this.lang().ENTER_VALID_LOGINID;
							this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
							return Promise.resolve(true);
						}
					} else {
						e.key.assignTo = e.newData.assignTo;
						this.isModified.set(true);
						return Promise.resolve(false);
					}
				}).catch(() => Promise.resolve(true));
			} else {
				e.cancel = Promise.resolve(false);
			}
		};

		return gridConfig;
	}

	loadTaskPlanGrid() {
		let params = {
			"businessUnit": this.userData.businessUnit,
			"casn": this.caRecord().casn,
			"letter": this.caData()?.caTypes?.consolidateTaskPlan === 'T' ? null : (this.currentLetter ? [this.currentLetter] : null) //Don't send anything if tasks are consolidated into one letter
		};
		this.caTaskPlanService.caTaskPlanGridData(params)
			.subscribe({
				next: (data) => {
				let message = data?.message;
				if (message && data?.messageType === 'ERROR') {
					if (message.indexOf("exception") >= 0) {
						this.warningMessage = message;
					} else {
						this.warningMessage = this.lang()[message];
					}
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				} else {
					this.caTaskPlanGridData = data?.caTaskPlans;
					this.refreshMapsource();
					this.sortTaskPlansBySequence(this.caTaskPlanGridData);
					this.resetRevisionFlag();
					this.taskPlanGridDataCopy = lodash.cloneDeep(this.caTaskPlanGridData);
					this.caTaskPlanListBeforeSendingEmail = lodash.cloneDeep(this.caTaskPlanGridData);
					if (message && data?.messageType === 'INFO') {
						this.warningMessage = this.lang()[message];
						this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
					}
				}
			},
			error: (error) => {

				if (error?.error && typeof error.error === 'string' && error.error.includes('JSON parse error')) {
					console.error('!!! FOUND IT IN LOAD !!! This is the JSON parse error from loadTaskPlanGrid!');
					console.error('Full error string:', error.error);
				}
			}
		});
	}

	updateViews() {
		// TODO: Fix hlog usage - $log.info("updateViews");
		let row = this.getSelectedRow();
		if (row) {
			this.caRowData = row;
			this.updateMemoText(row);
			this.capaAttachSettings.attachmentGrp = row.attachGrpTaskPlan;
			this.followUpAttachSettings.attachmentGrp = row.attachGrpFollowup;
			this.selectedRowIndex = this.caTaskPlanGrid()?.getGridInstance().getRowIndexByKey(row);
		}
	}

	updateMemoText(rowData) {
		// TODO: Fix hlog usage - $log.info("updateMemoText");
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

	validateTaskPlans () {
		for (let i = 0; i < this.caTaskPlanGridData.length; i++) {
			if (!isNullOrEmpty(this.caTaskPlanGridData[i].assignTo) && this.caData()?.caTypes?.caTypeExt?.reqTaskActionDueDate == "T"
				&& isNullOrEmpty(this.caTaskPlanGridData[i].dateActionDue)) {
				let message = this.getVariMessage("AN_ACTION_DUE_DATE_IS_REQUIRED_FOR_TASK_CODE");
				message = message.replace("%1%", this.caTaskPlanGridData[i].correctCode);
				this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
				this.validFail.set(true);
				return;
			}
			if (this.caTaskPlanGridData[i].dateExtended && this.caTaskPlanGridData[i].dateActionDue) {
				let dateExtended = frmtDateToDate(lodash.clone(this.caTaskPlanGridData[i].dateExtended));
				let dateActionDue = frmtDateToDate(lodash.clone(this.caTaskPlanGridData[i].dateActionDue));
				if (dateExtended < dateActionDue) {
					let message = this.getVariMessage("DATE_EXTENDED_LOWER_THAN_DATE_ACTION_DUE") + " " + this.caTaskPlanGridData[i].correctCode + " " + this.getVariMessage("W_TASKSEQ") + " " + this.caTaskPlanGridData[i].taskSequence;
					this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
					this.validFail.set(true);
					return;
				}
			}
		}
	}

	dateExtendedValidation () {
        let isDateExtendedUpdated = false;
        let index = -1;
        for (let i = 0;i < this.caTaskPlanGridData.length;i++) {
            if (isNullOrUndefined(this.caTaskPlanGridData[i].tpsn)) {
                if (this.caTaskPlanGridData[i].dateExtended && !!this.caTaskPlanGridData[i].isDateExtendedUpdated) {
                    isDateExtendedUpdated = true;
					index = i;
                }
            } else {
                let caTaskPlanPk = this.caTaskPlanGridData[i].tpsn;
                index = this.taskPlanGridDataCopy.findIndex(taskPlan => taskPlan.tpsn == caTaskPlanPk);
                if (index == -1 || !this.caTaskPlanGridData[i].isDateExtendedUpdated) {
                    continue;
                }
                let dateExtendedValue = this.taskPlanGridDataCopy[index].dateExtended ? dateToFrmtDate(new Date(this.taskPlanGridDataCopy[index].dateExtended)) : null;
                let updatedDateExtendedValue = this.caTaskPlanGridData[i].dateExtended ? dateToFrmtDate(new Date(this.caTaskPlanGridData[i].dateExtended)) : null;
                if (updatedDateExtendedValue && dateExtendedValue != updatedDateExtendedValue) {
                    isDateExtendedUpdated = true;
                    break;
                }
            }
        }
        if (isDateExtendedUpdated) {
            this.dateExtendedRecordIndex = index;
            this.reasonDateExtended = '';

            this.taskPlanCommonComponent.loadComponent().then((element) => {
                element.showReasonDateExtendedCommentModal();
            });

            return false;
        }
         return true;
    }

	reasonDateExtendedModalClosed ({ reason, okClicked }: ReasonDateExtendedModalClosedEvent) {
        if (okClicked) {
            this.caTaskPlanGridData[this.dateExtendedRecordIndex].reasonDateExtended = reason;
            this.caTaskPlanGridData[this.dateExtendedRecordIndex].isDateExtendedUpdated = false;
			this.isSelectionForceChanged.set(false);

            this.saveTaskPlans(this.hideLoadPanel(), this.cleanUp(), this.isSaveButtonClicked(), true);
        } else {
			this.isSelectionForceChanged.set(true);
			this.caTaskPlanGrid()?.refocusGridRow(this.caTaskPlanGridData[this.dateExtendedRecordIndex]);
		}
    }

	saveTaskPlans(hideLoadPanel: boolean = false, cleanup: boolean = false, isButtonClicked: boolean = false, isFromDateExtension: boolean = false): Promise<void> {
		this.validFail.set(false);
		// TODO: Fix hlog usage - $log.info('saveTaskPlans');
		if (this.isModified()) {
			this.hideLoadPanel.set(hideLoadPanel);
			this.cleanUp.set(cleanup);
			this.isSaveButtonClicked.set(isButtonClicked);
			if (!isFromDateExtension) {
				this.validateTaskPlans();
			}
			if (this.validFail()) {
				return Promise.resolve();
			} else if (this.caType.requireCommentOnDateExtended == 'T' && !this.dateExtendedValidation()) {
			 	return Promise.resolve();
			}

			return TipAttachmentBarComponent.saveAttachmentBars(this.taskPlanAttachmentBarComponents).then(() => {
				this.dateToString();
				this.fillMemoText();
				let request = {
					"businessUnit": this.userData.businessUnit,
					"casn": this.caRecord().casn,
					"loginId": this.userData.loginId,
					"escNotifyWfl": this.caData()?.caTypes?.escNotifyWfl,
					"caTaskPlans": this.caTaskPlanGridData,
					"letters": this.caData()?.caTypes?.consolidateTaskPlan === 'T' ? null : (this.currentLetter ? [this.currentLetter] : null)
				};
				if (cleanup) {
					super.saveAndCleanup(request, cleanup);
				} else {
					return firstValueFrom(this.caTaskPlanService.saveTaskPlans(request, hideLoadPanel))
						.then(data => {
							// TODO: Fix hlog usage - $log.info('Received: ', data);
							let message = data?.message;
							if (message) {
								/*if ( message.indexOf( "exception" ) >= 0 ) {
									this.warningMessage = message;
								} else {
									this.warningMessage = this.lang()[message];
								}*/
								this.warningMessage = this.lang()[message];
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
								this.refreshMapsource();
								if(isButtonClicked) {
									this.sortTaskPlansBySequence(this.caTaskPlanGridData);
								}
								this.resetRevisionFlag();
								this.updateDmWhereUsedList();
								this.taskPlanGridDataCopy = lodash.cloneDeep(this.caTaskPlanGridData);
								if(isButtonClicked) {
									this.sendCaTaskPlanAssigneeEmail();
								}
								let self = this;
								setTimeout(() => {
									self.updateViews();
									self.fillMemoText();
								}, 400);
								this.isModified.set(false);

								this.caTaskPlanSaved.set(true);
								if (this.caRecord() && this.caRecord().casn > 0 ) {
									super.unlockCa( this.caRecord().casn );
								}
							}
						})
						.catch(error => {
							throw error;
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
			this.screenReadOnly.set(true);
			this.gridCanEdit.set(false);
			this.capaAttachSettings.isViewOnly = true;
			this.followUpAttachSettings.isViewOnly = true;
		});
	}

	private formatTaskPlanDates(taskPlan: CaTaskPlanDTO): void {
		const formatFields = (fields: string[], formatter: (date: Date) => string) => {
			fields.forEach(field => {
				const value = taskPlan[field];
				if (value) {
					try {
						taskPlan[field] = formatter(new Date(value));
					} catch (e) {
						console.error(`Error converting date field ${field}:`, value, e);
					}
				}
			});
		};

		formatFields(['dateActionDue', 'dateExtended'], dateToFrmtDate);
		formatFields(['dateVerified', 'dateModified'], dateToFrmtDateDetailedWithoutAmPm);

		if (taskPlan.nextEscDate) {
			try {
				taskPlan.nextEscDate = new Date(taskPlan.nextEscDate).toISOString();
			} catch (e) {
				console.error('Error converting nextEscDate:', taskPlan.nextEscDate, e);
			}
		}
	}

	dateToString() {
		for (var i = 0; i < this.caTaskPlanGridData.length; i++) {
			this.formatTaskPlanDates(this.caTaskPlanGridData[i]);
		}
	}

	applyEditCapabilities() {
		if (this.caPwadmin.allowTaskPlanWca === 'F' && this.caRecord().caStatus === 'WCA') {
			this.canCompleteReopen.set(false);
			this.canAddFollowupComments.set(false);
			this.followUpAttachSettings.isViewOnly = true;
		}
		if (this.caPwadmin.alwEditTaskPlanFlw === "F" && this.caRecord().caStatus === "WFL") {
			this.gridCanEdit.set(false);
		}
		if (this.caRecord().caStatus !== "WFL" && this.caRecord().caStatus !== "WCA") { // Badri sent email to fix in NC and CA on WA status
			this.canCompleteReopen.set(false);
			this.canAddFollowupComments.set(false);
			this.followUpAttachSettings.isViewOnly = true;
			this.gridCanEdit.set(false);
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
			let dataGrid = this.caTaskPlanGrid()?.getGridInstance();
			dataGrid.saveEditData().then(() => {
				this.saveTaskPlans(false, false, true);
			});
		}
	}

	closeAndNavBack() {
		if (this.isModified()) {
			this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
		} else {
			this.changeStateOnCloseOrCancel();
		}
	}

	cancelAndNavBack() {
		TipAttachmentBarComponent.cancelAttachmentBars(this.taskPlanAttachmentBarComponents).then(() => {
			this.isModified.set(false);
			this.changeStateOnCloseOrCancel();
		});
	}

	changeStateOnCloseOrCancel() {
		if (this.fromState == "/app/correctiveaction/cacausecorrectiveaction") {
			this.navigate(['/app/correctiveaction/cacausecorrectiveaction'], { "caTaskPlanSaved": this.caTaskPlanSaved() });
		} else if (this.fromState == "/app/correctiveaction/cafollowup") {
			this.navigate(['/app/correctiveaction/cafollowup'], {});
		}
	}

	validateRequiredFields() {
		// TODO: Fix hlog usage - $log.info("validateRequiredFields");
		if (!this.isDataValid()) {
			if (!this.followElement.isReadOnly && this.caRecord().caStatus === 'WFL' && this.isNullOrEmpty(this.followupText) && this.caData().caTypes.reqFollowupCommentTask != 'N') {
				if (this.caData()?.caTypes?.reqFollowupCommentTask === 'M') {
					this.warningMessage = this.lang().YES_NO_VARIABLE;
					this.warningMessage = this.warningMessage.replace("%1%", this.lang().FOLLOW_UP_COMMENTS);
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
						.then(response => {
							if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
								this.isDataValid.set(true);
							}
						});
				}
				if (this.caData()?.caTypes?.reqFollowupCommentTask === 'P') {
					this.warningMessage = this.lang().FOLLOW_UP_COMMENTS_REQUIRED;
					this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
				}
			} else {
				this.isDataValid.set(true);
			}
		}

		return (this.isDataValid());
	}

	clickComplete() {
		let row = this.getSelectedRow();
		if (this.caData()?.caTypes?.restrictTaskCompletion == 'T' && row && !row.dateVerified && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, row.assignTo, this.enums.MODULE_NAME.CA)) {
			this.warningMessage = this.lang().RESTRICT_TASK_PLAN_TO_ASSIGN_TO_LOGIN_ID;
			this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
		} else if (row) {
			this.lockCaRecord(this.caRecord().casn);
			row.isTaskCompleting = !row.dateVerified ? true : false;
			row.isTaskReopening = row.dateVerified ? true : false;
			this.isModified.set(true);
			this.saveTaskPlans();
		}
	}

    deleteTasks(): void {
		this.lockCaRecord(this.caRecord().casn);
        let dataGrid = this.caTaskPlanGrid()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        for ( var dataIndex = 0; dataIndex < selectedRows.length; dataIndex++ ) {
            let selectedRowIndex = this.caTaskPlanGridData.indexOf( selectedRows[dataIndex] );
            this.caTaskPlanGridData.splice( selectedRowIndex, 1 );
        }
        this.isModified.set(true);
        this.saveTaskPlans();
    }

	insertTaskByCaCodes () {
        // TODO: Fix hlog usage - $log.info( 'insertTask' );
        this.lockCaRecord(this.caRecord().casn);
		let dataGrid = this.caCodesGrid()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
		hideModal('#CategoryCodeSelect');
        let lastSequence = Math.max(this.findLastSequenceNumber(), 1);
        let row = this.getSelectedRow();
        if ( row ) {
            lastSequence = row.taskSequence;
        }
        this.insertTask( selectedRows, lastSequence );
    }

	insertTask ( selectedRows: CaTaskPlanTemplateLower[], lastSequence: number): void {
        if ( !selectedRows ) {
            return;
        }

        for ( var i = 0; i < selectedRows.length; i++ ) {
            // Use the task sequence from the task plan template when lastSequence is 0
            let taskSequence = lastSequence == 0? selectedRows[i].taskSequence : lastSequence;
            let taskObject = {
                "index":                 0,
                "tpsn":                  0,
                "parentTpsn":            0,
                "casn":                  this.caRecord().casn,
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
                "taskSequence":          taskSequence,
                "followupText":          null,
                "taskPlanText":          selectedRows[i].caTaskCodeText,
				"reasonDateExtended":      ''
            };
			this.caTaskPlanGridData.push(taskObject);
        }
        this.isModified.set(true);
        this.saveTaskPlans( true, false);
        this.isModified.set(false);
    }

    insertTasksUsingTemplate(): void {
        // TODO: Fix hlog usage - $log.info( 'insertTask' );
        this.lockCaRecord(this.caRecord().casn);
		hideModal('#TaskPlanTemplateSelect');
        let lastSequence = 0;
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
        this.caCodesGridData = lodash.cloneDeep(this.caData().caCode);
        this.caCodesGridData = this.caCodesGridData.filter(e => e.correctCode != "");
		showModal('#CategoryCodeSelect');
    }

	getCaCodesGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.caCodesGridContainer);
		gridConfig.columns = this.caTaskPlanService.getCaCodesGridColumns( this.lang());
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

    openTaskPlanTemplatesGrid(): void {
		this.taskPlanTemplates = [];
        this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
        this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
        let request = {
            "caType":       this.caRecord().caType,
            "businessUnit": this.userData.businessUnit
        };
        this.caTaskPlanService.getTaskPlanTemplate( request )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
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
        gridConfig.columns = this.caTaskPlanService.getTaskPlanGridTemplateUpperColumns( this.lang());
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let rows = this.taskPlanTemplateUpperGrid()?.getGridInstance().getSelectedRowsData();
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
        gridConfig.columns = this.caTaskPlanService.getTaskPlanGridTemplateLowerColumns( this.lang());
        gridConfig.paging = {
            "pageSize": 5
        };
        return gridConfig;
    }

	updateTaskPlanText(): void {
		this.lockCaRecord(this.caRecord().casn);
		// TODO: Fix hlog usage - $log.info('updateTaskPlanText ');
		let row = this.getSelectedRow();
		if (row != null) {
			this.taskPlanTextChanged.set(true);
			this.isModified.set(true);
			row.isTaskPlanTextRevised = 'T';
			row.taskPlanText = this.taskPlanText;
		}
	}

	updateFollowupText(): void {
		this.lockCaRecord(this.caRecord().casn);
		// TODO: Fix hlog usage - $log.info('updateFollowupText ');
		let row = this.getSelectedRow();
		if (row != null) {
			this.followUpTextChanged.set(true);
			this.isModified.set(true);
			row.isFollowupTextRevised = 'T';
			row.followupText = this.followupText;
		}
	}

	getSelectedRow() {
		if (this.caTaskPlanGrid()?.getGridInstance()) {
			let rows: any = this.caTaskPlanGrid()?.getGridInstance().getSelectedRowsData();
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
			this.lockCaRecord(this.caRecord().casn);
            this.isModified.set(true);
            row.attachGrpTaskPlan = attachmentGrp;
        }
    }

    saveFollowUpAttachments (attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        let row = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if ( row != null ) {
			this.lockCaRecord(this.caRecord().casn);
            this.isModified.set(true);
            row.attachGrpFollowup = attachmentGrp;
        }
    }

	openZoomMemoFormTaskPlan: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
		this.setZoomElementReadOnlyState();
        this.zoomMemoForm().openZoomMemoForm(element);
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
        this.isModified.set(true);
		let datagrid = this.caTaskPlanGrid()?.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (selectedRow && selectedRow[0]) {
            datagrid.byKey(key).then(data => {
                if (selectedRow[0].apprGrp || selectedRow[0].description) {
                    data.assignTo = selectedRow[0].apprGrp;
                } else if (selectedRow[0].loginId) {
                    data.assignTo = selectedRow[0].loginId;
                }
                this.lockCaRecord(this.caRecord().casn);
            });
        }

    }

	drilldownAssignedTo(index: number): void {
        let datagrid = this.caTaskPlanGrid()?.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.infoDrillDown.loadComponent()
                    .then(element => {
                        element.showInfoDrilldown(this.lang().ASSIGNED_TO, {
							drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
							drilldownValue: data.assignTo,
							businessUnit: data.businessUnit
                        });
                    })
            });
		}
    }

	drilldownCompletedBy(index) {
        let datagrid = this.caTaskPlanGrid()?.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
			datagrid.byKey(key).then(data => {
                this.infoDrillDown.loadComponent()
                    .then(element => {
                        element.showInfoDrilldown(this.lang().COMPLETED_BY, {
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
		let datagrid = this.caTaskPlanGrid()?.getGridInstance();
		let key = datagrid.getKeyByRowIndex(this.loginIdFindFormClickIndex);
        if (selectedRow && selectedRow[0]) {
            this.isModified.set(true);
            datagrid.byKey(key).then(data => {
                data.verifiedBy = selectedRow[0].loginId;
                this.lockCaRecord(this.caRecord().casn);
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
        setHtmlConfigToComponent(this.taskPlanComments(), editorConfig);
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
        setHtmlConfigToComponent(this.followUpComments(), editorConfig);
    }

	canEditCompleteBy(data) {
		return this.caPwadmin.alwEditTaskPlanFlw === 'T'
			&& this.caData()?.caTypes?.editTaskPlanDateComplete === 'T'
			&& this.caRecord().caStatus === 'WFL' && !this.screenReadOnly()
	}

	updateDmWhereUsedList(): void {
		let selectedTaskCode = this.getSelectedRow();
        if (!selectedTaskCode) {
            return;
        }
        const taskInsSettings = this.taskInsAttachment()?.settings();
        const followUpSettings = this.followUpAttachment()?.settings();

        this.capaAttachSettings = {
            ...taskInsSettings,
            prevAttachGrp: taskInsSettings.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.getCaRecord().caPn, selectedTaskCode.correctCode,
                "Corrective Action/Preventive Action", this.domain.getCaRecord().casn),
            dmWhereUsedDTOList: []
        };
        this.followUpAttachSettings = {
            ...followUpSettings,
            prevAttachGrp: followUpSettings.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.getCaRecord().caPn, selectedTaskCode.correctCode,
                "Follow Up Comments", this.domain.getCaRecord().casn),
            dmWhereUsedDTOList: []
        };

        for (let savedRow of this.caTaskPlanGridData) {
            let prevRow = this.taskPlanGridDataCopy?.find(row => row.tpsn == savedRow.tpsn);
            if (!prevRow || savedRow.attachGrpTaskPlan != prevRow.attachGrpTaskPlan) {
                this.capaAttachSettings.dmWhereUsedDTOList.push({
					prevAttachGrp: prevRow ? prevRow.attachGrpTaskPlan : 0,
					attachmentGrp: savedRow.attachGrpTaskPlan ?? 0,
					moduleType:    taskInsSettings.moduleType,
					businessUnit:  taskInsSettings.businessUnit,
					...this.capaAttachSettings.additionalDmWhereUsedData
                });
            }
            if (!prevRow || savedRow.attachGrpFollowup != prevRow.attachGrpFollowup) {
                this.followUpAttachSettings.dmWhereUsedDTOList.push({
					prevAttachGrp: prevRow ? prevRow.attachGrpFollowup : 0,
					attachmentGrp: savedRow.attachGrpFollowup ?? 0,
					moduleType:    followUpSettings.moduleType,
					businessUnit:  followUpSettings.businessUnit,
					...this.followUpAttachSettings.additionalDmWhereUsedData
                });
            }
        };

		// Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.capaAttachSettings, this.followUpAttachSettings],
            this.taskInsAttachment()?.attachmentService,
            this.taskInsAttachment()?.lang()
        );
	}

	cleanup ( eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
		if (this.caRecord) {
			this.sendCaTaskPlanAssigneeEmail();
		}
        switch ( eventType ) {
            case "stateChange":
				if (this.isModified()) {
					this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
					return false;
				}

                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                // this.saveData();
                if (this.caRecord() && this.caRecord().casn > 0 ) {
                    super.unlockCa( this.caRecord().casn );
                }
                if (this.caRecord()) {
                    this.notificationService.unsubscribe("CA" + this.caRecord().casn + this.userData.businessUnit, this);
                }
                // this.domain.setCaReturnState(null);
				if(!this.domain.allowPreviousModule){
					this.domain.clearPreviousStateData();
				}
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
                if ( this.caRecord() && this.caRecord().casn > 0 ) {
                    if ( this.isModified() ) {
                        this.saveTaskPlans( true, true ).then( () => {
                            super.unlockCa( this.caRecord().casn );
                            if (this.caRecord()) {
                                this.notificationService.unsubscribe("CA" + this.caRecord().casn + this.userData.businessUnit, this);
                            }
                        } );
                    } else {
                        super.unlockCa( this.caRecord().casn );
                        if (this.caRecord()) {
                            this.notificationService.unsubscribe("CA" + this.caRecord().casn + this.userData.businessUnit, this);
                        }
                    }
                }
                break;
        }
        return true;
    }

	refreshMapsource() {
		if (!this.caTaskPlanGridData) {
			return;
		}
		this.mapSource = new DataSource({
            "store":    this.caTaskPlanGridData?.slice(),
            "paginate": false
        });
	}

	onKeyPressValueChanged(options: ColumnEditCellTemplateData<CaTaskPlanDTO, CaTaskPlanDTO>, event: ValueChangedEvent): void {
		options.setValue(event.value);
		this.lockCaRecord(this.caRecord().casn);
        this.isModified.set(true);
	}

	completeDisabled(): boolean {
        if (!this.canCompleteReopen() || this.screenReadOnly()) {
            return true;
        }
        let dataGrid = this.caTaskPlanGrid()?.getGridInstance();
        if (dataGrid) {
            let rows = dataGrid.getSelectedRowsData();
            if (rows.length != 1) {
                return true;
            } else {
                return false;
            }
        } else {
            return true;
        }
    }

	isTaskCompleted(row: CaTaskPlanDTO): boolean {
		return isNullOrEmpty(row?.verifiedBy) ? false : true;
	}

	deleteDisabled(): boolean {
		let existingCondition: boolean = this.caPwadmin.allowTaskPlanSequence === 'F' || !this.gridCanEdit() || this.screenReadOnly();
		return TaskPlanUtil.isDeleteDisabledForMultiple(this.caTaskPlanGrid(), existingCondition, (row) => this.isTaskCompleted(row));
	}

	shouldTaskPlanCommentsBeViewOnly(): boolean {
		let existingCondition: boolean = this.caRecord()?.caStatus !== 'WCA' || this.screenReadOnly() || !this.canEditTextBox();
		let isViewOnly: boolean = TaskPlanUtil.isSelectedTaskViewOnly(this.caTaskPlanGrid(), existingCondition, (row) => this.isTaskCompleted(row));
		if(this.capaAttachSettings) {
			this.capaAttachSettings.isViewOnly = isViewOnly;
		}
		return isViewOnly;
    }

	shouldFollowUpCommentsBeViewOnly(): boolean {
		let existingCondition: boolean =  this.caRecord()?.caStatus !== 'WFL' || !this.canAddFollowupComments() || this.screenReadOnly() || !this.canEditTextBox();
		let isViewOnly: boolean = TaskPlanUtil.isSelectedTaskViewOnly(this.caTaskPlanGrid(), existingCondition, (row) => this.isTaskCompleted(row));
		if(this.followUpAttachSettings) {
			this.followUpAttachSettings.isViewOnly = isViewOnly;
		}
		return isViewOnly;
	}

	setZoomElementReadOnlyState(): void {
        if(this.zoomElement?.id === this.taskElement?.id) {
            this.zoomElement.isReadOnly = this.shouldTaskPlanCommentsBeViewOnly();
        } else if(this.zoomElement?.id === this.followElement?.id) {
            this.zoomElement.isReadOnly = this.shouldFollowUpCommentsBeViewOnly();
        }
    }

	sendCaTaskPlanAssigneeEmail(): void {
		const changedTaskPlans = this.caTaskPlanGridData.filter(item1 => {
			const sameTaskCodes = this.caTaskPlanListBeforeSendingEmail.find(item2 => item1.caTaskPlanPk === item2.caTaskPlanPk);
			return !isNullOrEmpty(item1.assignTo) && (!sameTaskCodes || (sameTaskCodes && item1.assignTo !== sameTaskCodes.assignTo));
		});

		this.caTaskPlanListBeforeSendingEmail = lodash.cloneDeep(this.caTaskPlanGridData);

		if(!isNullOrEmpty(changedTaskPlans)) {
			const formattedTaskPlans = lodash.cloneDeep(changedTaskPlans);
			formattedTaskPlans.forEach(taskPlan => this.formatTaskPlanDates(taskPlan));

			this.assignToChangedTaskPlanList.caTaskPlans = formattedTaskPlans;

			this.caTaskPlanService.sendTaskPlanAssignEmails(this.assignToChangedTaskPlanList).subscribe((data) => {
				if (data.message) {
					this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
				}
			});
		}
	}
}
