import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, viewChild, effect, signal, computed } from "@angular/core";
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { ExtendedNonconformanceDTO, NcTaskPlanExtended, NonconformanceCommonController } from "../nonconformanceCommon.controller";
import NonconformanceService from "../nonconformance.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import NonconformanceDomain from "../nonconformance.domain";
import { NcTaskPlanService } from "./ncTaskPlan.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipAttachmentBarComponent, TipAttachmentBarSaveAttachmentGrpEvent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { DxHtmlEditorComponent } from "devextreme-angular/ui/html-editor";
import { TipQaUiElement, TipQaUiEvent } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { NonconformanceTaskLoadRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceTaskLoadRequestDTO.model";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import * as lodash from 'lodash';
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import config from "devextreme/core/config";
import { ColumnEditCellTemplateData } from "devextreme/ui/data_grid";
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, isNullOrUndefinedOrOnlySpaces, isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { dateToFrmtDate, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { NcTaskPlanUpdateDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanUpdateDTO.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { NcTaskPlanTemplateResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncTaskPlanTemplateResponseDTO.model";
import { NcTaskPlanTemplateLower } from "src/sm_client/app/common/dataservice/domain/ncTaskPlanTemplateLower.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { TipZoomMemoFormComponent } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { NcTaskCode } from "src/sm_client/app/common/dataservice/domain/ncTaskCode.model";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { AssigneeRecordDataDTO } from "src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model";
import { ValueChangedEvent } from "devextreme/ui/number_box";
import TaskPlanUtil from "src/sm_client/app/utils/taskPlan.util";
import { TaskPlanUtilParamsType } from "src/sm_client/app/utils/utilTypes";
import { ReasonDateExtendedModalClosedEvent, TipTaskPlanCommonComponent } from "../../tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import DataSource from "devextreme/data/data_source";
import { NcTaskPlan } from "src/sm_client/app/common/dataservice/domain/ncTaskPlan.model";
import { TaskPlanEmailRequestDTO } from "src/sm_client/app/common/dataservice/dto/taskPlanEmailRequestDTO.model";

@Component({
    selector: 'nc-task-plan',
    templateUrl: './ncTaskPlan.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        ReassigneeFindFormComponent,
        TipTaskPlanCommonComponent, 
        TipZoomMemoFormComponent,        
        TipAttachmentBarComponent,        
        DxHtmlEditorModule,        
        FormsModule,
        GridComponent
    ]    
})
export class NcTaskPlanComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {

	ncTaskPlanGrid = viewChild.required<GridComponent>('ncTaskPlanGrid');
	ncTaskCodesGrid = viewChild.required<GridComponent>('ncTaskCodesGrid');
	taskPlanTemplateUpperGrid = viewChild.required<GridComponent>('taskPlanTemplateUpperGrid');
	taskPlanTemplateLowerGrid = viewChild.required<GridComponent>('taskPlanTemplateLowerGrid');
	ncTaskPlanGridHelper: GridHelper;

    taskInsAttachment = viewChild.required<TipAttachmentBarComponent>("taskInsAttachment");
    resultsAttachment = viewChild.required<TipAttachmentBarComponent>("resultsAttachment");
    ncTaskPlanCode = viewChild.required<TipAttachmentBarComponent>("ncTaskPlanCode");
    ncTaskTemplateCodeAttachment = viewChild.required<TipAttachmentBarComponent>("ncTaskTemplateCodeAttachment");
	dispoTaskInsAttachSettings: TipAttachmentSettings;
	resultsAttachSettings: TipAttachmentSettings;
	ncTaskPlanCodeAttachSettings: TipAttachmentSettings;
	ncTaskTemplateCodeAttachSettings: TipAttachmentSettings;

    taskPlanComments = viewChild.required<DxHtmlEditorComponent>("taskPlanComments");
    ncTaskCodeComments = viewChild.required<DxHtmlEditorComponent>("ncTaskCodeComments");
    resultsComments = viewChild.required<DxHtmlEditorComponent>("resultsComments");
    ncTaskTemplateComments = viewChild.required<DxHtmlEditorComponent>("ncTaskTemplateComments");

    zoomMemoForm = viewChild.required<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    rowData: NcTaskPlanExtended;

    reassignFindFormRef = viewChild(ReassigneeFindFormComponent);

    taskPlanCommonComponent = new LazyLoadedChildHelper<TipTaskPlanCommonComponent>();
    taskPlanCommonComponentRef = viewChild(TipTaskPlanCommonComponent);

	fromState: string;
	ncTaskPlanGridContainer: string = 'ncTaskPlanGridContainer';
	ncTaskPlanGridGenericName: string = 'nctaskplan';
	ncTaskCodesGridContainer: string = 'ncTaskCodesGridContainer';
	taskPlanTemplateUpperGridContainer: string = 'taskPlanTemplateUpperGridContainer';
	taskPlanTemplateLowerGridContainer: string = 'taskPlanTemplateLowerGridContainer';
	canCompleteReopen = signal<boolean>(true);
	ncDomainData = signal<ExtendedNonconformanceDTO>(null);
	// MIGRATION: StateParams replaced with any type for Angular Router compatibility
	stateParams: any;
	recordIsViewOnly = signal<boolean>(false);
	gridCanEdit = signal<boolean>(false);
	isRowUpdated = signal<boolean>(false);
	currentRowIsReadOnly = signal<boolean>(false);
	selectTask = signal<boolean>(false);
	addDeleteDisable = signal<boolean>(false);
    ncTaskPlanSelectedRowCount = signal<number>(0);
    saveCancelDisable = signal<boolean>(false);
	reSeqDisable = signal<boolean>(false);
	instructionReadOnly = signal<boolean>(true);
	resultReadOnly = signal<boolean>(true);
	performActionBasedOnSetup = signal<boolean>(false);
	currentLetter: string;
	lineNumber: number;
	currentNumber: number;
	currentDisp: string;
	oldRow: NcTaskPlanExtended = null;
	taskPlanAttachmentBarComponents: TipAttachmentBarComponent[] = [];
	taskElement: TipQaUiElement;
	resultElement: TipQaUiElement;
	letterList: {letter: string}[];
	ncTaskPlanGridData = signal<NcTaskPlanExtended[]>([]);
    currentGridResults = signal<NcTaskPlanExtended[]>([]);
    firstLoad = signal<boolean>(false);
	ncTaskPlanGridConfig = signal<TipGridConfig<NcTaskPlanExtended>>(null);
    skillLevels: string[];
    skipDateActionDueValidation = signal<boolean>(false);
    selectedRowIndex = signal<number>(null);
    validFail = signal<boolean>(false);
    validationMessage = signal<string>('');
    taskPlanMtsnInProgress: number;
    taskPlanText = signal<string>('');
    resultMtsnInProgress: number;
    resultsText = signal<string>('');
    canAddResultsComments: boolean;
    taskPlanTemplates = signal<NcTaskPlanTemplateResponseDTO[]>([]);
    taskPlanTemplateLower = signal<NcTaskPlanTemplateLower[]>([]);
    taskPlanTemplateUpperGridConfig = signal<TipGridConfig<NcTaskPlanTemplateResponseDTO>>(null);
    taskPlanTemplateLowerGridConfig = signal<TipGridConfig<NcTaskPlanTemplateLower>>(null);
    ncTaskTemplateCodeText = signal<string>('');
    ncTaskCodeText = signal<string>('');
    zoomElement: TipQaUiElement;
    ncTaskCodesGridData = signal<NcTaskCode[]>([]);
    ncTaskCodesGridConfig = signal<TipGridConfig<NcTaskCode>>(null);
    gridKey: NcTaskPlanExtended;
    thisContext: any;
    taskPlanTextChanged = signal<boolean>(false);
    resultTextChanged = signal<boolean>(false);
    taskPlanGridDataCopy = signal<NcTaskPlanExtended[]>([]);
    dateExtendedRecordIndex = signal<number>(null);
    hideLoadPanel = signal<boolean>(false);
    cleanUp = signal<boolean>(false);
    isSaveButtonClicked = signal<boolean>(false);
    mapSource: DataSource;
    assignToChangedTaskPlanList: TaskPlanEmailRequestDTO = {ncTaskPlans: []};
    ncTaskPlanListBeforeSendingEmail: NcTaskPlanExtended[] = [];
    islastSelectedTypeOpen: boolean;
    editableColumns: string[] = [];

    // Computed signals for derived state
    deleteDisable = computed(() => {
        this.ncTaskPlanSelectedRowCount(); // re-evaluate when grid selection changes
        return TaskPlanUtil.isDeleteDisabledForMultiple(
            this.ncTaskPlanGrid(),
            this.addDeleteDisable(),
            (row) => this.isTaskInspectionComplete(row)
        );
    });

    isGridReady = computed(() => {
        return !!this.ncTaskPlanGridConfig() &&
               this.ncTaskPlanGridData().length > 0;
    });

	constructor(public domain: NonconformanceDomain, public tipSharedService: TipSharedService, public notificationService: NotificationService, public nonconformanceService: NonconformanceService, private ncTaskPlanService: NcTaskPlanService, router: Router) {
        super('ncTaskPlan', domain, tipSharedService, notificationService, nonconformanceService, router);

        // Setup effects for lazy-loaded components
        effect(() => {
            const comp = this.reassignFindFormRef();
            if (comp) this.reassignFindForm.componentSetter(comp);
        });
        effect(() => {
            const comp = this.taskPlanCommonComponentRef();
            if (comp) this.taskPlanCommonComponent.componentSetter(comp);
        });

            this.thisContext = this;
	}


	ngOnInit(): void {
		super.onInit();
		this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
        this.ncDomainData.set(this.domain.ncData());
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
		this.stateParams = this.tipSharedService.navigationService.getCurrentParams();
		this.recordIsViewOnly.set(this.stateParams.recordIsViewOnly != null ? this.stateParams.recordIsViewOnly : true);//fromState Params
        if (this.recordIsViewOnly() == false && (this.ncDomainData().ncRecord.ncStatus == 'CLS' ||  this.ncDomainData().ncRecord.ncStatus == 'VD' || this.ncDomainData().ncRecord.ncStatus == 'WA')) { // Badri sent email to fix in NC and CA on WA status
            this.recordIsViewOnly.set(true);
        }
        this.gridCanEdit.set(!this.recordIsViewOnly());
        this.currentLetter = this.stateParams.currentLetter;
        this.lineNumber = this.stateParams.lineNumber;
        this.currentNumber = this.stateParams.currentNumber;
        this.currentDisp = this.stateParams.currentDisp;
        this.taskElement = {
            "id":            "taTask",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "taskPlanText",
            "ngChangeEvent": this.updateTaskPlanText.bind(this)
        };

        this.resultElement = {
            "id":            "taResult",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "resultsText",
            "ngChangeEvent": this.updateResultText.bind(this)
        };

		this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            this.setReadOnlyFlagForSupplierRestrictedUser().then(() => {
                this.cancelAndNavBack();
            });
        });

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.setScreenViewOnly();
        });
        config({
			forceIsoDateParsing: false,
		})
        
        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {        
            this.cancelAndNavBack();
        });
	}

	ngOnDestroy(): void {
		super.onDestroy();
        config({
			forceIsoDateParsing: true,
		})
	}

	ngAfterViewInit(): void {
		this.ncTaskPlanGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.ncTaskCodesGridContainer, this.ncTaskPlanGridGenericName, this.ncTaskPlanGrid().getGridInstance());

		if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.activate();
            });
        } else {
            this.activate();
        }
        this.setEditorConfigForTaskPlan();
        this.setEditorConfigForResultText();
        this.setEditorConfigForTaskCodeSelect();
        this.setEditorConfigForTemplateSelect();
	}

    activate(): void {
        super.activate();
        this.ncDomainData.set(this.domain.ncData());
        this.ncPwAdmin = this.ncDomainData().ncPwadminObject;
        this.ncType = this.ncDomainData().ncTypeObject;
        this.ncRecord = this.ncDomainData().ncRecord;
		if(this.ncRecord.ncStatus == 'WCL'){
            this.ncPwAdmin.allowTaskPlanSequence = "F";
            this.ncPwAdmin.allowEditDescTaskPlan = "F";
            this.ncPwAdmin.allowEditDispTaskInstructions = "F";
            this.ncPwAdmin.allowEditDescTaskPlanTemp = "F";
        }
		if (!this.gridCanEdit() || ['WCA', 'WCL', 'CLS'].includes(this.ncRecord.ncStatus) || this.ncPwAdmin.allowTaskPlanSequence == "F") {
            this.addDeleteDisable.set(true);
            if(this.ncRecord.ncStatus != 'WCL' || !this.gridCanEdit()) {
                this.saveCancelDisable.set(true);
            }
        }
        if (this.ncPwAdmin.allowTaskPlanSequence == "F" || this.recordIsViewOnly()) {
            this.reSeqDisable.set(true);
        }
        this.letterList = [];
        for (var i = 0; i < this.ncDomainData().nclines.length; i++) {
            this.letterList.push({
                "letter": this.ncDomainData().nclines[i].ncLetter
            });
        }
        this.ncTaskPlanGridConfig.set(this.getTaskPlanGridConfig());
        this.initAttachmentBars();
        this.loadTaskPlanGrid(true);
        this.applyEditCapabilities();
        if (this.ncRecord && this.ncRecord.ncsn > 0) {
            //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
            this.checkRecordLockStatus(this.ncRecord.ncsn).then(data => {
                if (!this.objectIsEmpty(data)) {
                    if (data.message) {
						this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else if (data.isLocked && this.domain.lockedByOther()) {
                        if (data.lockedBy != this.userData.loginId) {
							this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    } else {
                       this.manageSubscription("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this, this.domain.topicSubscribers(), this.notificationService);
                    }
                }
            });
        }
        this.refreshMapsource();
        this.firstLoad.set(true);
    }

    clickOnTaskPlanOrResultText() {
        if (this.isRowUpdated()) {
            this.saveButtonClick();
        }
    }

    initAttachmentBars(): void {
        this.dispoTaskInsAttachSettings = {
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
        this.resultsAttachSettings = {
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
        this.ncTaskPlanCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.ncTaskTemplateCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "NC",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.dispoTaskInsAttachSettings);
        this.setupAttachBars(this.resultsAttachSettings);
        this.setupAttachBars(this.ncTaskPlanCodeAttachSettings);
        this.setupAttachBars(this.ncTaskTemplateCodeAttachSettings);
        this.taskPlanAttachmentBarComponents = [ this.taskInsAttachment(), this.resultsAttachment() ];
    }

    getTaskPlanGridConfig(): TipGridConfig<NcTaskPlanExtended> {
        const params: TaskPlanUtilParamsType<NcTaskPlanComponent> = {
			parentComponent: this,
			module: "NC",
			container: this.ncTaskPlanGridContainer,
			gridCanEdit: this.gridCanEdit(),
			columns: this.ncTaskPlanService.getTaskPlanGridColumns(this.lang(), this.ncPwAdmin,
                this.userData.loginId, this.ncRecord),
			taskPlanGridDataName: "ncTaskPlanGridData",
			taskPlanGridName: "ncTaskPlanGrid",
			gridHelper: this.ncTaskPlanGridHelper,
		}
		//Load default config for Task Plan Grid Component
		let gridConfig = TaskPlanUtil.getTaskPlanGridConfig<NcTaskPlanComponent, NcTaskPlanExtended>(params);
        gridConfig.rowDragging.allowReordering = this.gridCanEdit() && this.ncRecord.ncStatus !== 'WCL';

        gridConfig.onCellClick = (clickedCell) =>{
            if (clickedCell.columnIndex != 0) { //Exclude multi select checkbox
                clickedCell.component.selectRows(clickedCell.key, false);
                this.selectTask.set(true);
                this.rowData = clickedCell.key;
                GridHelper.addRemoveReadOnly(clickedCell, this.editableColumns, (data) => this.isTaskInspectionComplete(data));
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
				this.rowData = e.data;
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns,  (index, col) => {
                if (this.ncType.consolidateTaskPlan == 'T') {
                    if (col.dataField === 'ncLetter') {
                        col.lookup = {
                            "dataSource":  (options) => {
                                var dataSourceConfiguration = {
                                    "store": this.letterList
                                };
                                return dataSourceConfiguration;
                            },
                            "valueExpr":   'letter',
                            "displayExpr": 'letter'
                        };
                    }
                }
            });
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 || (keys.length == 1 && keys[0] == 0)) {
                e.component.selectRowsByIndexes([0]);
                this.rowData = e.component.getSelectedRowsData()[0];
            } else {
                let row: NcTaskPlanExtended = this.ncTaskPlanGridData().find(x => x.tpsn == keys[0].tpsn);
                if (!lodash.isEqual(row, keys[0]) || this.taskPlanTextChanged() || this.resultTextChanged()) {
                    e.component.selectRows([row], false);
                    this.taskPlanTextChanged.set(false);
                    this.resultTextChanged.set(false);
                }
            }

            let dataGrid = this.ncTaskPlanGrid().getGridInstance();
			if (dataGrid) {
				let filter = dataGrid.getCombinedFilter();
				let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
				this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);
				this.currentGridResults.set(this.mapSource.store() ? (this.mapSource.store() as any)._array : []);

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            this.currentGridResults.set(items);
							let currentRowIndex = -1;
							if (this.rowData) {
								currentRowIndex = this.currentGridResults().findIndex(taskPlan => taskPlan.ncTaskPlanPk == this.rowData.ncTaskPlanPk);
							}
							this.selectedRowIndex.set(currentRowIndex == -1 ? 0 : currentRowIndex);
                            if (!this.firstLoad()) {
								this.rowData = lodash.cloneDeep(this.currentGridResults()[this.selectedRowIndex()]);
                                dataGrid.selectRows([this.rowData], false);
								this.updateViews();
                            } else {
                                this.firstLoad.set(false);
                            }
                        });
                }
			}
        };
        gridConfig.onSelectionChanged = (e) => {

            let promise: Promise<void>;

            this.ncTaskPlanSelectedRowCount.set(e.selectedRowsData.length);

            this.islastSelectedTypeOpen = GridHelper.handleMutualExclusiveSelection(
                e,
                (row) => this.isTaskInspectionComplete(row),
                this.islastSelectedTypeOpen,
            );
            if(e.selectedRowsData.length > 0) {
                this.selectTask.set(true);
                this.gridKey = e.selectedRowsData[0];
            }

            if (e.currentDeselectedRowKeys[0] && (!this.oldRow || e.selectedRowsData[0].tpsn !== this.oldRow.tpsn)) {
                let currentDeselectedRowIndex = e.component.getRowIndexByKey( e.currentDeselectedRowKeys[0] );
                if (currentDeselectedRowIndex != -1) {
                    let deselectedRow = this.ncTaskPlanGridData()[currentDeselectedRowIndex];
                    this.oldRow = deselectedRow;
                    if (deselectedRow.isResultTextRevised == "T" || deselectedRow.isTaskPlanTextRevised == "T" || this.isRowUpdated()) {
                        promise = this.saveTaskPlans(true);
                    }
                }
            }
            if(!promise) {
                promise = Promise.resolve();
            }

            promise.then(() => {
                this.oldRow = null;
                setTimeout(() => {
                    this.updateViews();
                    let clickedRow = e.selectedRowsData[0];
                    let hasSkillz = clickedRow && !clickedRow.skillLevel;
                    if (clickedRow && clickedRow.skillLevel) {
                        if (this.skillLevels.indexOf(clickedRow.skillLevel) >= 0) {
                            hasSkillz = true;
                        }
                    }
                    if (hasSkillz && this.ncPwAdmin.allowTaskPlanWoSkill == '2') {
                    } else if ((!hasSkillz && this.ncPwAdmin.allowTaskPlanWoSkill == '1' && this.ncRecord.ncStatus == 'WCL') || (!hasSkillz && this.ncPwAdmin.allowTaskPlanWoSkill == '0')) {
                        if (this.selectTask() && clickedRow && clickedRow.skillLevel) { //mob 4/5/16 # 32249: Only show the message on row select in the grid and not during initial page load (constructor).
                            this.warningMessage = `This ${clickedRow.skillLevel} is not allowed. You have not been assigned the required Skill Level or the required Skill Level has expired.`;
                            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    }

                    if(clickedRow) {
                        this.setTaskInspectionCompleteViewOnlyValue(clickedRow);
                    }

                    this.instructionReadOnly.set(this.disableTextArea(true));
                    this.resultReadOnly.set(this.disableTextArea(false));
                    // Bug 2732505: push the freshly computed isViewOnly/attachmentGrp to the
                    // attachment bars (new reference) so the paperclip refreshes and re-applies the
                    // completed/security-restricted state when switching tasks/operations.
                    this.propagateAttachmentSettings();
                }, 0);
            });
        };
        gridConfig.onRowRemoved = (e) => {
            this.ncTaskPlanGrid().getGridInstance().saveEditData();
            this.saveTaskPlans(true);
        };
        gridConfig.onRowUpdated = (e) =>{
            if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                super.lockNc(this.ncRecord.ncsn);
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow' && e.row) {
                if (e.row.data && e.row.data.isEditable == false) {
                    e.editorOptions.readOnly = true;
                }
                e.editorOptions.onValueChanged = (args: any) => {
                    if(!isNullOrUndefined(e.dataField)) {
                        /* This (e.row.data[e.dataField] = args.value) line and e.setValue both lines are necessary:
                            1. This line ensures the value is assigned to the column correctly.
                            2. e.setValue value is assigned to the column and triggers setCellValue in the service class.
                            e.setValue sometimes fails to assign the value correctly, causing issues.
                            This hotfix is applied to all task plan components.
                            After R&D, ensure the proper solution is applied to all task plan components.*/
                        e.row.data[e.dataField] = args.value;
                        this.isRowUpdated.set(true);
                        e.row.data.isDateExtendedUpdated = e.dataField === "dateExtended" ? true : e.row.data.isDateExtendedUpdated;
                        e.setValue(args.value);
                    }
                };
            }
            e.editorOptions.onFocusIn = () => {
                if (e.editorName === 'dxTextBox' && this.isRowUpdated()) {
                    this.saveButtonClick();
                }
            };
        };

        gridConfig.onEditingStart = (e) =>{
            let editAccess = true;
            let clickedRow = e.data;
            let hasSkillz = clickedRow && !clickedRow.skillLevel;
            this.rowData = e.key;
            this.setTaskInspectionCompleteViewOnlyValue(e.data);

            if (clickedRow && clickedRow.skillLevel) {
                if (this.skillLevels.indexOf(clickedRow.skillLevel) >= 0) {
                    hasSkillz = true;
                }
            }
            if (this.ncPwAdmin.allowTaskPlanWoSkill == '2') {
            } else if ((!hasSkillz && this.ncPwAdmin.allowTaskPlanWoSkill == '1' && this.ncRecord.ncStatus == 'WCL') || (!hasSkillz && this.ncPwAdmin.allowTaskPlanWoSkill == '0')) {
                editAccess = false;
            }

            let isEditable = true;
            if (e.data.isEditable == false) {
                isEditable = false;
            }
            if((this.gridKey?.tpsn != clickedRow?.tpsn) && (this.taskPlanTextChanged() || this.resultTextChanged() || this.isRowUpdated())) {
                e.cancel = true;
            } else if(!isEditable || !editAccess) {
                e.cancel = true;
            } else {
                if (this.checkNcInWaitingStatus(this.ncRecord.ncStatus) && !this.recordIsViewOnly() && isEditable) {
                    if (e.column.dataField === 'inspectComplete' && e.data.inspectCompleteIsEditable) {
                        e.cancel = this.checkInspectionCompleteViewOnly(e.data);
                    } else if (e.column.dataField === 'taskComplete' && e.data.taskCompleteIsEditable) {
                        e.cancel = this.checkTaskCompleteViewOnly(e.data);
                    } else if (e.column.dataField === 'ncLetter') {
                        e.cancel = (this.ncType.consolidateTaskPlan != 'T');
                    } else if ((this.ncRecord.ncStatus != 'WCL' || (this.ncPwAdmin.allowEditDescTaskPlanTemp == 'T'))) {
                        e.cancel = false;
                    }

                    if(e.component.getSelectedRowsData() && e.component.getSelectedRowsData().length > 0
                        && this.isTaskInspectionComplete(e.component.getSelectedRowsData()[0])) {
                        if(!(e.column.dataField === 'inspectComplete' || e.column.dataField === 'taskComplete')) {
                            e.cancel = true;
                        }
                    }
                }
            }
        };
        gridConfig.onCellPrepared = (e) =>{
            if (e.rowType == "data") {
                if (e.column.dataField === 'inspectComplete') {
                    if (e.data.taskPlanType.toLowerCase() == "i" || e.data.taskPlanType.toLowerCase() == "b") {
                        if (e.data.inspectCompleteIsEditable) {
                            e.cellElement.classList.add('ge-blue-background');
                        }
                    } else {
                        e.cellElement.innerHTML = '';
                    }
                } else if (e.column.dataField === 'taskComplete') {
                    if (e.data.taskPlanType.toLowerCase() == "t" || e.data.taskPlanType.toLowerCase() == "b") {
                        if (e.data.taskCompleteIsEditable) {
                            e.cellElement.classList.add('ge-blue-background');
                        }
                    } else {
                        e.cellElement.innerHTML = '';
                    }
                } else if (e.column.dataField === 'ncLetter') {
                    e.cellElement.classList.add('tip-blue-background');
                }
                this.editableColumns = GridHelper.getEditableColumns(params.columns);
                GridHelper.addRemoveReadOnly(e, this.editableColumns, (data) => this.isTaskInspectionComplete(data));
                let currentSelectedRows = GridHelper.getSelectedRowsData<NcTaskPlanExtended>(this.ncTaskPlanGrid());
                GridHelper.disableCheckboxes(
                    e,
                    currentSelectedRows,
                    (row) => this.isTaskInspectionComplete(row)
                );
            }
        };
        gridConfig.onRowPrepared = (e) => {
            if (e.rowType != 'data') {
                return;
            }
        };

        gridConfig.onFocusedCellChanged = (e) => {
            if ( this.isRowUpdated() && (e.column.dataField === 'assignTo' && !(e.row.data.taskComplete === 'T' && this.ncType.reqAssignBeforeComplete != "N")
                || e.column.dataField === 'taskSequence')) {
                 this.saveButtonClick();
            }
         };

        gridConfig.onKeyDown = (e) => {
            if (this.isRowUpdated() && (e.event.key == 'Enter' || e.event.key == 'Tab')) {
                e.handled = true;
                this.saveButtonClick();
            }
        };

        return gridConfig;
    }

    loadTaskPlanGrid(isSortGridData: boolean = false): void {
        let ncLettersList: string[];
        let lineNumbers: number[];
        if (this.ncType.consolidateTaskPlan == 'T') {
            ncLettersList = null;
            lineNumbers = null;
        } else if (this.ncType.applyTaskPlanToEntireNc == 'T') {
            if (this.ncRecord.ncStatus == 'NEW' || this.ncRecord.ncStatus == 'WPD' || this.ncRecord.ncStatus == 'SPR' || (this.ncType.activateDis == 'F' && (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS'))) {
                ncLettersList = [ this.currentLetter, this.ncDomainData().nclines[0].ncLetter ],
                lineNumbers = [ this.lineNumber, 1 ];
            } else if (this.ncRecord.ncStatus == 'WD' || (this.ncType.activateDis == 'T' && (this.ncRecord.ncStatus == 'WCL' || this.ncRecord.ncStatus == 'CLS'))) {
                ncLettersList = [ this.currentLetter, this.ncDomainData().nclinesD[0].ncLetter ];
                lineNumbers = [ this.lineNumber, this.ncDomainData().nclinesD[0].lineNumber ];
            }
        } else {
            ncLettersList = [this.currentLetter];
            lineNumbers =  [this.lineNumber];
        }
        let params: NonconformanceTaskLoadRequestDTO = {
            "businessUnit":       this.userData.businessUnit,
            "masterBusinessUnit": this.userData.masterBusinessUnit,
            "loginId":            this.userData.loginId,
            "ncsn":               this.ncRecord.ncsn,
            "lineNumber":         lineNumbers,
            "fromSQM":            "SQM",
            "ncLetterList":       ncLettersList //Don't send anything if tasks are consolidated into one letter
        };
        this.ncTaskPlanService.ncTaskPlanGridData(params).subscribe(result => {
            let message = result.message;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let dataList: NcTaskPlanExtended[] = [];
                for (let i = 0; i < result.taskPlanData.length; i++) {
                    let taskPlan: NcTaskPlanExtended =  result.taskPlanData[i];
                    taskPlan.taskCompleteIsEditable = this.isTaskCompleteEditable(taskPlan.taskPlanType);
                    taskPlan.inspectCompleteIsEditable = this.isInspectionCompleteEditable(taskPlan.taskPlanType);
                    dataList.push(taskPlan)
                }
                // convert to Boolean from String
                this.ncTaskPlanGridData.set(this.decideRowEditOrNot(dataList, isSortGridData));
                this.ncTaskPlanListBeforeSendingEmail = lodash.cloneDeep(this.ncTaskPlanGridData());
                this.skillLevels = result.skillLevels;
                this.resetRevisionFlag();
                this.taskPlanGridDataCopy.set(lodash.cloneDeep(this.ncTaskPlanGridData()));
                this.refreshMapsource();
                this.updateViews();
            }
        });
    }

    isTaskCompleteEditable(taskPlanType: string): boolean {
        if (this.checkNcInWaitingStatus(this.ncRecord.ncStatus)) {
            switch (taskPlanType.toLowerCase()) {
                case 't':
                    return true;
                case 'i':
                    return false;
                case 'b':
                    return true;
                default:
                    // TODO: Fix hlog usage - $log.error('isTaskCompleteEditable - invalid case: ', taskPlanType);
                    return false;
            }
        } else {
            return false;
        }
    }
    isInspectionCompleteEditable(taskPlanType: string): boolean {
        if (this.checkNcInWaitingStatus(this.ncRecord.ncStatus)) {
            switch (taskPlanType.toLowerCase()) {
                case 't':
                    return false;
                case 'i':
                    return true;
                case 'b':
                    return true;
                default:
                    // TODO: Fix hlog usage - $log.error('isInspectionCompleteEditable - invalid case: ', taskPlanType);
                    return false;
            }
        } else {
            return false;
        }
    }

    checkNcInWaitingStatus(status: string): boolean {
        return ['wpd', 'wd', 'wca', 'wcl'].includes(lodash.lowerCase(status));
    }

    updateViews(): void {
        let row = this.getSelectedRow();
        if (row) {
            this.rowData = row;
            this.updateMemoText(row);
            this.dispoTaskInsAttachSettings.attachmentGrp = row.attachGrpTaskPlan;
            this.resultsAttachSettings.attachmentGrp = row.attachGrpResult;
            this.selectedRowIndex.set(this.ncTaskPlanGrid().getGridInstance().getRowIndexByKey(row));
        }
        if (isNullOrEmpty(this.ncTaskPlanGridData())) {
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            this.resultsAttachSettings.isViewOnly = true;
        }
        this.propagateAttachmentSettings();
    }

    // Bug 2732505: The Disposition Task Instructions / Results attachment bars are signal-input +
    // OnPush components that only re-evaluate (refresh content and re-apply the view-only state that
    // disables the paperclip) when they receive a NEW settings object reference. This screen updates
    // those settings (attachmentGrp / isViewOnly) by mutating the existing objects in place when the
    // user switches tasks/operations or a task completes, so the changes never reach the bars - the
    // attachments don't refresh and the paperclip stays enabled even when the task is complete or the
    // security role should restrict it. Reassigning fresh references forces the bars to re-evaluate.
    // (Safe to call repeatedly: the bar only re-loads from the server when attachmentGrp changes.)
    private propagateAttachmentSettings(): void {
        this.dispoTaskInsAttachSettings = { ...this.dispoTaskInsAttachSettings };
        this.resultsAttachSettings = { ...this.resultsAttachSettings };
    }

    saveButtonClick(isSaveButtonClicked: boolean = false): void {
        if (!this.recordIsViewOnly()) {
            this.performActionBasedOnSetup.set(true);
            let dataGrid = this.ncTaskPlanGrid().getGridInstance();
            dataGrid.saveEditData().then(() => {
                this.saveTaskPlans(false, false, false, false, false, false, isSaveButtonClicked).then(() => {
                    if (this.validFail() == false) {
                        if (this.ncRecord.ncStatus == 'CLS') {
                            let params = {
                                "ncsn":     this.ncRecord.ncsn,
                                "ncNumber": this.ncRecord.ncnumber
                            };
                            this.ncTaskPlanService.getNcData(params).subscribe(result =>{
                                this.domain.setNcData(result);
                                this.updateWithNcRecord(result.ncRecord);
                            });
                        }
                    }
                });
            });
        }
    }

    closeAndNavBack() {
		if (this.isRowUpdated()) {
			this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
		} else {
            if (this.ncRecord.ncStatus == 'CLS') {
                let params = {
                    "currentNumber": this.currentNumber
                };
                super.navigateToPage('ncclosure', params);
            } else {
                if (this.fromState == "/app/nonconformance/ncclosure") {
                    let params = {
                        "currentNumber":     this.currentNumber,
                        "validationMessage": this.validationMessage() ? this.validationMessage() : null
                    };
                    super.navigateToPage('ncclosure', params);
                } else {
                    let params = {
                        "currentNumber": this.currentNumber,
                    };
                    this.navigate([this.fromState], params);
                }
            }

		}
	}

    cancelAndNavBack(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.taskPlanAttachmentBarComponents).then(() => {
            this.isRowUpdated.set(false);
            this.navigate([this.fromState], {});
        });
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        setTimeout(() => {
            this.recordIsViewOnly.set(true);
            this.addDeleteDisable.set(true);
            this.saveCancelDisable.set(true);
            this.gridCanEdit.set(false);
            this.instructionReadOnly.set(true);
            this.resultReadOnly.set(true);
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            this.resultsAttachSettings.isViewOnly = true;
            this.ncTaskPlanCodeAttachSettings.isViewOnly = true;
            this.ncTaskTemplateCodeAttachSettings.isViewOnly = true;
            // Bug 2732505: push the view-only state to the attachment bars (new reference) so the
            // paperclip is actually disabled when the screen is set read-only.
            this.propagateAttachmentSettings();
        });
    }

    updateMemoText(rowData: NcTaskPlanExtended): void {
        if (!(rowData.isTaskPlanTextRevised == 'T')) {
            let taskPlanTextReqDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.taskPlanMtsnInProgress = rowData.taskPlanMtsn;
            if (taskPlanTextReqDto.mtsn != null && taskPlanTextReqDto.mtsn != 0) {
                this.ncTaskPlanService.getMemoText(taskPlanTextReqDto)
                    .then(data => {
                        if (this.taskPlanMtsnInProgress == rowData.taskPlanMtsn) {//Update only if that was last requested
                            this.taskPlanText.set(data.text);
                        }
                    });
            } else {
                this.taskPlanText.set('');
            }
        } else {
            this.taskPlanText.set(rowData.taskPlanText);
        }
        if (!(rowData.isResultTextRevised == 'T')) {
            let resultTextReqDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.resultMtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.resultMtsnInProgress = rowData.resultMtsn;
            if (resultTextReqDto.mtsn != null && resultTextReqDto.mtsn != 0) {
                this.ncTaskPlanService.getMemoText(resultTextReqDto)
                    .then(data => {
                        if (this.resultMtsnInProgress == rowData.resultMtsn) {//Update only if that was last requested
                            this.resultsText.set(data.text);
                        }
                    });
            } else {
                this.resultsText.set('');
            }
        } else {
            this.resultsText.set(rowData.resultsText);
        }
    }

    validateTaskPlans (continueWithoutResultComment: boolean = false,
        continueWithoutAssignTo: boolean = false, skipDateActionDueValidation: boolean = false) {
		let dateActionDueRequiredButEmptyForTasks = "";
			
        for (let i = 0; i < this.ncTaskPlanGridData().length; i++) {
            if(this.oldRow && !this.areSimilarTaskPlan(this.oldRow, this.ncTaskPlanGridData()[i])) {
                continue;
            }

            if (this.ncTaskPlanGridData()[i].taskComplete == true || this.ncTaskPlanGridData()[i].taskComplete == 'T') {
                this.ncTaskPlanGridData()[i].taskComplete = 'T';
                this.ncTaskPlanGridData()[i].isTaskCompleting = true;
            } else {
                this.ncTaskPlanGridData()[i].taskComplete = 'F';
                this.ncTaskPlanGridData()[i].dateCompleted = null;
                this.ncTaskPlanGridData()[i].isTaskCompleting = false;
                if (this.ncTaskPlanGridData()[i].dateCompleted) {
                    this.ncTaskPlanGridData()[i].isTaskReopening = true;
                }
            }
            if (this.ncTaskPlanGridData()[i].inspectComplete == true || this.ncTaskPlanGridData()[i].inspectComplete == 'T') {
                this.ncTaskPlanGridData()[i].inspectComplete = 'T';
            } else {
                this.ncTaskPlanGridData()[i].inspectComplete = 'F';
                this.ncTaskPlanGridData()[i].dateInspected = null;
            }
            if (!continueWithoutAssignTo && !this.ncTaskPlanGridData()[i].assignTo && this.ncType.reqAssignBeforeComplete != "N") {
                if ((this.ncTaskPlanGridData()[i].taskComplete == true || this.ncTaskPlanGridData()[i].taskComplete == 'T')) {
                    if (this.ncType.reqAssignBeforeComplete == "M" && !continueWithoutAssignTo) {
                        this.warningMessage = this.lang().TASKS_NOT_ASSIGNED_TO_WARN;
                        this.showWarningEmptyAssignToOrComment(this.lang().TASKS_NOT_ASSIGNED_TO_WARN, continueWithoutResultComment, true);
                    } else if (this.ncType.reqAssignBeforeComplete == "P") {
                        this.tipSharedService.messageDialogBoxService.show(this.lang().PLEASE_ASSIGN_THE_BEFORE_COMPLETING, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.validFail.set(true);
                        this.ncTaskPlanGridData()[i].taskComplete = 'F';
                        this.ncTaskPlanGridData()[i].isTaskCompleting = false;
                        this.ncTaskPlanGridData()[i].dateCompleted = null;
                    }
                }
            }
            if (!continueWithoutResultComment && (isNullOrEmpty(this.ncTaskPlanGridData()[i].resultMtsn) && isNullOrEmpty(this.ncTaskPlanGridData()[i].resultsText)) && this.ncType.mustEnterTaskResults != "N") {
                if ((this.ncTaskPlanGridData()[i].inspectComplete == true || this.ncTaskPlanGridData()[i].inspectComplete == 'T') || (this.ncTaskPlanGridData()[i].taskComplete == true || this.ncTaskPlanGridData()[i].taskComplete == 'T')) {
                    if (this.ncType.mustEnterTaskResults == "M" && !continueWithoutResultComment) {
                        this.validFail.set(true);
                        this.showWarningEmptyAssignToOrComment(this.lang().RESULT_COMMENT_BLANK, true, continueWithoutAssignTo);
                    } else if (this.ncType.mustEnterTaskResults == "P") {
                        this.warningMessage = this.lang().ENTER_TASK_CODE + " " + this.ncTaskPlanGridData()[i].taskCode + " " + this.lang().W_TASKSEQ + this.ncTaskPlanGridData()[i].taskSequence;
                        this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.validFail.set(true);
                        this.ncTaskPlanGridData()[i].taskComplete = 'F';
                        this.ncTaskPlanGridData()[i].isTaskCompleting = false;
                        this.ncTaskPlanGridData()[i].dateCompleted = null;
                    }
                }
            }
            if (((this.ncRecord.ncStatus == 'WD' && this.ncType.validateAssignedToDueDateWd == 'T') ||
                 (this.ncRecord.ncStatus == 'WCL' && this.ncType.validateAssignedToDueDateWcl == 'T')) &&
                this.ncTaskPlanGridData()[i].assignTo && !this.ncTaskPlanGridData()[i].dateActionDue && !skipDateActionDueValidation) {
                dateActionDueRequiredButEmptyForTasks += "\n" + this.ncTaskPlanGridData()[i].taskCode + " " + this.lang()?.W_TASKSEQ + " " + this.ncTaskPlanGridData()[i].taskSequence;
				this.ncTaskPlanGrid().refocusGridRow(this.ncTaskPlanGridData()[i]);
                this.validFail.set(true);
                if (this.ncTaskPlanGridData()[i].taskComplete == true || this.ncTaskPlanGridData()[i].taskComplete == 'T') {
                    this.ncTaskPlanGridData()[i].taskComplete = 'F';
                    this.ncTaskPlanGridData()[i].isTaskCompleting = false;
                }
            }
            if (this.ncTaskPlanGridData()[i].dateExtended && this.ncTaskPlanGridData()[i].dateActionDue) {
                let dateExtended = frmtDateToDate(lodash.clone(this.ncTaskPlanGridData()[i].dateExtended));
                let dateActionDue = frmtDateToDate(lodash.clone(this.ncTaskPlanGridData()[i].dateActionDue));
                if (dateExtended < dateActionDue) {
                    this.warningMessage = this.lang().DATE_EXTENDED_LOWER_THAN_DATE_ACTION_DUE + " " + this.ncTaskPlanGridData()[i].taskCode + " " + this.lang().W_TASKSEQ + " " + this.ncTaskPlanGridData()[i].taskSequence;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.validFail.set(true);
					this.ncTaskPlanGrid().refocusGridRow(this.ncTaskPlanGridData()[i]);
                }
            }
            /**Check if object is date type
                 * If we modify date in grid, it change string into yyyy/mm/dd format instead of mm/dd/yyyy
                * So we need to convert date yyyy/mm/dd string into date object then convert that date object into mm/dd/yyyy string.
                */
            this.ncTaskPlanGridData()[i].dateExtended = this.ncTaskPlanGridData()[i].dateExtended ? dateToFrmtDate(new Date(this.ncTaskPlanGridData()[i].dateExtended)) : null;
            this.ncTaskPlanGridData()[i].dateActionDue = this.ncTaskPlanGridData()[i].dateActionDue ? dateToFrmtDate(new Date(this.ncTaskPlanGridData()[i].dateActionDue)) : null;
        }

		if (!isNullOrEmptyString(dateActionDueRequiredButEmptyForTasks) && this.validFail()) {
			this.warningMessage = this.getVariMessage('TASKS_REQ_DATE_ACTION_DUE') + dateActionDueRequiredButEmptyForTasks;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
		}
    }

    dateExtendedValidation () {
    let isDateExtendedUpdated = false;
    let index = -1;
    for (let i = 0;i < this.ncTaskPlanGridData().length;i++) {
        if (isNullOrUndefined(this.ncTaskPlanGridData()[i].ncTaskPlanPk)) {
            if (this.ncTaskPlanGridData()[i].dateExtended && !!this.ncTaskPlanGridData()[i].isDateExtendedUpdated) {
                isDateExtendedUpdated = true;
                index = i;
            }
        } else {
            let ncTaskPlanPk = this.ncTaskPlanGridData()[i].ncTaskPlanPk;
            index = this.taskPlanGridDataCopy().findIndex(taskPlan => taskPlan.ncTaskPlanPk == ncTaskPlanPk);
            if (index == -1 || !this.ncTaskPlanGridData()[i].isDateExtendedUpdated) {
                continue;
            }
            let dateExtendedValue = this.taskPlanGridDataCopy()[index].dateExtended ? dateToFrmtDate(new Date(this.taskPlanGridDataCopy()[index].dateExtended)) : null;
            let updatedDateExtendedValue = this.ncTaskPlanGridData()[i].dateExtended ? dateToFrmtDate(new Date(this.ncTaskPlanGridData()[i].dateExtended)) : null;
            if (updatedDateExtendedValue && (dateExtendedValue != updatedDateExtendedValue)) {
                isDateExtendedUpdated = true;
                break;
            }
        }
    }
    if (isDateExtendedUpdated) {
        this.dateExtendedRecordIndex.set(index);

        this.taskPlanCommonComponent.loadComponent().then((element) => {
            element.showReasonDateExtendedCommentModal();
        });

        return false;
    }
    return true;
    }

    reasonDateExtendedModalClosed({ okClicked, reason }: ReasonDateExtendedModalClosedEvent) {
        if (okClicked) {
            this.ncTaskPlanGridData()[this.dateExtendedRecordIndex()].reasonDateExtended = reason;
            this.ncTaskPlanGridData()[this.dateExtendedRecordIndex()].isDateExtendedUpdated = false;
            this.saveTaskPlans(this.hideLoadPanel(), this.cleanUp(), false, false, false, true, this.isSaveButtonClicked());
        }
    }

    saveTaskPlans (hideLoadPanel: boolean = false, cleanup: boolean = false, continueWithoutResultComment: boolean = false,
            continueWithoutAssignTo: boolean = false, skipDateActionDueValidation: boolean = false, 
            isFromDateExtension: boolean = false, isSaveButtonClicked: boolean = false): Promise<void> {
        this.validFail.set(false);
        this.hideLoadPanel.set(hideLoadPanel);
        this.cleanUp.set(cleanup);
        this.isSaveButtonClicked.set(isSaveButtonClicked);

        if (!isFromDateExtension) {
            this.validateTaskPlans(continueWithoutResultComment, continueWithoutAssignTo, skipDateActionDueValidation);
        }
        if (this.validFail()) {
        return Promise.resolve();
        } else if (this.ncType.requireCommentOnDateExtended == 'T' && !this.dateExtendedValidation()) {
        return Promise.resolve();
        }

        let ncLettersList;
        let lineNumbers;
        if (this.ncType.consolidateTaskPlan == 'T') {
            ncLettersList = null;
            lineNumbers = null;
        } else if (this.ncType.applyTaskPlanToEntireNc == 'T') {
            if (this.isDiscrepencyTabStatus(this.ncRecord.ncStatus) || (this.ncType.activateDis == 'F' && this.isClosureTabStatus(this.ncRecord.ncStatus))) {
                ncLettersList = [ this.currentLetter, this.ncDomainData().nclines[0].ncLetter ];
                lineNumbers = [ this.lineNumber, 1 ];
            } else if (this.ncRecord.ncStatus == 'WD' || (this.ncType.activateDis == 'T' && this.isClosureTabStatus(this.ncRecord.ncStatus))) {
                ncLettersList = [ this.currentLetter, this.ncDomainData().nclinesD[0].ncLetter ];
                lineNumbers = [ this.lineNumber, this.ncDomainData().nclinesD[0].lineNumber ];
            }
        } else {
            ncLettersList = [ this.currentLetter ];
            lineNumbers = [ this.lineNumber ];
        }
        
        if(isSaveButtonClicked) {
            this.sendNcTaskPlanAssigneeEmail();
        }

        return TipAttachmentBarComponent.saveAttachmentBars(this.taskPlanAttachmentBarComponents).then(() => {
            this.convertDateToStringBeforeSave();
			
			this.ncTaskPlanGridData().forEach(task => {
				task.tpsn = task.tpsn < 0 ? 0 : task.tpsn;
			});

            let request: NcTaskPlanUpdateDTO = {
                "businessUnit":              this.userData.businessUnit,
                "ncsn":                      this.ncRecord.ncsn,
                "loginId":                   this.userData.loginId,
                "ncTaskPlans":               this.ncTaskPlanGridData(),
                "letters":                   ncLettersList,
                "lineNumbers":               lineNumbers,
                "performActionBasedOnSetup": this.performActionBasedOnSetup()
            };
            if (cleanup) {
                super.saveAndCleanup(request, cleanup);
            } else {
                return firstValueFrom(this.ncTaskPlanService.saveNcTaskPlans(request, hideLoadPanel)).then(data => {
                    let taskPlanList: NcTaskPlanExtended[] = [];
                    for (let i = 0; i < data.ncTaskPlans.length; i++) {
                        let taskPlan: NcTaskPlanExtended =  data.ncTaskPlans[i];
                        taskPlan.taskCompleteIsEditable = this.isTaskCompleteEditable(taskPlan.taskPlanType);
                        taskPlan.inspectCompleteIsEditable = this.isInspectionCompleteEditable(taskPlan.taskPlanType);
                        taskPlanList.push(taskPlan);
                    }
                    let message = data.message;
                    this.skipDateActionDueValidation.set(false);
                    if (message && message != "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.ncRecord = data.ncRecord;
                        this.unlockNc(this.ncRecord.ncsn);
                        this.ncDomainData.update(d => ({...d, ncRecord: data.ncRecord}));
                        this.domain.ncData.set(this.ncDomainData());
                        this.updateWithNcRecord(this.ncRecord);
                        if (this.ncRecord.ncStatus == 'CLS') {
                            this.recordIsViewOnly.set(true);
                            this.addDeleteDisable.set(true);
                            this.saveCancelDisable.set(true);
                            this.reSeqDisable.set(true);
                            super.setHeaderInfo(this.ncRecord);
                        }
                        this.ncTaskPlanGridData.set(this.decideRowEditOrNot(data.ncTaskPlans, isSaveButtonClicked));
                        this.refreshMapsource();
                        this.resetRevisionFlag();
                        this.updateDmWhereUsedList();
                        this.taskPlanGridDataCopy.set(lodash.cloneDeep(this.ncTaskPlanGridData()));
                        this.updateViews();
                        this.fillMemoText();
                        this.isRowUpdated.set(false);
                        if (message == "DISPOSITION_PREVENT_CLOSURE_ON_WCL") {
                            this.validationMessage.set(message);
                        }
                    }
                });
            }
        });
    }

    isDiscrepencyTabStatus(status: string): boolean {
        return status == 'NEW' || status == 'WPD' || status == 'SPR';
    }

    isClosureTabStatus(status: string): boolean {
        return status == 'WCL' || status == 'CLS';
    }

    decideRowEditOrNot(ncTaskPlans: NcTaskPlanExtended[], isSortGridData: boolean = false): NcTaskPlanExtended[] {
        if (this.ncPwAdmin.allowTaskEditOutOfSeq == 'F' && ncTaskPlans) {
            this.sortTaskPlansBySequence(ncTaskPlans, isSortGridData);
            let priorTasksCompleted = true; //First task always will be editable
            for (let i = 0; i < ncTaskPlans.length; i++) {
                //Pwadmin parameter will take precedence over preventPriorTaskEditSeq parameter of task code
                if (priorTasksCompleted) {
                        ncTaskPlans[i].isEditable = true;
                } else {
                    ncTaskPlans[i].isEditable = false;
                }

                priorTasksCompleted = false; //Prepare for next iteration
                if (ncTaskPlans[i].taskPlanType.toLowerCase() == 'b' && ncTaskPlans[i].taskComplete == 'T' && ncTaskPlans[i].inspectComplete == 'T') {
                    priorTasksCompleted = true;
                } else if (ncTaskPlans[i].taskPlanType.toLowerCase() == 't' && ncTaskPlans[i].taskComplete == 'T') {
                    priorTasksCompleted = true;
                } else if (ncTaskPlans[i].taskPlanType.toLowerCase() == 'i' && ncTaskPlans[i].inspectComplete == 'T') {
                    priorTasksCompleted = true;
                }
            }
        }else if (this.ncPwAdmin.allowTaskEditOutOfSeq == 'T' && ncTaskPlans) {
            this.sortTaskPlansBySequence(ncTaskPlans, isSortGridData);
            let priorTasksCompleted = true;

            for (let i = 0; i < ncTaskPlans.length; i++) {

            if (ncTaskPlans[i].preventPriorTaskEditSeq == 'B' || (ncTaskPlans[i].preventPriorTaskEditSeq == 'D' && this.ncRecord.ncStatus == 'WD') || (ncTaskPlans[i].preventPriorTaskEditSeq == 'W' && this.ncRecord.ncStatus == 'WCL')) {
                if (priorTasksCompleted) {
                        ncTaskPlans[i].isEditable = true;
                } else {
                    ncTaskPlans[i].isEditable = false;
                }
            }else{
                ncTaskPlans[i].isEditable = true;
            }

                priorTasksCompleted = false; //Prepare for next iteration
                if (ncTaskPlans[i].taskPlanType.toLowerCase() == 'b' && ncTaskPlans[i].taskComplete == 'T' && ncTaskPlans[i].inspectComplete == 'T') {
                    priorTasksCompleted = true;
                } else if (ncTaskPlans[i].taskPlanType.toLowerCase() == 't' && ncTaskPlans[i].taskComplete == 'T') {
                    priorTasksCompleted = true;
                } else if (ncTaskPlans[i].taskPlanType.toLowerCase() == 'i' && ncTaskPlans[i].inspectComplete == 'T') {
                    priorTasksCompleted = true;
                }
            }
        }
        return ncTaskPlans;
    }

    sortTaskPlansBySequence(ncTaskPlans: NcTaskPlanExtended[], isSortGridData: boolean = false): void {
        if(isSortGridData) {
            ncTaskPlans.sort((a, b) => {
                if (a.taskSequence < b.taskSequence) {
                    return -1;
                }
                if (a.taskSequence > b.taskSequence) {
                    return 1;
                }
                return 0;
            });
        }
    }

    updateTaskPlanText(): void {
        if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
            this.lockNc(this.ncRecord.ncsn);
        }
        let row = this.getSelectedRow();
        if (row != null) {
            this.taskPlanTextChanged.set(true);
            row.isTaskPlanTextRevised = 'T';
            row.taskPlanText = lodash.cloneDeep(this.taskPlanText());
            this.isRowUpdated.set(true);
        }
    }

    updateResultText(): void {
        if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
            this.lockNc(this.ncRecord.ncsn);
        }
        let row = this.getSelectedRow();
        if (row != null) {
            this.resultTextChanged.set(true);
            row.isResultTextRevised = 'T';
            row.resultsText = lodash.cloneDeep(this.resultsText());
            this.isRowUpdated.set(true);
        }
    }

    fillMemoText(): void {
        let row = this.getSelectedRow();
        if (row != null) {
            row.taskPlanText = this.taskPlanText();
            row.resultsText = this.resultsText();
        }
    }

    resetRevisionFlag(): void {
        for (var i = 0; i < this.ncTaskPlanGridData().length; i++) {
            this.ncTaskPlanGridData()[i].isTaskPlanTextRevised = 'F';
            this.ncTaskPlanGridData()[i].isResultTextRevised = 'F';
        }
        this.ncTaskPlanGridData.set([...this.ncTaskPlanGridData()]);
    }

    saveTaskPlanAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        let row = this.getSelectedRow();
        if (this.oldRow) {
            row = this.oldRow;
        }
        if (row != null) {
            if (attachmentGrp != row.attachGrpTaskPlan) {
                row.attachGrpTaskPlan = attachmentGrp;
                this.isRowUpdated.set(true);
                if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                    super.lockNc(this.ncRecord.ncsn);
                }
            }
        }
    }

    saveResultAttachments(attachmentGrp: TipAttachmentBarSaveAttachmentGrpEvent): void {
        let row = this.getSelectedRow();
        if (this.oldRow) {
            row = this.oldRow;
        }
        if (row != null) {
            if (attachmentGrp != row.attachGrpResult) {
                row.attachGrpResult = attachmentGrp;
                this.isRowUpdated.set(true);
                if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                    super.lockNc(this.ncRecord.ncsn);
                }
            }
        }
    }

    getSelectedRow(): NcTaskPlanExtended {
        if (this.ncTaskPlanGrid().getGridInstance()) {
            let rows: NcTaskPlanExtended[] = this.ncTaskPlanGrid().getGridInstance().getSelectedRowsData();
            return rows[0];
        } else {
            return null;
        }
    }

    applyEditCapabilities(): void {
        if (this.ncRecord.ncStatus === 'WCA') {
            this.canCompleteReopen.set(false);
            this.canAddResultsComments = false;
            this.resultsAttachSettings.isViewOnly = true;
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            // Bug 2732505: new reference so the attachment bars re-apply the view-only state.
            this.propagateAttachmentSettings();
        }
    }

    deleteTasks(): void {
        if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
            super.lockNc(this.ncRecord.ncsn);
        }
        let dataGrid = this.ncTaskPlanGrid().getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        for (let dataIndex = 0; dataIndex < selectedRows.length; dataIndex++) {
            let selectedRowIndex = this.ncTaskPlanGridData().indexOf(selectedRows[dataIndex]);
            this.ncTaskPlanGridData().splice(selectedRowIndex, 1);
        }
        this.resequenceAllTasks();
        this.saveTaskPlans(true);
    }

    insertTaskByNcTaskCodes(): void {
        if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
            super.lockNc(this.ncRecord.ncsn);
        }
        let dataGrid = this.ncTaskCodesGrid().getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        let lastSequence = this.findLastSequenceNumber();
        let selectedRowsCopy = lodash.cloneDeep(selectedRows);
        this.updateAttachmentAndMemoText(selectedRowsCopy, lastSequence);
    }

    insertTasksUsingTemplate(): void {
        if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
            super.lockNc(this.ncRecord.ncsn);
        }
        hideModal('#taskPlanTemplateSelect');
        let lastSequence = 0;
        let selectedRowsCopy = lodash.cloneDeep(this.taskPlanTemplateLower());
        this.updateAttachmentAndMemoText(selectedRowsCopy, lastSequence);
    }

    insertTask(selectedRows: NcTaskPlanTemplateLower[], lastSequence: number): void {
        if (!selectedRows) {
            return;
        }

		this.isRowUpdated.set(true);

        // Determine insertion position - same pattern as deleteTasks()
        let selectedRow = this.getSelectedRow();
        let insertionIndex = this.ncTaskPlanGridData().length; // Default: append at end
        
        if (selectedRow) {
            let selectedIndex = this.ncTaskPlanGridData().indexOf(selectedRow);
            if (selectedIndex >= 0) {
                insertionIndex = selectedIndex + 1; // Insert after selected row
            }
        }

        for (var i = 0; i < selectedRows.length; i++) {
            // Calculate the task sequence - temporary value, will be renumbered after insertion
            let taskSequence;
            if (lastSequence == 0) {
                // For templates, use the template's sequence; for task codes, start from 1
                taskSequence = selectedRows[i].taskSequence || (i + 1);
            } else {
                // Temporary sequence - will be renumbered to maintain proper order
                taskSequence = lastSequence + i + 1;
            }
            
            let taskObject = {
                "index":                   0,
                "assignTo":                selectedRows[i].assignTo ? selectedRows[i].assignTo : null,
                "attachGrpTaskPlan":       selectedRows[i].attachGrpTaskPlan,
                "attachGrpResult":         0,
                "businessUnit":            this.userData.businessUnit,
                "completedBy":             null,
                "dateActionDue":           null,
                "dateCompleted":           null,
                "dateExtended":            null,
                "dateInspected":           null,
                "dateModified":            null,
                "escsn":                   null,
                "extendedBy":              null,
                "inspectedBy":             null,
                "inspectComplete":         "F",
                "inspectCompleteBool":     false,
                "isResultTextRevised":     "F",
                "isTaskPlanTextRevised":   selectedRows[i].ncTaskCodeText ? "T" : "F",
                "lastEscLoginid":          null,
                "lineNumber":              this.lineNumber ? this.lineNumber : 1,
                "ncsn":                    this.ncRecord.ncsn,
                "ncLetter":                this.currentLetter ? this.currentLetter : 'A',
                "ncLetterOrd":             0,
                "nextEscDate":             null,
                "parentTpsn":              0,
                "predecessorId":           0,
                "resultMtsn":              0,
                "revision":                1,
                "skillLevel":              selectedRows[i].skillLevel,
                "taskCode":                selectedRows[i].taskCode,
                "taskComplete":            "F",
                "taskCompleteBool":        false,
                "taskDesc":                selectedRows[i].taskDesc,
                "taskId":                  1,
                "taskPlanMtsn":            0,
                "taskSequence":            taskSequence,
                "tpsn":                    this.domain.getTemporaryTpsn(),
                "whoModified":             this.userData.loginId,
                "resultsText":             '',
                "taskPlanText":            selectedRows[i].ncTaskCodeText,
                "taskPlanType":            selectedRows[i].taskPlanType,
                "isEditable":              true,
                "preventPriorTaskEditSeq": selectedRows[i].preventPriorTaskEditSeq,
                "isInspectionCompleteViewOnly": false,
                "isTaskCompleteViewOnly": false,
                "reasonDateExtended":      ''
            };
            this.ncTaskPlanGridData().push(taskObject);
        }
        this.resequenceAllTasks();
        this.saveTaskPlans(false, false, false, false, false);
    }

    updateAttachmentAndMemoText(selectedRows: NcTaskPlanTemplateLower[], lastSequence: number): void {
        var promiseList: Promise<any>[] = [];
        selectedRows.forEach((rowData) => {
            if (rowData.attachGrpTaskPlan) {
                var copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                    "copyFromAttachmentDTO": {},
                    "copyToAttachmentDTO":   {}
                };
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'NC';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = rowData.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = rowData.attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'NC';
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.userData.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;
                let promise = firstValueFrom(this.tipSharedService.angularDataService.copyAttachments(copyAttachmentsDTO))
                    .then(result => {
                        rowData.attachGrpTaskPlan = result;
                    });
                promiseList.push(promise);
            }
        });
        selectedRows.forEach((rowData) => {
            if (rowData.taskPlanMtsn) {
                let ncTaskCodeTextReqDto: MemoRequestDTO = {
                    "moduleType":   "NC",
                    "rStatus":      "A",
                    "mtsn":         rowData.taskPlanMtsn,
                    "businessUnit": rowData.businessUnit
                };
                if (ncTaskCodeTextReqDto.mtsn != null && ncTaskCodeTextReqDto.mtsn != 0) {
                    let promise = this.ncTaskPlanService.getMemoText(ncTaskCodeTextReqDto)
                        .then(data => {
                            rowData.ncTaskCodeText = data.text;
                        });
                    promiseList.push(promise);
                } else {
                    rowData.ncTaskCodeText = '';
                }
            }
        });
        Promise.all(promiseList).then(() => {
            this.insertTask(selectedRows, lastSequence);
        });
    }

    openNcTaskCodeGrid(): void {
        this.ncTaskCodesGridData.set(this.ncDomainData().ncTaskCodeList);
        this.ncTaskCodesGridConfig.set(this.getNcTaskCodesGridConfig());
        showModal('#NcTaskCodeSelect');
    }

    getNcTaskCodesGridConfig(): TipGridConfig<NcTaskCode> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncTaskCodesGridContainer);
        gridConfig.columns = this.ncTaskPlanService.getNcTaskCodesGridColumns(this.lang());
        gridConfig.paging = {
            "pageSize": 5
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.ncTaskCodesGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                let ncTaskCodeRowData = e.component.getSelectedRowsData()[0];
                if (ncTaskCodeRowData) {
                    this.ncTaskPlanCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRowsByIndexes([e.rowIndex]);
                let ncTaskCodeRowData = e.data;
                this.ncTaskPlanCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.onSelectionChanged = (e) => {
            this.loadNcTaskCodeMemoText(e.currentSelectedRowKeys);
        };
        return gridConfig;
    }

    loadNcTaskCodeMemoText(rows: NcTaskCode[]): void {
        rows.forEach((rowData) => {
            let ncTaskCodeTextReqDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": rowData.businessUnit
            };
            if (ncTaskCodeTextReqDto.mtsn != null && ncTaskCodeTextReqDto.mtsn != 0) {
                this.ncTaskPlanService.getMemoText(ncTaskCodeTextReqDto)
                    .then(data => {
                        this.ncTaskCodeText.set(data.text);
                    });
            } else {
                this.ncTaskCodeText.set('');
            }
        });
    }

    findLastSequenceNumber(): number {
        let sequences = [];
        for (var i = 0; i < this.ncTaskPlanGridData().length; i++) {
            sequences.push(this.ncTaskPlanGridData()[i].taskSequence);
        }
        if (sequences.length > 0) {
            return Math.max.apply(null, sequences);
        } else {
            return 0;
        }
    }

    resequenceAllTasks(): void {
        for (let i = 0; i < this.ncTaskPlanGridData().length; i++) {
            this.ncTaskPlanGridData()[i].taskSequence = i + 1;
        }
        this.ncTaskPlanGridData.set([...this.ncTaskPlanGridData()]);
        this.isRowUpdated.set(true);
    }

    openTaskPlanTemplatesGrid(): void {
        this.taskPlanTemplates.set([]);
        this.taskPlanTemplateLower.set([]);
        this.taskPlanTemplateUpperGridConfig.set(this.getTaskPlanTemplateUpperGridConfig());
        this.taskPlanTemplateLowerGridConfig.set(this.getTaskPlanTemplateLowerGridConfig());
        let request: NcBaseDTO = {
            "ncType":       this.ncRecord.ncType,
            "disposition":  this.currentDisp,
            "businessUnit": this.userData.businessUnit
        };
        this.ncTaskPlanService.getTaskPlanTemplate(request)
            .subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.taskPlanTemplates.set(data.taskPlanTemplates);
                }
            });
        showModal('#taskPlanTemplateSelect');
    }

    getTaskPlanTemplateUpperGridConfig(): TipGridConfig<NcTaskPlanTemplateResponseDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateUpperGridContainer);
        gridConfig.columns = this.ncTaskPlanService.getTaskPlanGridTemplateUpperColumns(this.lang());
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let rows = this.taskPlanTemplateUpperGrid().getGridInstance().getSelectedRowsData();
                this.taskPlanTemplateLower.set(rows[0].ncTaskPlanTemplateLower);
            }
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig(): TipGridConfig<NcTaskPlanTemplateLower>  {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateLowerGridContainer);
        gridConfig.columns = this.ncTaskPlanService.getTaskPlanGridTemplateLowerColumns(this.lang());
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.taskPlanTemplateLowerGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                let ncTaskCodeRowData = e.component.getSelectedRowsData()[0];
                if (ncTaskCodeRowData) {
                    this.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let ncTaskCodeRowData = e.data;
                this.ncTaskTemplateCodeAttachSettings.attachmentGrp = ncTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            this.loadNcTaskTemplateCodeMemoText(e.currentSelectedRowKeys);
        };

        return gridConfig;
    }

    loadNcTaskTemplateCodeMemoText (rows: NcTaskPlanTemplateLower[]) {
        rows.forEach((rowData) => {
            let ncTaskTemplateCodeTextReqDto: MemoRequestDTO = {
                "moduleType":   "NC",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (ncTaskTemplateCodeTextReqDto.mtsn != null && ncTaskTemplateCodeTextReqDto.mtsn != 0) {
                this.ncTaskPlanService.getMemoText(ncTaskTemplateCodeTextReqDto)
                    .then(data => {
                        rowData.ncTaskCodeText = data.text;
                        this.ncTaskTemplateCodeText.set(data.text);
                    });
            } else {
                this.ncTaskTemplateCodeText.set('');
                rowData.ncTaskCodeText = '';
            }
        });
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean | Promise<boolean> {
        if (this.ncRecord) {
            this.sendNcTaskPlanAssigneeEmail();

            switch (eventType) {
                case "stateChange": {
                    if (this.isRowUpdated()) {
                        // Return Promise to wait for user acknowledgement
                        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                            .then(() => false); // Block navigation after user acknowledges
                    }
                    super.cleanup();
                    let isFromSfeIp = this.domain.previousState && this.domain.previousState == "/sfeipinspectresult";
                    if (((!transitionInfo.goingToState.includes("/app/nonconformance") && !transitionInfo.goingToState.includes("/app/shopfloorexecution/sfenonconformance"))
                            || transitionInfo.goingToState.includes("/app/nonconformance/nclist") || transitionInfo.goingToState.includes("/app/shopfloorexecution/sfenonconformance/sfenclist"))
                        && this.ncRecord && this.ncRecord.ncsn > 0 && !isFromSfeIp) {
                        super.unlockNc(this.ncRecord.ncsn, true);
                        this.domain.stateToReturn = null;
                        this.domain.previousState = null;
                    }
                    if ((!transitionInfo.goingToState.includes("/app/nonconformance") &&
                         !transitionInfo.goingToState.includes("/app/shopfloorexecution/sfenonconformance"))) {
                        this.tipSharedService.angularDataService.nonconformSavedData.tempNcData = {};
                    }
                    //this.domain.lockedByOther = false;
                    if (this.ncRecord) {
                        this.notificationService.unsubscribe("NC" + this.ncRecord.ncsn + this.userData.businessUnit, this);
                    }
                    break;
                }
                case "tip:download":
                    if (this.dispoTaskInsAttachSettings.viewingDoc || this.resultsAttachSettings.viewingDoc) {
                        this.dispoTaskInsAttachSettings.viewingDoc = false;
                        this.resultsAttachSettings.viewingDoc = false;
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
                        this.saveTaskPlans(true, true);
                    }
                    break;
            }
        }
        return true;
    }

    openZoomMemoFormTaskPlan: TipQaUiEvent = (e, element) => {
        this.zoomElement = element;
        this.setZoomElementReadOnlyState();
        this.zoomMemoForm().openZoomMemoForm(element);
    }

    disableTextArea(isInstruction: boolean = false): boolean {
        let canEditInstruction = !this.recordIsViewOnly() && this.ncPwAdmin.allowEditDispTaskInstructions == "T";
        let isDisabled = ((isInstruction && !canEditInstruction) || this.recordIsViewOnly());
        if(isInstruction) {
            this.dispoTaskInsAttachSettings.isViewOnly = !canEditInstruction;
        } else {
            this.resultsAttachSettings.isViewOnly = this.recordIsViewOnly();
        }

        let datagrid = this.ncTaskPlanGrid().getGridInstance();
        if (datagrid) {
            let keys = datagrid.getSelectedRowKeys();
            if (keys.length == 0) {
                isDisabled = true;
                this.dispoTaskInsAttachSettings.isViewOnly = true;
                this.resultsAttachSettings.isViewOnly = true;
            } else if (keys.length > 1) {
                isDisabled = true;
                this.dispoTaskInsAttachSettings.isViewOnly = true;
                this.resultsAttachSettings.isViewOnly = true;
            } else if (keys.length == 1) {
                //Skill Validation if user does not have skill always return true and lock text area.
                let clickedRow = datagrid.getSelectedRowsData().length == 1 ? datagrid.getSelectedRowsData()[0] : null;
                let hasSkillz = clickedRow && !clickedRow.skillLevel;
                if (clickedRow && clickedRow.skillLevel) {
                    if (this.skillLevels.indexOf(clickedRow.skillLevel) >= 0) {
                        hasSkillz = true;
                    }
                }
                if ((!hasSkillz && this.ncPwAdmin.allowTaskPlanWoSkill == '1' && this.ncRecord.ncStatus == 'WCL') || (!hasSkillz && this.ncPwAdmin.allowTaskPlanWoSkill == '0')) {
                    this.dispoTaskInsAttachSettings.isViewOnly = true;
                    this.resultsAttachSettings.isViewOnly = true;
                    return true;
                }

                if(datagrid.getSelectedRowsData() && datagrid.getSelectedRowsData().length > 0) {
                    isDisabled = !(datagrid.getSelectedRowsData()[0].isEditable) ? true : isDisabled;
                    isDisabled = this.isTaskInspectionComplete(datagrid.getSelectedRowsData()[0]) ? true: isDisabled;
                }

                if (isInstruction) {
                    this.dispoTaskInsAttachSettings.isViewOnly = isDisabled;
                } else {
                    this.resultsAttachSettings.isViewOnly = isDisabled;
                }
            }
        } else {
            isDisabled = true;
            this.dispoTaskInsAttachSettings.isViewOnly = true;
            this.resultsAttachSettings.isViewOnly = true;
        }

        return isDisabled;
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

    setEditorConfigForResultText() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateResultText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.resultsComments(), editorConfig);
        setHtmlConfigToComponent(this.ncTaskCodeComments(), editorConfig);
    }

    setEditorConfigForTaskCodeSelect() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.ncTaskCodeComments(), editorConfig);
    }

    setEditorConfigForTemplateSelect() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.ncTaskTemplateComments(), editorConfig);
    }

    openPersonApprovalGroupModal(rowIndex: number) {
        let datagrid = this.ncTaskPlanGrid().getGridInstance();
        let key = datagrid.getKeyByRowIndex(rowIndex);
        this.gridKey = this.ncTaskPlanGridData().find(x => (x.tpsn == key.tpsn));
        this.reassignFindForm.loadComponent().then(element => {
            let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.ncRecord.ncSupplier, this.ncRecord.siteCode, 
                this.domain.supplierRestrictionObj.supplierRestricted, true, true);
            element.showPersonApprovalFindForm(false, supplierRestObj);
        });
    }

    approvalGroupFindFormGridClickOK(selectedRow: AssigneeRecordDataDTO[]): void {
        if (selectedRow && selectedRow[0]) {
            if (selectedRow[0].apprGrp || selectedRow[0].description) {
                this.gridKey.assignTo = selectedRow[0].apprGrp;
            } else if (selectedRow[0].loginId) {
                this.gridKey.assignTo = selectedRow[0].loginId;
            }
            // Trigger OnPush change detection for tip-qa-ui-signal components
            this.refreshDataSource.update(v => v + 1);
            if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                super.lockNc(this.ncRecord.ncsn);
            }
        }
    }

	drilldownAssignedTo(index: number): void {
        let datagrid = this.ncTaskPlanGrid().getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
		if (key) {
			datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.lang().ASSIGNED_TO, {
					drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
					drilldownValue: data.assignTo,
					businessUnit: data.businessUnit
				});
            });
		}
    }

    showWarningEmptyAssignToOrComment(message: string, continueWithoutResultComment: boolean = false, continueWithoutAssignTo: boolean = false): void {
        message = message + '\n' + this.lang().DO_YOU_WISH_TO_CONTINUE;
        this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.saveTaskPlans(true, false, continueWithoutResultComment, continueWithoutAssignTo);
                }
            });
    }

    canEditAssignTo(data: NcTaskPlanExtended) {
        return data && data.isEditable == true && this.ncPwAdmin.allowEditAssignedTo == 'T' && this.gridCanEdit() && !this.isTaskInspectionComplete(data);
    }

    assignToChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        let oldAssignTo: string = this.gridKey.assignTo;
        let dataGrid = this.ncTaskPlanGrid().getGridInstance();
        if(isNullOrUndefinedOrOnlySpaces(e.value)) {
            options.data.assignTo = '';
            this.gridKey.assignTo = '';
            dataGrid.selectRowsByIndexes([options.rowIndex]);
        } else if(oldAssignTo != e.value) {
            this.validateAssignTo(e.value).then(isValid => {
                if(isValid) {
                    options.data.assignTo = e.value;
                    this.gridKey.assignTo = e.value;
                    this.isRowUpdated.set(true);
                    this.skipDateActionDueValidation.set(true);
                    dataGrid.selectRowsByIndexes([options.rowIndex]);
                    if (this.domain.lockedNcsn != this.ncRecord.ncsn) {
                        super.lockNc(this.ncRecord.ncsn);
                    }
                } else {
                    options.data.assignTo = oldAssignTo;
                    dataGrid.focus(dataGrid.getCellElement(options.rowIndex, "assignTo"));
                    dataGrid.editCell(options.rowIndex, "assignTo");
                }
            });
        }
    }

    validateAssignTo(newAssignTo: string): Promise<boolean> {
        let params: NcBaseDTO = {
            "loginId":      newAssignTo,
            "businessUnit": this.userData.businessUnit
        };
        return new Promise<boolean>(resolve => {
            this.ncTaskPlanService.validateAssignToDataForNc(params).subscribe(data => {
                if (data.message) {
                    if (data.message.includes("INVALID")) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            resolve(false);
                        });
                    }
                } else {
                    resolve(true);
                }
            });
        });
    }

    taskSequenceChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        if(this.validateTaskSequence(e, options)) {
            this.gridKey.taskSequence = e.value;
            this.isRowUpdated.set(true);
        }
    }

    validateTaskSequence(e: ValueChangedEvent, options: ColumnEditCellTemplateData): boolean {
        if (isNullOrEmpty(e.value)) {
            this.tipSharedService.messageDialogBoxService.show("INVALID_TASK_SEQUENCE", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = this.ncTaskPlanGrid().getGridInstance();
                dataGrid.focus(dataGrid.getCellElement(options.rowIndex, "taskSequence"));
                dataGrid.editCell(options.rowIndex, "taskSequence");
            });
            return false;
        }
        return true;
    }

    areSimilarTaskPlan(taskA: NcTaskPlanExtended, taskB: NcTaskPlanExtended): boolean {
        return taskA.tpsn === taskB.tpsn;
    }

    updateDmWhereUsedList(): void {
        const taskInsSettings = this.taskInsAttachment().settings();
        const resultsSettings = this.resultsAttachment().settings();

        this.dispoTaskInsAttachSettings = {
            ...taskInsSettings,
            prevAttachGrp: taskInsSettings.attachmentGrp,
            dmWhereUsedDTOList: []
        };
        this.resultsAttachSettings = {
            ...resultsSettings,
            prevAttachGrp: resultsSettings.attachmentGrp,
            dmWhereUsedDTOList: []
        };

        for (let savedRow of this.ncTaskPlanGridData()) {
            let prevRow = this.taskPlanGridDataCopy()?.find(row => row.ncTaskPlanPk == savedRow.ncTaskPlanPk);
            if (!prevRow || savedRow.attachGrpTaskPlan != prevRow.attachGrpTaskPlan) {
                let tempObjForDmWhereDTO = {
                    moduleType:     taskInsSettings.moduleType,
                    businessUnit:   taskInsSettings.businessUnit,
                    partAssetNum:   this.domain.getNcData().ncPn,
                    critTaskSerial: savedRow.taskCode,
                    seqSuppNum:     this.ncRecord.ncsn.toString(),
                    attachBarName:  "Disposition Task Instructions",
                };
                this.dispoTaskInsAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevRow ? prevRow.attachGrpTaskPlan : 0,
                    attachmentGrp: savedRow.attachGrpTaskPlan ?? 0,
                    ...tempObjForDmWhereDTO
                });
            }
            if (!prevRow || savedRow.attachGrpResult != prevRow.attachGrpResult) {
                let tempObjForDmWhereDTO = {
                    moduleType:     resultsSettings.moduleType,
                    businessUnit:   resultsSettings.businessUnit,
                    partAssetNum:   this.domain.getNcData().ncPn,
                    critTaskSerial: savedRow.taskCode,
                    seqSuppNum:     this.ncRecord.ncsn.toString(),
                    attachBarName:  "Task Plan Results",
                };
                this.resultsAttachSettings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevRow ? prevRow.attachGrpResult : 0,
                    attachmentGrp: savedRow.attachGrpResult ?? 0,
                    ...tempObjForDmWhereDTO
                });
            }
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.dispoTaskInsAttachSettings, this.resultsAttachSettings],
            this.taskInsAttachment().attachmentService,
            this.taskInsAttachment().lang()
        );
    }

    checkInspectionCompleteViewOnly(selectedRow: NcTaskPlanExtended): boolean {

        if (this.ncPwAdmin.allowMarkInspectComplete == 'F' && this.ncPwAdmin.allowRemoveTaskComplete == 'F') {
            return true;
        } else if (this.ncPwAdmin.allowMarkInspectComplete == 'T' && this.ncPwAdmin.allowRemoveTaskComplete == 'T') {
            if((this.ncPwAdmin.allowCompleteBesidesAssign == 'F' || this.ncType.restrictTaskComplete == 'T') && selectedRow.assignTo 
                && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, selectedRow.assignTo, this.enums.MODULE_NAME.NC)) {
                return true;
            } else {
                return false;
            }
        } else if (this.ncPwAdmin.allowMarkInspectComplete == 'T' && this.ncPwAdmin.allowRemoveTaskComplete == 'F') {
            if (selectedRow.inspectComplete == false || selectedRow.inspectComplete == 'F') {
                if((this.ncPwAdmin.allowCompleteBesidesAssign == 'F' || this.ncType.restrictTaskComplete == 'T') && selectedRow.assignTo 
                    && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, selectedRow.assignTo, this.enums.MODULE_NAME.NC)) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return true;
            }
        } else if (this.ncPwAdmin.allowMarkInspectComplete == 'F' && this.ncPwAdmin.allowRemoveTaskComplete == 'T') {
            if (selectedRow.inspectComplete == true || selectedRow.inspectComplete == 'T') {
                if((this.ncPwAdmin.allowCompleteBesidesAssign == 'F' || this.ncType.restrictTaskComplete == 'T') && selectedRow.assignTo 
                    && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, selectedRow.assignTo, this.enums.MODULE_NAME.NC)) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return true;
            }
        }

        return false;
    }

    checkTaskCompleteViewOnly(selectedRow: NcTaskPlanExtended): boolean {

        if (this.ncPwAdmin.allowMarkTaskComplete == 'F' && this.ncPwAdmin.allowRemoveTaskComplete == 'F') {
            return true;
        } else if (this.ncPwAdmin.allowMarkTaskComplete == 'T' && this.ncPwAdmin.allowRemoveTaskComplete == 'T') {
            if((this.ncPwAdmin.allowCompleteBesidesAssign == 'F' || this.ncType.restrictTaskComplete == 'T') && selectedRow.assignTo 
                && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, selectedRow.assignTo, this.enums.MODULE_NAME.NC)) {
                return true;
            } else {
                return false;
            }
        } else if (this.ncPwAdmin.allowMarkTaskComplete == 'T' && this.ncPwAdmin.allowRemoveTaskComplete == 'F') {
            if (selectedRow.taskComplete == false || selectedRow.taskComplete == 'F') {
                if((this.ncPwAdmin.allowCompleteBesidesAssign == 'F' || this.ncType.restrictTaskComplete == 'T') && selectedRow.assignTo 
                    && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, selectedRow.assignTo, this.enums.MODULE_NAME.NC)) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return true;
            }
        } else if (this.ncPwAdmin.allowMarkTaskComplete == 'F' && this.ncPwAdmin.allowRemoveTaskComplete == 'T') {
            if (selectedRow.taskComplete == true || selectedRow.taskComplete == 'T') {
                if((this.ncPwAdmin.allowCompleteBesidesAssign == 'F' || this.ncType.restrictTaskComplete == 'T') && selectedRow.assignTo 
                    && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, selectedRow.assignTo, this.enums.MODULE_NAME.NC)) {
                    return true;
                } else {
                    return false;
                }
            } else {
                return true;
            }
        }

        return false;
    }

    isTaskInspectionComplete(selectedRow: NcTaskPlanExtended): boolean {
        if(!selectedRow.isTaskCompleteViewOnly && !selectedRow.isInspectionCompleteViewOnly) {
            if(selectedRow.taskComplete == "T" && selectedRow.inspectComplete == "T") {
                return true;
            }
        } else if(!selectedRow.isTaskCompleteViewOnly) {
            if(selectedRow.taskComplete == "T") {
                return true;
            }
        } else if(!selectedRow.isInspectionCompleteViewOnly) {
            if(selectedRow.inspectComplete == "T") {
                return true;
            }
        }

        return false;
    }

    setTaskInspectionCompleteViewOnlyValue(selectedRow: NcTaskPlanExtended): void {
        if(selectedRow.isEditable && selectedRow.taskCompleteIsEditable) {
            selectedRow.isTaskCompleteViewOnly = this.checkTaskCompleteViewOnly(selectedRow);
        } else {
            selectedRow.isTaskCompleteViewOnly = true;
        }

        if(selectedRow.isEditable && selectedRow.inspectCompleteIsEditable) {
            selectedRow.isInspectionCompleteViewOnly = this.checkInspectionCompleteViewOnly(selectedRow);
        } else {
            selectedRow.isInspectionCompleteViewOnly = true;
        }
    }

    refreshMapsource() {
        this.mapSource = new DataSource({
            "store":    this.ncTaskPlanGridData().slice(),
            "paginate": false
        });
    }

    convertDateToStringBeforeSave() {
		/**Convert date object to string before saving */
		for (var i = 0; i < this.ncTaskPlanGridData().length; i++) {
			/**Check if object is date type
				 * If we modify date in grid, it change string into yyyy/mm/dd format instead of mm/dd/yyyy
				 * So we need to convert date yyyy/mm/dd strig into date object then convert that date object into mm/dd/yyyy string.
			 */
            this.ncTaskPlanGridData()[i].dateExtended = this.ncTaskPlanGridData()[i].dateExtended ? dateToFrmtDate(new Date(this.ncTaskPlanGridData()[i].dateExtended)) : null;
            this.ncTaskPlanGridData()[i].dateActionDue = this.ncTaskPlanGridData()[i].dateActionDue ? dateToFrmtDate(new Date(this.ncTaskPlanGridData()[i].dateActionDue)) : null;
		}
	}

    sendNcTaskPlanAssigneeEmail(): void {
        this.assignToChangedTaskPlanList.ncTaskPlans = this.ncTaskPlanGridData().filter(item1 => {
            const sameTaskCodes = this.ncTaskPlanListBeforeSendingEmail.find(item2 => item1.ncTaskPlanPk === item2.ncTaskPlanPk);
            return !isNullOrEmpty(item1.assignTo) && (!sameTaskCodes || (sameTaskCodes && item1.assignTo !== sameTaskCodes.assignTo));
        })
        .map(data => ({
            ...data
        } as NcTaskPlan));

        this.ncTaskPlanListBeforeSendingEmail = lodash.cloneDeep(this.ncTaskPlanGridData());

        if(!isNullOrEmpty(lodash.get(this, "assignToChangedTaskPlanList.ncTaskPlans"))) {
            this.ncTaskPlanService.sendTaskPlanAssignEmails(this.assignToChangedTaskPlanList).subscribe((data) => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } 
            });
            this.assignToChangedTaskPlanList.ncTaskPlans = [];
        }
    }

    setZoomElementReadOnlyState(): void {
        if(this.zoomElement?.id === this.resultElement?.id) {
            this.zoomElement.isReadOnly = this.resultReadOnly();
        } else if(this.zoomElement?.id === this.taskElement?.id) {
            this.zoomElement.isReadOnly = this.instructionReadOnly();
        }
    }
}
