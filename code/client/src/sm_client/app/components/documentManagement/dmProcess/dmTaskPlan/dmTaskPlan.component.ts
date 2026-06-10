import { Component, OnDestroy, OnInit, viewChild, signal, computed, AfterViewInit, ChangeDetectionStrategy, effect } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DmProcessCommonController, ExtendedDmData } from '../dmProcessCommon.controller';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmProcessDomain } from '../dmProcess.domain';
import { DmProcessService } from '../dmProcess.service';
import { DmTaskPlanService } from './dmTaskPlan.service';
import { TipQaUiElement, TipQaUiEvent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent, DxNumberBoxModule, DxTextBoxModule } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { DmPwadmin } from 'src/sm_client/app/common/dataservice/domain/dmPwadmin.model';
import { DmType } from 'src/sm_client/app/common/dataservice/domain/dmType.model';
import { GTaskCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskCodeReqeustDTO.model';
import { GTaskCode } from 'src/sm_client/app/common/dataservice/domain/gTaskCode.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { generateRecordLockInfoMessage } from 'src/sm_client/app/utils/recordLockUtils';
import * as lodash from 'lodash';
import { ColumnEditCellTemplateData, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { ValueChangedEvent as NumberBoxValueChangedEvent } from "devextreme/ui/number_box";
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GTaskLoadRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskLoadRequestDTO.model';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { DmRecordGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmRecordGetRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { dateToFrmtDate, dateToFrmtDateDetailed, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { GTaskPlanUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanUpdateDTO.model';
import config from 'devextreme/core/config';
import { GTaskPlanDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { GTaskPlanTemplateDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateDTO.model';
import { GTaskPlanTemplateLowerDetailsDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateLowerDetailsDTO.model';
import { AttachmentCopyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model';
import { GTaskPLanTemplateListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPLanTemplateListRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { DmTaskCodeFindFormComponent, DmTaskCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/dmTaskCodeFindForm/dmTaskCodeFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { MESSAGE_DIALOG_BOX, MODULE_NAME } from 'src/sm_client/app/components/common/enums-angular';
import TaskPlanUtil from "src/sm_client/app/utils/taskPlan.util";
import { TaskPlanUtilParamsType } from 'src/sm_client/app/utils/utilTypes';
import { isNullOrEmpty, isNullOrUndefined, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { ReasonDateExtendedModalClosedEvent, TipTaskPlanCommonComponent } from '../../../tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.component';

@Component({
    selector: 'dm-task-plan',
    templateUrl: './dmTaskPlan.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        FormsModule,
        GridComponent,
        TipAttachmentBarComponent,
        TipZoomMemoFormComponent,
        DmTaskCodeFindFormComponent,
        TipTaskPlanCommonComponent,
        DxTextBoxModule,
        DxNumberBoxModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DmTaskPlanComponent extends DmProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
	dmTaskPlanGridHelper: GridHelper;
	dmTaskPlanGrid = viewChild.required<GridComponent>('dmTaskPlanGrid');
	dmTaskCodesGrid = viewChild.required<GridComponent>('dmTaskCodesGrid');
	taskPlanTemplateUpperGrid = viewChild.required<GridComponent>('taskPlanTemplateUpperGrid');
	taskPlanTemplateLowerGrid = viewChild.required<GridComponent>('taskPlanTemplateLowerGrid');
	taskInsAttachment = viewChild.required<TipAttachmentBarComponent>("taskInsAttachment");
    resultsAttachment = viewChild.required<TipAttachmentBarComponent>("resultsAttachment");
    dmTaskPlanCode = viewChild.required<TipAttachmentBarComponent>("dmTaskPlanCode");
    dmTaskTemplateCodeAttachment = viewChild.required<TipAttachmentBarComponent>("dmTaskTemplateCodeAttachment");
	dispoTaskInsAttachSettings = signal<TipAttachmentSettings>(null);
	taskResultsAttachSettings = signal<TipAttachmentSettings>(null);
	dmTaskPlanCodeAttachSettings = signal<TipAttachmentSettings>(null);
	dmTaskTemplateCodeAttachSettings = signal<TipAttachmentSettings>(null);
    taskPlanComments = viewChild.required<DxHtmlEditorComponent>("taskPlanComments");
    dmTaskCodeComments = viewChild.required<DxHtmlEditorComponent>("dmTaskCodeComments");
    resultsComments = viewChild.required<DxHtmlEditorComponent>("resultsComments");
    dmTaskTemplateComments = viewChild.required<DxHtmlEditorComponent>("dmTaskTemplateComments");

    dmTaskCodeFindForm = new LazyLoadedChildHelper<DmTaskCodeFindFormComponent>();
    dmTaskCodeFindFormRef = viewChild<DmTaskCodeFindFormComponent>(DmTaskCodeFindFormComponent);
    zoomMemoForm = viewChild.required<TipZoomMemoFormComponent>(TipZoomMemoFormComponent);
    taskPlanCommon = new LazyLoadedChildHelper<TipTaskPlanCommonComponent>();
    taskPlanCommonRef = viewChild<TipTaskPlanCommonComponent>(TipTaskPlanCommonComponent);

	fromState: string;
	dmTaskPlanGridContainer: string = 'dmTaskPlanGridContainer';
	dmTaskCodesGridContainer: string = 'dmTaskCodesGridContainer';
	taskPlanTemplateUpperGridContainer: string = 'taskPlanTemplateUpperGridContainer';
	taskPlanTemplateLowerGridContainer: string = 'taskPlanTemplateLowerGridContainer';
	dmTaskPlanGridGenericName: string = 'dmtaskplan';
	canCompleteReopen: boolean = true;
	recordIsViewOnly = signal<boolean>(false);
	gridCanEdit = signal<boolean>(false);
	isRowUpdated = signal<boolean>(false);
	currentRowIsReadOnly = signal<boolean>(false);
	selectTask = signal<boolean>(false);
	addDeleteDisable = signal<boolean>(false);
	reSeqDisable = signal<boolean>(false);
	dmRecordLocked = signal<boolean>(false);
	taskElement: TipQaUiElement;
	taskResultElement: TipQaUiElement;
	dmData: ExtendedDmData;
	dmPwAdmin: DmPwadmin;
	dmType: DmType;
	dmTaskCodeList: GTaskCode[];
	dmTaskPlanGridConfig = signal<TipGridConfig<GTaskPlanDTO>>(null);
	dmTaskPlanGridData = signal<GTaskPlanDTO[]>([]);
	selectedRowIndex = signal<number>(null);
	taskPlanText = signal<string>('');
	resultsText = signal<string>('');
    taskPlanTemplates = signal<GTaskPlanTemplateDTO[]>([]);
    taskPlanTemplateLower = signal<GTaskPlanTemplateLowerDetailsDTO[]>([]);
    dmTaskCodesGridData = signal<GTaskCode[]>([]);
    dmTaskCodesGridConfig = signal<TipGridConfig<GTaskCode>>(null);
    dmTaskCodeText = signal<string>('');
    taskPlanTemplateUpperGridConfig = signal<TipGridConfig<GTaskPlanTemplateDTO>>(null);
    taskPlanTemplateLowerGridConfig = signal<TipGridConfig<GTaskPlanTemplateLowerDetailsDTO>>(null);
    dmTaskTemplateCodeText = signal<string>('');
    zoomElement = signal<TipQaUiElement>(null);
    gridKey = signal<GTaskPlanDTO>(null);
    taskPlanGridDataCopy = signal<GTaskPlanDTO[]>([]);
    dateExtendedRecordIndex = signal<number>(null);
    reasonDateExtended = signal<string>('');
    isSaveButtonClicked = signal<boolean>(false);
    isRowFocusedAfterWarning = signal<boolean>(false);
    islastSelectedTypeOpen = signal<boolean>(false);
    editableColumns = signal<string[]>([]);

    // Computed signal for readonly state
    readonly taskPlanReadOnly = computed(() => {
        // Guard: Return safe default if grid not initialized yet
        if (!this.dmTaskPlanGrid()?.dataGrid) {
            return true;
        }

        if (this.isSelectedTaskViewOnly()) {
            return true;
        }

        if (this.domain.dmData().dmRecord.dmStatus == 'REL' || !this.gridCanEdit()) {
            return true;
        }

        const datagrid = this.dmTaskPlanGrid()?.getGridInstance();
        if (!datagrid) {
            return true;
        }

        const keys = datagrid.getSelectedRowKeys();
        return keys.length == 0 || keys.length > 1;
    });

	constructor(private dmTaskPlanService: DmTaskPlanService, dmProcessDomain: DmProcessDomain, dmProcessService: DmProcessService, tipSharedService: TipSharedService, notificationService: NotificationService, router: Router) {
        super("dmTaskPlan", dmProcessDomain, tipSharedService, dmProcessService, notificationService, router);
        this.domain = dmProcessDomain;
        this.notificationService = notificationService;

        this.taskElement = {
            "id":            "taTask",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "taskPlanText",
            "ngChangeEvent": this.updateTaskPlanText.bind(this)
        };

        this.taskResultElement = {
            "id":            "taResult",
            "isReadOnly":    false,
            "dataSource":    this,
            "bindValue":     "resultsText",
            "ngChangeEvent": this.updateResultText.bind(this)
        };

        // Reactively initialize lazy loaded components when they appear in DOM
        effect(() => {
            this.initializeLazyLoadedComponents();
        });

        // Reactively update attachment settings based on readonly state
        effect(() => this.updateAttachmentSettings());

        // Reactively update HTML editor readOnly properties
        effect(() => this.updateHtmlEditorReadOnly());
    }

    /**
     * Initialize lazy loaded component references.
     * Called reactively by effect() when components appear in DOM.
     */
    private initializeLazyLoadedComponents(): void {
        const dmTaskCodeForm = this.dmTaskCodeFindFormRef();
        if (dmTaskCodeForm) {
            this.dmTaskCodeFindForm.componentSetter(dmTaskCodeForm);
        }

        const taskPlanCommonComp = this.taskPlanCommonRef();
        if (taskPlanCommonComp) {
            this.taskPlanCommon.componentSetter(taskPlanCommonComp);
        }
    }

    /**
     * Update attachment settings based on taskPlanReadOnly computed signal.
     * Called reactively by effect() when taskPlanReadOnly changes.
     */
    private updateAttachmentSettings(): void {
        const isViewOnly = this.taskPlanReadOnly();
        this.dispoTaskInsAttachSettings.update(s => { s.isViewOnly = isViewOnly; return s; });
        this.taskResultsAttachSettings.update(s => { s.isViewOnly = isViewOnly; return s; });
    }

    /**
     * Update HTML editor readOnly properties based on taskPlanReadOnly computed signal.
     * Called reactively by effect() when taskPlanReadOnly or editor references change.
     */
    private updateHtmlEditorReadOnly(): void {
        const readOnly = this.taskPlanReadOnly();
        const taskPlanComments = this.taskPlanComments();
        const resultsComments = this.resultsComments();

        if (taskPlanComments) {
            taskPlanComments.readOnly = readOnly;
        }
        if (resultsComments) {
            resultsComments.readOnly = readOnly;
        }
    }

	ngOnInit(): void {
		super.onInit();
        this.initAttachmentBars();
        this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
		let stateParams = this.tipSharedService.navigationService.getCurrentParams();
		this.recordIsViewOnly.set(stateParams.recordIsViewOnly != null ? stateParams.recordIsViewOnly : true);
        this.gridCanEdit.set(!this.recordIsViewOnly());
		this.subscribeToEventQueueService(this.domain, "SELECTED_ROW_CHANGED",() => {
            this.cancelAndNavBack();
        });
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

    private initializeGridHelper(): void {
        const grid = this.dmTaskPlanGrid();
        if (grid?.dataGrid && !this.dmTaskPlanGridHelper) {
            this.dmTaskPlanGridHelper = new GridHelper(
                this.tipSharedService.angularDataService,
                this.dmTaskCodesGridContainer,
                this.dmTaskPlanGridGenericName,
                grid.getGridInstance()
            );
            // Set grid config now that GridHelper is initialized
            this.dmTaskPlanGridConfig.set(this.getTaskPlanGridConfig());
        }
    }

	ngAfterViewInit(): void {
		this.initializeGridHelper();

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

	activate() {
        super.activate();
        this.dmData = this.domain.dmData();
        this.dmPwAdmin = this.domain.getPwadmin();
        this.dmType = this.domain.dmType();
        this.domain.dmData.update(dmData => {
            dmData.dmRecord = this.dmData.dmRecord;
            return dmData;
        });
		let params: GTaskCodeRequestDTO = {
            "rStatus":      "A",
            "appliesToDM":  "T",
            "businessUnit": this.userData.businessUnit

		}
        this.dmTaskPlanService.getDmTaskCodeList(params).subscribe(data => {
            this.dmTaskCodeList = data.dmTaskCodeList;
        });
        const dmData = this.domain.dmData();
        if (dmData.dmRecord) {
            if (!this.gridCanEdit() || dmData.dmRecord.dmStatus == 'REL' || dmData.dmRecord.dmStatus == 'WA' || this.domain.screenViewOnly()) {
                this.addDeleteDisable.set(true);
            }
            this.loadTaskPlanGrid();
            if (dmData.dmRecord.dmsn && this.gridCanEdit()) {
                if (this.gridCanEdit()) {
                    //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                    this.checkRecordLockStatus(dmData.dmRecord.dmsn).then(data => {
                        if (!this.objectIsEmpty(data)) {
                            if (data.message) {
								this.showWarningMessage(data.message);
                            } else if (data.isLocked && data.lockedBy != this.userData.loginId) {
                                let warningMessage = generateRecordLockInfoMessage(this.lang(), data);
								this.showWarningMessage(warningMessage);
                                this.gridCanEdit.set(false);
                                this.recordIsViewOnly.set(true);
                                this.addDeleteDisable.set(true);
                                this.reSeqDisable.set(true);
                            } else {
                                // super.lockDm(dmData.dmRecord.dmsn);
                                if (this.notificationService) {
                                    this.manageSubscription("DM" + dmData.dmRecord.dmsn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
                                }
                            }
                        }
                    });
                }
            }
        }
    }

    initAttachmentBars(): void {
        this.dispoTaskInsAttachSettings.set({
            "isViewOnly":          false,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });
        this.taskResultsAttachSettings.set({
            "isViewOnly":          false,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });
        this.dmTaskPlanCodeAttachSettings.set({
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });

        this.dmTaskTemplateCodeAttachSettings.set({
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        });
        this.setupAttachBars(this.dispoTaskInsAttachSettings());
        this.setupAttachBars(this.taskResultsAttachSettings());
        this.setupAttachBars(this.dmTaskPlanCodeAttachSettings());
        this.setupAttachBars(this.dmTaskTemplateCodeAttachSettings());
    }

    getTaskPlanGridConfig() {
        const params: TaskPlanUtilParamsType<DmTaskPlanComponent> = {
			parentComponent: this,
			module: "DM",
			container: this.dmTaskPlanGridContainer,
			gridCanEdit: this.gridCanEdit(),
			columns: this.dmTaskPlanService.getTaskPlanGridColumns(this.lang()),
			taskPlanGridDataName: "dmTaskPlanGridData",
			taskPlanGridName: "dmTaskPlanGrid",
			gridHelper: this.dmTaskPlanGridHelper,
		}
		//Load default config for Task Plan Grid Component
		let gridConfig = TaskPlanUtil.getTaskPlanGridConfig<DmTaskPlanComponent, GTaskPlanDTO>(params);
        gridConfig.onEditingStart = ( e ) => {
            if (e.data && this.isTaskCompleted(e.data)) {
                e.cancel = true;
                return;
            }
        }

        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.data) {
                this.editableColumns.set(GridHelper.getEditableColumns(params.columns));
                GridHelper.addRemoveReadOnly(e, this.editableColumns(), (data) => this.isTaskCompleted(data));
                let currentSelectedRows = GridHelper.getSelectedRowsData<GTaskPlanDTO>(this.dmTaskPlanGrid());
                GridHelper.disableCheckboxes(
                    e,
                    currentSelectedRows,
                    (row) => this.isTaskCompleted(row)
                );
            }
        }

        gridConfig.onCellClick = (clickedCell) =>{
            // TODO: Fix hlog usage - $log.info('onCellClick ', clickedCell);
            if (clickedCell.columnIndex != 0) { //Exclude multi select checkbox
                clickedCell.component.selectRows(clickedCell.key, false);
                this.selectTask.set(true);
            }

            if (clickedCell.rowType == 'data' && clickedCell.column.dataField == 'assignTo') {
                clickedCell.component.columnOption("assignTo", "allowEditing", clickedCell.data.header == 'F');
            }
            this.editableColumns.set(GridHelper.getEditableColumns(params.columns));
            GridHelper.addRemoveReadOnly(clickedCell, this.editableColumns(), (data) => this.isTaskCompleted(data));
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            const keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
            }
            this.updateViews();
        };

        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            this.islastSelectedTypeOpen.set(GridHelper.handleMutualExclusiveSelection(
                e,
                (row) => this.isTaskCompleted(row),
                this.islastSelectedTypeOpen(),
            ));
            if (e.currentDeselectedRowKeys[0] && !this.isRowFocusedAfterWarning()) {
                if (this.isRowUpdated()) {
                    e.component.saveEditData().then(() => this.saveTaskPlans(true));
                }
            }

            this.updateViews();
        };

        gridConfig.onRowRemoved = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowRemoved', e);
            e.component.saveEditData();
            this.saveTaskPlans(true);
        };

        gridConfig.onRowUpdated = (e) =>{
            // TODO: Fix hlog usage - $log.info('onRowUpdated', e);
            e.component.saveEditData().then(() => {
                this.isRowUpdated.set(true);
            });
            super.lockDmRecord(this.domain.dmData().dmRecord.dmsn);
        };

        gridConfig.onRowUpdating = (e) =>{
            // TODO: Fix hlog usage - $log.info('onRowUpdating', e);
            if (e.newData.assignTo && (e.oldData.assignTo != e.newData.assignTo)) {
                let params = {
                    "loginId":      e.newData.assignTo,
                    "businessUnit": this.userData.businessUnit
                };

                e.cancel = firstValueFrom(this.dmTaskPlanService.validateAssignToDataForDm(params)).then((data) => {
                    if (data.message) {
                        if (data.message.includes("INVALID")) {
                            e.component.cancelEditData();
                            let warningMessage = this.lang()[data.message] || this.lang().ENTER_VALID_LOGINID;
							this.showWarningMessage(warningMessage);
							return Promise.resolve(true);
                        }
                    } else {
                        e.key.assignTo = e.newData.assignTo;
						return Promise.resolve(false);
                    }
                }).catch(() => {
                    return Promise.resolve(true);
                })
            } else {
				e.cancel = Promise.resolve(false);
			}
        };

        gridConfig.onEditorPreparing = ( e ) => {
            if(e.parentType == 'dataRow') {
                let dataFields = ['dateActionDue', 'dateExtended'];
                if(dataFields.indexOf(e.dataField) != -1) {
                    e.editorOptions.onValueChanged = (args) => {
                        e.row.data[e.dataField] = args.value;
                        this.lockDmRecord(this.domain.dmData().dmRecord.dmsn);
                        this.isRowUpdated.set(true);
                        e.row.data.isDateExtendedUpdated = e.dataField === "dateExtended" ? true : e.row.data.isDateExtendedUpdated;
                        e.setValue(args.value);
                    }
                }
            }
        }

        return gridConfig;
    }

    loadTaskPlanGrid(): void {
        const dmData = this.domain.dmData();
        if (!this.domain.dmData || !dmData.dmRecord) {
            return;
        }
        let params: GTaskLoadRequestDTO = {
            "businessUnit":       this.userData.businessUnit,
            "masterBusinessUnit": this.userData.masterBusinessUnit,
            "loginId":            this.userData.loginId,
            "sn":                 dmData.dmRecord.dmsn,
            "moduleType":         'DM'
        };
        this.dmTaskPlanService.getGTaskPlanGridData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                let message = data.message;
                if (message && data.messageType === 'ERROR') {
					this.showWarningMessage(message);
                } else {
                    // convert to Boolean from String
                    this.dmTaskPlanGridData.set(data.taskPlanData);
                    this.prepareDmTaskPlanGridData(true);
                    this.taskPlanGridDataCopy.set(lodash.cloneDeep(this.dmTaskPlanGridData()));
                    this.updateViews();
                }
            });
    }

    updateViews(): void {
        let row = this.getSelectedRow();
        if (row) {
            this.updateMemoText(row);
            this.dispoTaskInsAttachSettings.update(s => { s.attachmentGrp = row.attachGrpTaskPlan; return s; });
            this.taskResultsAttachSettings.update(s => { s.attachmentGrp = row.attachGrpTaskResult; return s; });
            this.selectedRowIndex.set(this.dmTaskPlanGrid().getGridInstance().getRowIndexByKey(row));
        }
        if (listNullOrEmpty(this.dmTaskPlanGridData())) {
            this.dispoTaskInsAttachSettings.update(s => { s.isViewOnly = true; return s; });
            this.taskResultsAttachSettings.update(s => { s.isViewOnly = true; return s; });
        }
    }

    saveButtonClick(): void {
        const dmData = this.domain.dmData();
        if (!this.domain.dmData || !dmData.dmRecord) {
            this.navigate([this.fromState]);
        }
        let dataGrid = this.dmTaskPlanGrid().getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans(false, false, true).then(() => {
                this.isSaveButtonClicked.set(false);
                if (dmData.dmRecord.dmStatus == 'REL') {
                    let request: DmRecordGetRequestDTO = {
                        "dmsn":         this.dmData.dmRecord.dmsn,
                        "rowBu":        this.dmData.dmRecord.businessUnit,
                        "businessUnit": this.userData.businessUnit,
                    };
                    this.dmProcessService.getDmRecord(request)
                        .subscribe(data => {
                            if (!data.message || data.messageType === 'INFO') {
                                this.domain.setDmData(data);
				            }
                        });
                }
            });
        });
    }

    cancelAndNavBack(): void {
        this.isRowUpdated.set(false);
        this.navigate([this.fromState]);
    }

    closeAndNavBack(): void {
        if (this.isRowUpdated()) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            if (this.domain.dmData().dmRecord.dmStatus == 'REL') {
                this.navigate(['/app/documentmanagement/dmprocess/dmrelease']);
            } else {
                this.navigate([this.fromState]);
            }
        }
    }

    setEditorConfigForTaskPlan(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane._dxInstance = instance;
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateTaskPlanText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.taskPlanComments(), editorConfig);
    }

    setEditorConfigForTaskCodeSelect(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane._dxInstance = instance;
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.dmTaskCodeComments(), editorConfig);
    }

    setEditorConfigForTemplateSelect(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane._dxInstance = instance;
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.dmTaskTemplateComments(), editorConfig);
    }

    setEditorConfigForResultText(): void {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250; // Height you want to specify
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane._dxInstance = instance;
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateResultText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.resultsComments(), editorConfig);
    }

    updateMemoText(rowData: GTaskPlanDTO): void {
        let taskPlanTextReqDto: MemoRequestDTO = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         rowData.taskPlanMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (taskPlanTextReqDto.mtsn != null && taskPlanTextReqDto.mtsn != 0) {
            this.dmTaskPlanService.getMemoText(taskPlanTextReqDto)
                .subscribe(data => {
                    this.taskPlanText.set(data.text);
                });
        } else {
            this.taskPlanText.set('');
        }

        let resultTextReqDto: MemoRequestDTO = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         rowData.taskResultMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (resultTextReqDto.mtsn != null && resultTextReqDto.mtsn != 0) {
            this.dmTaskPlanService.getMemoText(resultTextReqDto)
                .subscribe(data => {
                    this.resultsText.set(data.text);
                });
        } else {
            this.resultsText.set('');
        }
    }

    saveTaskPlans(hideLoadPanel: boolean = false, fromInsertTask: boolean = false, isSaveButtonClicked: boolean = false): Promise<void> {
        const dmData = this.domain.dmData();
        if (!this.domain.dmData || !dmData.dmRecord) {
            return Promise.resolve();
        }
        return this.dateExtendedValidation().then(isValid => {
            if (isValid) {
                this.isSaveButtonClicked.set(isSaveButtonClicked);

                // TODO: Fix hlog usage - $log.info('saveTaskPlans');
                this.dmTaskPlanGridData().forEach(row => {
                    row.dateActionDue = dateToFrmtDateDetailed(row.dateActionDue);
                    row.dateExtended = dateToFrmtDateDetailed(row.dateExtended);
                });

                let request: GTaskPlanUpdateDTO = {
                    "businessUnit": this.userData.businessUnit,
                    "sn": dmData.dmRecord.dmsn,
                    "moduleType": 'DM',
                    "loginId": this.userData.loginId,
                    "gTaskPlans": this.dmTaskPlanGridData(),
                };
                firstValueFrom(this.dmTaskPlanService.saveGTaskPlans(request, hideLoadPanel))
                    .then(data => {
                        // TODO: Fix hlog usage - $log.info('Received saveDmTaskPlans: ', data);
                        let message = data.message;
                        if (message) {
                            this.showWarningMessage(message);
                        } else {
                            if (this.domain.dmData().dmRecord.dmStatus == 'REL') {
                                this.recordIsViewOnly.set(true);
                                this.addDeleteDisable.set(true);
                                this.reSeqDisable.set(true);
                            }
                            this.dmTaskPlanGridData.set(data.gtaskPlans);
                            this.isRowUpdated.set(false);
                            this.prepareDmTaskPlanGridData(isSaveButtonClicked);
                            this.updateDmWhereUsedList();
                            this.taskPlanGridDataCopy.set(lodash.cloneDeep(this.dmTaskPlanGridData()));
                            this.updateViews();
                            this.fillMemoText();
                            this.unlockDocument();
                            this.dmRecordLocked.set(false);
                        }
                    });
            }
        });

    }

    dateExtendedValidation (): Promise<boolean> {
        let isDateExtendedUpdated = false;
        let index = -1;
        for (let i = 0;i < this.dmTaskPlanGridData().length;i++) {
            if ( this.dmTaskPlanGridData()[i].dateExtended && this.dmTaskPlanGridData()[i].dateActionDue ) {
                let dateExtended = frmtDateToDate( lodash.clone( this.dmTaskPlanGridData()[i].dateExtended ) );
                let dateActionDue = frmtDateToDate( lodash.clone( this.dmTaskPlanGridData()[i].dateActionDue ) );
                if ( dateExtended < dateActionDue ) {
                    this.warningMessage = this.getVariMessage("DATE_EXTENDED_LOWER_THAN_DATE_ACTION_DUE") + " " + this.dmTaskPlanGridData()[i].taskCode + " " + this.getVariMessage("W_TASKSEQ") + " " + this.dmTaskPlanGridData()[i].taskSequence;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    setTimeout(() => {
                        this.refocusGridRow(this.dmTaskPlanGridData()[i], "dateExtended");
                    })
                    return Promise.resolve(false);
                }
            }
            if (isNullOrUndefined(this.dmTaskPlanGridData()[i].tpsn)) {
                if (this.dmTaskPlanGridData()[i].dateExtended && this.dmTaskPlanGridData()[i].isDateExtendedUpdated) {
                    isDateExtendedUpdated = true;
                    index = i;
                }
            } else {
                let tpsn = this.dmTaskPlanGridData()[i].tpsn;
                index = this.taskPlanGridDataCopy().findIndex(taskPlan => taskPlan.tpsn == tpsn);
                if (index == -1 || !this.dmTaskPlanGridData()[i].isDateExtendedUpdated) {
                    continue;
                }
                let dateExtendedValue = this.taskPlanGridDataCopy()[index].dateExtended ? dateToFrmtDate(new Date(this.taskPlanGridDataCopy()[index].dateExtended)) : null;
                let updatedDateExtendedValue = this.dmTaskPlanGridData()[i].dateExtended ? dateToFrmtDate(new Date(this.dmTaskPlanGridData()[i].dateExtended)) : null;
                if (updatedDateExtendedValue && (dateExtendedValue != updatedDateExtendedValue)) {
                    isDateExtendedUpdated = true;
                    break;
                }
            }
        }
        if (this.dmData.dmType.requireCommentOnDateExtended == 'T' && isDateExtendedUpdated) {
            this.dateExtendedRecordIndex.set(index);
            this.reasonDateExtended.set('');
            this.taskPlanCommon.loadComponent().then((element) => {
                element.showReasonDateExtendedCommentModal();
            });
            return Promise.resolve(false);
        }
        return Promise.resolve(true);
    }

    reasonDateExtendedModalClosed(reasonDateExtendedModalEvent: ReasonDateExtendedModalClosedEvent): void {
        if (reasonDateExtendedModalEvent.okClicked) {
            this.dmTaskPlanGridData()[this.dateExtendedRecordIndex()].reasonDateExtended = reasonDateExtendedModalEvent.reason;
            this.dmTaskPlanGridData()[this.dateExtendedRecordIndex()].isDateExtendedUpdated = false;
            this.saveTaskPlans();
        } else {
            this.refocusGridRow(this.dmTaskPlanGridData()[this.dateExtendedRecordIndex()], "dateExtended");
        }
    }

    refocusGridRow(focusedRowData: GTaskPlanDTO, focusedCellKey: string, shouldEditCell: boolean = false): void {
        let dataGrid = this.dmTaskPlanGrid().getGridInstance();
        let index = dataGrid.getRowIndexByKey(focusedRowData);
        this.selectedRowIndex.set(index);
        this.isRowFocusedAfterWarning.set(true);
        //After executing next two lines, the onSelectionChanged event triggers. To prevent re-calling saveTasPlans from onSelectionChanged, we use the isRowFocusedAfterWarning flag.
        dataGrid.clearSelection();
        dataGrid.selectRows([focusedRowData], false);
        this.isRowFocusedAfterWarning.set(false);

        if(!isNullOrEmpty(focusedCellKey)) {
            dataGrid.focus(dataGrid.getCellElement(index, focusedCellKey));
            if(shouldEditCell) {
                dataGrid.editCell(index, focusedCellKey);
            }
        }
    }

    updateTaskPlanText(): void {
        if (!this.dmRecordLocked()) {
            super.lockDmRecord(this.domain.dmData().dmRecord.dmsn);
            this.dmRecordLocked.set(true);
        }
        // TODO: Fix hlog usage - $log.info('updateTaskPlanText ');
        let row = this.getSelectedRow();
        if (row != null) {
            row.isTaskPlanTextRevised = 'T';
            row.taskPlanText = lodash.cloneDeep(this.taskPlanText());
            this.isRowUpdated.set(true);
        }
    }

    updateResultText(): void {
        if (!this.dmRecordLocked()) {
            super.lockDmRecord(this.domain.dmData().dmRecord.dmsn);
            this.dmRecordLocked.set(true);
        }
        // TODO: Fix hlog usage - $log.info('updateResultText ');
        let row = this.getSelectedRow();
        if (row != null) {
            row.isTaskResultTextRevised = 'T';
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

    prepareDmTaskPlanGridData(isSortGridData: boolean = false): void {
        if (isSortGridData) {
            this.dmTaskPlanGridData.set(lodash.sortBy(this.dmTaskPlanGridData(), 'taskSequence'));
        }

        for (var i = 0; this.dmTaskPlanGridData() && i < this.dmTaskPlanGridData().length; i++) {
            this.dmTaskPlanGridData()[i].isTaskPlanTextRevised = 'F';
            this.dmTaskPlanGridData()[i].isTaskResultTextRevised = 'F';
        }
    }

    saveTaskPlanAttachments(attachmentGrp: number): void {
        let row = this.getSelectedRow();
        if (row != null) {
            this.lockDmRecord(this.domain.dmData().dmRecord.dmsn);
            this.dmRecordLocked.set(true);
            row.attachGrpTaskPlan = attachmentGrp;
            this.isRowUpdated.set(true);
            this.saveTaskPlans(true);
            this.isRowUpdated.set(false);
        }
    }

    saveResultAttachments(attachmentGrp: number): void {
        let row: GTaskPlanDTO = this.getSelectedRow();
        if (row != null) {
            this.lockDmRecord(this.domain.dmData().dmRecord.dmsn);
            this.dmRecordLocked.set(true);
            row.attachGrpTaskResult = attachmentGrp;
            this.isRowUpdated.set(true);
            this.saveTaskPlans(true);
            this.isRowUpdated.set(false);
        }
    }

    getSelectedRow(): GTaskPlanDTO {
		let selectedRows = this.dmTaskPlanGrid().getGridInstance().getSelectedRowsData();
		return selectedRows ? selectedRows[0] : null;
    }

    deleteTasks(): void {
        super.lockDmRecord(this.domain.dmData().dmRecord.dmsn);
        this.dmRecordLocked.set(true);
        let dataGrid = this.dmTaskPlanGrid().getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        for (let dataIndex = 0; dataIndex < selectedRows.length; dataIndex++) {
            let selectedRowIndex = this.dmTaskPlanGridData().indexOf(selectedRows[dataIndex]);
            this.dmTaskPlanGridData().splice(selectedRowIndex, 1);
        }
        this.saveTaskPlans(true);
    }

    completeOrReopenTasks(): void {
        const dmData = this.domain.dmData();
        if (!this.domain.dmData || !dmData.dmRecord ||  !this.dmTaskPlanGridContainer) {
            return;
        }
        let dataGrid = this.dmTaskPlanGrid().getGridInstance();
        if (dataGrid) {
            let selectedRows = dataGrid.getSelectedRowsData();
            let selectedRowsCopy = lodash.cloneDeep(selectedRows);

            if (selectedRowsCopy.length > 0) {
                super.lockDmRecord(dmData.dmRecord.dmsn);
                this.dmRecordLocked.set(true);
                let request: GTaskPlanUpdateDTO = {
                    "businessUnit": this.userData.businessUnit,
                    "sn":           dmData.dmRecord.dmsn,
                    "moduleType":   'DM',
                    "loginId":      this.userData.loginId,
                    "gTaskPlans":   selectedRowsCopy
                };

                this.dmTaskPlanService.completeOrReopenTasks(request)
                    .subscribe(data => {
                        let message = data.message;
                        if (message) {
							this.showWarningMessage(message);
                        } else {
                            if (this.domain.dmData().dmRecord.dmStatus == 'REL') {
                                this.recordIsViewOnly.set(true);
                                this.addDeleteDisable.set(true);
                                this.reSeqDisable.set(true);
                            }
                            this.dmTaskPlanGridData.set(data.gtaskPlans);
                            this.prepareDmTaskPlanGridData();
                            this.taskPlanGridDataCopy.set(lodash.cloneDeep(this.dmTaskPlanGridData()));
                            this.updateViews();
                            this.fillMemoText();
                        }
                    });
            }
        }
    }

    insertTaskByDmTaskCodes(): void {
        // TODO: Fix hlog usage - $log.info('insertTask');
        super.lockDmRecord(this.domain.dmData().dmRecord.dmsn);
        let dataGrid = this.dmTaskCodesGrid().getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        let lastSequence = Math.max(this.findLastSequenceNumber(), 1);
        let row = this.getSelectedRow();
        if (row) {
            lastSequence = row.taskSequence;
        }
        let selectedRowsCopy = lodash.cloneDeep(selectedRows);
        this.updateAttachmentAndMemoText(selectedRowsCopy, lastSequence);
    }

    insertTasksUsingTemplate(): void {
        // TODO: Fix hlog usage - $log.info('insertTask Template');
        super.lockDmRecord(this.domain.dmData().dmRecord.dmsn);
        hideModal('#taskPlanTemplateSelect');
        let lastSequence = 0;
        let selectedRowsCopy = lodash.cloneDeep(this.taskPlanTemplateLower());
        this.updateAttachmentAndMemoText(selectedRowsCopy, lastSequence);
    }

    insertTask(selectedRows: GTaskPlanTemplateLowerDetailsDTO[], lastSequence: number) {
        if (!selectedRows) {
            return;
        }

        for (var i = 0; i < selectedRows.length; i++) {
            // Use the task sequence from the task plan template when lastSequence is 0
            let taskSequence = lastSequence == 0? selectedRows[i].taskSequence : lastSequence;
            let taskObject = {
                "index":                   0,
                "assignTo":                null,
                "attachGrpTaskPlan":       selectedRows[i].attachGrpTaskPlan,
                //"attachGrpResult":       0,
                "businessUnit":            this.userData.businessUnit,
                "dateActionDue":           null,
                "dateExtended":            null,
                "dateModified":            null,
                "escsn":                   null,
                "extendedBy":              null,
                "isTaskResultTextRevised": "F",
                "isTaskPlanTextRevised":   selectedRows[i].dmTaskCodeText ? "T" : "F",
                "lastEscLoginid":          null,
                "sn":                      this.domain.dmData().dmRecord.dmsn,
                "moduleType":              "DM",
                "nextEscDate":             null,
                "parentTpsn":              0,
                "predecessorId":           0,
                "taskResultMtsn":          0,
                "revision":                1,
                "taskCode":                selectedRows[i].taskCode,
                "taskDesc":                selectedRows[i].taskDesc,
                "taskId":                  1,
                "taskPlanMtsn":            0,
                "taskSequence":            taskSequence,
                "tpsn":                    0,
                "whoModified":             this.userData.loginId,
                "resultsText":             '',
                "taskPlanText":            selectedRows[i].dmTaskCodeText ? selectedRows[i].dmTaskCodeText : null,
                "taskPlanType":            selectedRows[i].taskPlanType ? selectedRows[i].taskPlanType : null,
                "header":                  selectedRows[i].header ? selectedRows[i].header : 'F',
                //"isEditable":            true
            };
            this.dmTaskPlanGridData().push(taskObject);
        }
        this.saveTaskPlans(true, true);
    }

    updateAttachmentAndMemoText(selectedRows: GTaskPlanTemplateLowerDetailsDTO[], lastSequence: number): void {
        let promiseList = [];
        selectedRows.forEach((rowData) => {
            if (rowData.attachGrpTaskPlan) {
                var copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                    "copyFromAttachmentDTO": {},
                    "copyToAttachmentDTO":   {}
                };
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'G';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = rowData.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = rowData.attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'G';
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.userData.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;
                let promise = firstValueFrom(this.dmTaskPlanService.copyAttachments(copyAttachmentsDTO))
                    .then(result => {
                        rowData.attachGrpTaskPlan = result;
                    });
                promiseList.push(promise);
            }
        });
        selectedRows.forEach((rowData) => {
            if (rowData.taskPlanMtsn) {
                let dmTaskCodeTextReqDto: MemoRequestDTO = {
                    "moduleType":   "G",
                    "rStatus":      "A",
                    "mtsn":         rowData.taskPlanMtsn,
                    "businessUnit": rowData.businessUnit
                };
                if (dmTaskCodeTextReqDto.mtsn != null && dmTaskCodeTextReqDto.mtsn != 0) {
                    let promise = firstValueFrom(this.dmTaskPlanService.getMemoText(dmTaskCodeTextReqDto))
                        .then(data => {
                            rowData.dmTaskCodeText = data.text;
                        });
                    promiseList.push(promise);
                } else {
                    rowData.dmTaskCodeText = '';
                }
            }
        });
        Promise.all(promiseList).then(() => {
            this.insertTask(selectedRows, lastSequence);
        });
    }

    openDmTaskCodeGrid(): void {
        this.dmTaskCodesGridData.set(this.dmTaskCodeList);
        this.dmTaskCodesGridConfig.set(this.getDmTaskCodesGridConfig());
        showModal('#DmTaskCodeSelect');
    }

    getDmTaskCodesGridConfig(): TipGridConfig<GTaskCode> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.dmTaskCodesGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.dmTaskPlanService.getDmTaskCodesGridColumns(this.lang());
        gridConfig.paging = {
            "pageSize": 5
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = this.dmTaskCodesGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                let dmTaskCodeRowData = e.component.getSelectedRowsData()[0];
                // TODO: Fix hlog usage - $log.info('onContentRead getDmTaskCodesGridConfig', dmTaskCodeRowData);
                this.dmTaskPlanCodeAttachSettings.update(s => { s.attachmentGrp = dmTaskCodeRowData.attachGrpTaskPlan; return s; });
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRowsByIndexes([e.rowIndex]);
                let dmTaskCodeRowData = e.data;
                this.dmTaskPlanCodeAttachSettings.update(s => { s.attachmentGrp = dmTaskCodeRowData.attachGrpTaskPlan; return s; });
            }
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            this.loadDmTaskCodeMemoText(e);
        };
        return gridConfig;
    }

    loadDmTaskCodeMemoText(e: SelectionChangedEvent): void {
        e.currentSelectedRowKeys.forEach((rowData) => {
            let dmTaskCodeTextReqDto: MemoRequestDTO = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": rowData.businessUnit
            };
            if (dmTaskCodeTextReqDto.mtsn != null && dmTaskCodeTextReqDto.mtsn != 0) {
                this.dmTaskPlanService.getMemoText(dmTaskCodeTextReqDto)
                    .subscribe(data => {
                        this.dmTaskCodeText.set(data.text);
                    });
            } else {
                this.dmTaskCodeText.set('');
            }
        });
    }

    findLastSequenceNumber(): number {
        let sequences: number[] = [];
        let lastSequenceNumber: number = 0;
        if (this.dmTaskPlanGridData()) {
            for (var i = 0; i < this.dmTaskPlanGridData().length; i++) {
                sequences.push(this.dmTaskPlanGridData()[i].taskSequence);
            }
            if (sequences.length > 0) {
                lastSequenceNumber = Math.max.apply(null, sequences);
            }
        }
        return lastSequenceNumber;
    }

    openTaskPlanTemplatesGrid(): void {
        this.taskPlanTemplates.set([]);
        this.taskPlanTemplateLower.set([]);
        this.taskPlanTemplateUpperGridConfig.set(this.getTaskPlanTemplateUpperGridConfig());
        this.taskPlanTemplateLowerGridConfig.set(this.getTaskPlanTemplateLowerGridConfig());
        let request: GTaskPLanTemplateListRequestDTO = {
            "appliesToDM":  "T",
            "businessUnit": this.userData.businessUnit
        };
        this.dmTaskPlanService.getTaskPlanTemplate(request)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: taskPlanTemplates', data);
                if (data.message) {
					this.showWarningMessage(data.message);
                } else {
                    this.taskPlanTemplates.set(data.taskPlanTemplates);
                }
            });
        showModal('#taskPlanTemplateSelect');
    }

    getTaskPlanTemplateUpperGridConfig(): TipGridConfig<GTaskPlanTemplateDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateUpperGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.dmTaskPlanService.getTaskPlanGridTemplateUpperColumns(this.lang());
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            let rows = e.component.getSelectedRowsData();
            this.taskPlanTemplateLower.set(rows[0].gtaskPlanTemplateLower);
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig(): TipGridConfig<GTaskPlanTemplateLowerDetailsDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateLowerGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.dmTaskPlanService.getTaskPlanGridTemplateLowerColumns(this.lang());
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                let dmTaskCodeRowData = e.component.getSelectedRowsData()[0];
                // TODO: Fix hlog usage - $log.info('onContentRead Template', dmTaskCodeRowData);
                if (dmTaskCodeRowData) {
                    this.dmTaskTemplateCodeAttachSettings.update(s => { s.attachmentGrp = dmTaskCodeRowData.attachGrpTaskPlan; return s; });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let dmTaskCodeRowData = e.data;
                this.dmTaskTemplateCodeAttachSettings.update(s => { s.attachmentGrp = dmTaskCodeRowData.attachGrpTaskPlan; return s; });
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged Template', e);
            this.loadDmTaskTemplateCodeMemoText(e);
        };

        return gridConfig;
    }

    loadDmTaskTemplateCodeMemoText(e: SelectionChangedEvent) {
        e.currentSelectedRowKeys.forEach((rowData) => {
            let dmTaskTemplateCodeTextReqDto: MemoRequestDTO = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (dmTaskTemplateCodeTextReqDto.mtsn != null && dmTaskTemplateCodeTextReqDto.mtsn != 0) {
                this.dmTaskPlanService.getMemoText(dmTaskTemplateCodeTextReqDto)
                    .subscribe(data => {
                        rowData.dmTaskCodeText = data.text;
                        this.dmTaskTemplateCodeText.set(data.text);
                    });
            } else {
                this.dmTaskTemplateCodeText.set('');
                rowData.dmTaskCodeText = '';
            }
        });
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        switch (eventType) {
            case "stateChange":
                if (transitionInfo) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    const dmData = this.domain.dmData();
                    if (!this.domain.isFromUIConfiguration && !this.domain.saveDataDisable() && dmData.dmRecord && dmData.dmRecord.dmsn) {
                        this.goingToStateWithoutSaving =  transitionInfo.goingToState;
                        //added because state reload is used on cancel changes
                        let warningMessage = this.lang().WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        this.domain.saveDataDisable.set(true);
                                        this.domain.resetDmData();
                                        this.navigate([this.goingToStateWithoutSaving]);
                                    }
                                }
                            });
                        return false;
                    }

                    if (this.isRowUpdated()) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
					    return false;
                    }
                }
                super.cleanup();
                if (!transitionInfo.goingToState.includes("/dmprocess") || transitionInfo.goingToState.includes("/dmprocess/dmlist")) {
                    this.unlockDocument();
                    this.dmRecordLocked.set(false);
                }
                //this.domain.lockedByOther = false;
                const dmData1 = this.domain.dmData();
                if (dmData1.dmRecord && dmData1.dmRecord.dmsn > 0 && this.notificationService) {
                    this.notificationService.unsubscribe("DM" + dmData1.dmRecord.dmsn + this.userData.businessUnit, this);
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                this.unlockDocument(true);
                this.dmRecordLocked.set(false);
                const dmData2 = this.domain.dmData();
                if (dmData2.dmRecord && dmData2.dmRecord.dmsn > 0 && this.notificationService) {
                    this.notificationService.unsubscribe("DM" + dmData2.dmRecord.dmsn + this.userData.businessUnit, this);
                }
        }
        return true;
    }

    openZoomMemoForm: TipQaUiEvent = (e, element) => {
        this.zoomElement.set(element);
        this.zoomElement().isReadOnly = this.isSelectedTaskViewOnly();
        this.zoomMemoForm().openZoomMemoForm(element)
    }

    openPersonApprovalGroupModal(rowIndex: number) {
        let datagrid = this.dmTaskPlanGrid().getGridInstance();
        this.gridKey.set(datagrid.getKeyByRowIndex(rowIndex));
        let supplierRestObj: any = this.getSupplieRestObj();
        this.domain.reassignFindFormSettings = {
            fromModule: "LOGIN_OR_APPROVAL_GROUP",
            parentType: null,
            showCCLoginFld: false,
            supplierRestObj: supplierRestObj,
            context: this,
            approvalOnly: false
        }
        this.domain.reassignFindForm.loadComponent()
            .then(element => {
                element.showPersonApprovalFindForm(false);
            })
    }

    approvalGroupFindFormGridClickOK(selectedRow: AssigneeRecordDataDTO[]): void {
        if (selectedRow && selectedRow[0] && this.gridKey()) {
            if (selectedRow[0].apprGrp || selectedRow[0].description) {
                this.gridKey().assignTo = selectedRow[0].apprGrp;
            } else if (selectedRow[0].loginId) {
                this.gridKey().assignTo = selectedRow[0].loginId;
            }
            super.lockDmRecord(this.domain.dmData().dmRecord.dmsn);
        }
    }

    disableTextArea(): boolean {
        return this.taskPlanReadOnly();
    }

    openDmTaskCodeFindForm(rowIndex: number): void {
        let datagrid = this.dmTaskPlanGrid().getGridInstance();
        this.gridKey.set(datagrid.getKeyByRowIndex(rowIndex));
        this.dmTaskCodeFindForm.loadComponent().then(element => element.showFindForm("DM", false))
    }

    dmTaskCodeFindFormGridClickOK(data: DmTaskCodeFindFormEvent): void {
        if (data && data.length > 0) {
            this.gridKey().taskCode = data[0].taskCode;
            this.gridKey().taskDesc = data[0].taskDesc;
            this.gridKey().header = data[0].header;
        }
    }

    onCellValueChanged(options, event) {
        super.lockDmRecord(this.domain.dmData().dmRecord.dmsn);
        this.isRowUpdated.set(true);
		options.setValue(event.value);
	}

    updateDmWhereUsedList(): void {
        const taskInsSettings = this.taskInsAttachment().settings();
        const resultsSettings = this.resultsAttachment().settings();
        this.dispoTaskInsAttachSettings.set({
            ...taskInsSettings,
            prevAttachGrp: taskInsSettings.attachmentGrp,
            dmWhereUsedDTOList: []
        });
        this.taskResultsAttachSettings.set({
            ...resultsSettings,
            prevAttachGrp: resultsSettings.attachmentGrp,
            dmWhereUsedDTOList: []
        });
        for (let savedRow of this.dmTaskPlanGridData()) {
            let prevRow = this.taskPlanGridDataCopy()?.find(row => row.tpsn == savedRow.tpsn);
            if (!prevRow || savedRow.attachGrpTaskPlan != prevRow.attachGrpTaskPlan) {
                this.dispoTaskInsAttachSettings().dmWhereUsedDTOList.push({
                    prevAttachGrp:   prevRow ? prevRow.attachGrpTaskPlan : 0,
                    attachmentGrp:   savedRow.attachGrpTaskPlan ?? 0,
                    moduleType:      this.taskResultsAttachSettings().moduleType,
                    whereUsedModule: MODULE_NAME.DM,
                    businessUnit:    this.taskResultsAttachSettings().businessUnit,
                    critTaskSerial:  savedRow.taskCode,
                    attachBarName:   "Disposition Task Instructions",
                    seqSuppNum:      this.domain.dmData().dmRecord.dmsn?.toString()
                });
            }
            if (!prevRow || savedRow.attachGrpTaskResult != prevRow.attachGrpTaskResult) {
                this.taskResultsAttachSettings().dmWhereUsedDTOList.push({
                    prevAttachGrp:   prevRow ? prevRow.attachGrpTaskResult : 0,
                    attachmentGrp:   savedRow.attachGrpTaskResult ?? 0,
                    moduleType:      this.taskResultsAttachSettings().moduleType,
                    whereUsedModule: MODULE_NAME.DM,
                    businessUnit:    this.taskResultsAttachSettings().businessUnit,
                    critTaskSerial:  savedRow.taskCode,
                    attachBarName:   "Task Plan Results",
                    seqSuppNum:      this.domain.dmData().dmRecord.dmsn?.toString()
                });
            }
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.dispoTaskInsAttachSettings(), this.taskResultsAttachSettings()],
            this.taskInsAttachment().attachmentService,
            this.taskInsAttachment().lang()
        );
    }

    taskSequenceChanged(e: NumberBoxValueChangedEvent, options: ColumnEditCellTemplateData): void {
        // TODO: Fix hlog usage - $log.info('taskSequenceChanged', e, options);
        if(this.validateTaskSequence(e, options)) {
            options.setValue(e.value);
            this.isRowUpdated.set(true);
        }
    }

    validateTaskSequence(e: NumberBoxValueChangedEvent, options: ColumnEditCellTemplateData): boolean {
        if (isNullOrEmpty(e.value)) {
            let cellElement: HTMLElement = GridComponent.getCellElement(options);
            let rowIndex: number = options.rowIndex;
            this.showMessageBox("INVALID_TASK_SEQUENCE", MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = this.dmTaskPlanGrid().getGridInstance();
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "taskSequence");
            });
            return false;
        }
        return true;
    }

    completeDisabled(): boolean {
        // Guard: Check if grid is initialized
        if (!this.dmTaskPlanGrid()?.dataGrid) {
            return true;
        }
        return TaskPlanUtil.isCompleteDisabled(this.dmTaskPlanGrid(), this.addDeleteDisable(), (row) => this.isTaskCompleted(row));
    }

    deleteDisabled(): boolean {
        // Guard: Check if grid is initialized
        if (!this.dmTaskPlanGrid()?.dataGrid) {
            return true;
        }
        return TaskPlanUtil.isDeleteDisabledForMultiple(this.dmTaskPlanGrid(), this.addDeleteDisable(), (row) => this.isTaskCompleted(row));
    }

    isSelectedTaskViewOnly(): boolean {
        // Guard: Check if grid is initialized
        if (!this.dmTaskPlanGrid()?.dataGrid) {
            return false;
        }
        return TaskPlanUtil.isSelectedTaskViewOnly(this.dmTaskPlanGrid(), false, (row) => this.isTaskCompleted(row));
    }

    isTaskEditable(row: GTaskPlanDTO): boolean {
        return TaskPlanUtil.isTaskEditable(row, true, (row) => this.isTaskCompleted(row));
    }

    isTaskCompleted(row: GTaskPlanDTO): boolean {
        return Boolean(row?.dateVerified && row?.verifiedBy);
    }
}
