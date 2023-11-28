import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import lodash from "lodash";
import $log from 'hlog';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { TipQaUiElement } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { AdvProductQualityDomain, ExtendedApqRecord } from "../advProductQuality.domain";
import { AdvProductQualityService } from "../advProductQuality.svc";
import { AdvProductQualityCommonController } from "../advProductQualityCommon.controller";
import { ApqTaskPlanService } from "./apqTaskPlan.svc";
import { isNullOrEmpty, isNullOrEmptyZeroAsNotNull } from "src/sm_client/app/utils/objectUtils";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { dateToFrmtDateDetailed } from "src/sm_client/app/utils/dateUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { GTaskCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/gTaskCodeReqeustDTO.model";
import { GTaskCode } from "src/sm_client/app/common/dataservice/domain/gTaskCode.model";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ColumnEditCellTemplateData, RowDraggingReorderEvent, SelectionChangedEvent } from "devextreme/ui/data_grid";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { GTaskPlanTemplateDTO } from "src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateDTO.model";
import { GTaskPLanTemplateListRequestDTO } from "src/sm_client/app/common/dataservice/dto/gTaskPLanTemplateListRequestDTO.model";
import { GTaskPlanTemplateLowerDetailsDTO } from "src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateLowerDetailsDTO.model";
import { AttachmentCopyRequestDTO } from "src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model";
import { ReassigneeFindFormComponent } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { AssigneeRecordDataDTO } from "src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model";
import { DmTaskCodeFindFormComponent, DmTaskCodeFindFormEvent } from "../../common/findFormAngular/dmTaskCodeFindForm/dmTaskCodeFindForm.component";
import moment from "moment";
import { TipInfoDrilldownComponent } from "../../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { TipZoomMemoFormComponent } from "../../common/tipZoomMemoForm/tipZoomMemoForm.component";
import { InfoDrilldownRequestDTO } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { ApqTaskPlanSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqTaskPlanSaveRequestDTO.model";
import { ApqTaskPlanDTO } from "src/sm_client/app/common/dataservice/dto/apqTaskPlanDTO.model";
import { ApqTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqTypeRequestDTO.model";
import { ApqTypeTaskPlanTempRelDTO } from "src/sm_client/app/common/dataservice/dto/apqTypeTaskPlanTempRelDTO.model";
import { ValueChangedEvent } from "devextreme/ui/text_box";
import { ValueChangedEvent as NumberBoxValueChangedEvent } from "devextreme/ui/number_box";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../common/enums-angular";
import { isNullOrUndefined } from "../../../utils/objectUtils";

@Component({
    templateUrl: "./apqTaskPlan.html",
    selector: 'apq-task-plan'
})
export class ApqTaskPlanComponent extends AdvProductQualityCommonController implements OnInit, OnDestroy, AfterViewInit {
    thisContext: ApqTaskPlanComponent;
    currentSelectedRecordApqType: string;
    isHeaderTask: boolean;
    forceLoadApqTaskRelatedMemo: boolean;
    isModified: boolean;
    apqRecord: ExtendedApqRecord;
    apqTaskCodeList: GTaskCode[];
    apqTypeTaskPlanTempRelList: ApqTypeTaskPlanTempRelDTO[];
    gridCanEdit: boolean;
    isScreenViewOnly: boolean;
    isTaskPlanRestrictToClose: boolean;
    restrictedDiffLoginApprovalCompletion: boolean;
    taskDescriptionComment: TipQaUiElement;
    taskResultsComment: TipQaUiElement;
    selectedApqTaskPlanRowIndex: number;
    indexNeedsToBeSelectedAfterUpdate: number;
    isTaskPlanGridCellUpdating: boolean;
    
    apqTaskPlanGridContainer: string;
    apqTaskPlanGridGenericName: string;
    apqTaskPlanGridConfig: TipGridConfig<ApqTaskPlanDTO>;
    apqTaskPlanGridHelper: GridHelper;
    apqTaskPlanGridData: ApqTaskPlanDTO[];
    @ViewChild('apqTaskPlanGrid') apqTaskPlanGrid: GridComponent;
    @ViewChild('taskDescriptionComponent') taskDescriptionComponent: DxHtmlEditorComponent;
    taskDescriptionAttachSettings: TipAttachmentSettings;
    @ViewChild('taskResultComponent') taskResultComponent: DxHtmlEditorComponent;
    taskResultsAttachSettings: TipAttachmentSettings;
    currentSelectedTask: ApqTaskPlanDTO;
    apqTaskTemplateAttachSettings: TipAttachmentSettings;
    
    apqTaskCodeGridContainer: string;
    apqTaskCodeGridData: GTaskCode[];
    apqTaskCodeGridConfig: TipGridConfig<GTaskCode>;
    apqTaskCodeAttachSettings: TipAttachmentSettings;
    @ViewChild('apqTaskCodeGrid') apqTaskCodeGrid: GridComponent;
    apqTaskCodeText: string;
    @ViewChild('apqTaskCodeTextComponent') apqTaskCodeTextComponent: DxHtmlEditorComponent;

    taskPlanTemplateUpperGridContainer: string;
    taskPlanTemplateUpper: GTaskPlanTemplateDTO[];
    taskPlanTemplateUpperGridConfig: TipGridConfig<GTaskPlanTemplateDTO>;
    @ViewChild('taskPlanTemplateUpperGrid') taskPlanTemplateUpperGrid: GridComponent;
    taskPlanTemplateLowerGridContainer: string;
    taskPlanTemplateLower: GTaskPlanTemplateLowerDetailsDTO[];
    taskPlanTemplateLowerGridConfig: TipGridConfig<GTaskPlanTemplateLowerDetailsDTO>;
    @ViewChild('taskPlanTemplateLowerGrid') taskPlanTemplateLowerGrid: GridComponent;
    apqTaskTemplateText: string;
    loginIdFindFormClickIndex: any;
    occurrence: any;
    effectiveness: any;
    organization: any;
    riskAssessmentLevel: any;
    riskDesc: any;
    riskMitigations: any;
    riskModalModified: boolean;
    currentSelectedApqTaskPlanRow: ApqTaskPlanDTO = {};
    rowIndexForTaskCodeFindForm: any;
    taskPlanGridDataCopy: ApqTaskPlanDTO[];
    zoomDataSource: any = {
        "taskDescText": ""
    };
    zoomResultDataSource: any = {
        "taskResultsText": ""
    }

    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }

    @ViewChild(DmTaskCodeFindFormComponent) dmTaskCodeFindForm: DmTaskCodeFindFormComponent;
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDownComponent.componentSetter(element);
    }
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChild('taskDescriptionAttachmentComponent') taskDescriptionAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('taskResultAttachmentComponent') taskResultAttachmentComponent: TipAttachmentBarComponent;
    
    constructor(public angularDataService: AngularDataService, public uiRouter: UIRouter,
        public domain: AdvProductQualityDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public advProductQualityService: AdvProductQualityService,
        private apqTaskPlanService: ApqTaskPlanService) {
        super( 'apqTaskPlan', angularDataService, uiRouter, domain, tipSharedService, notificationService, advProductQualityService);

        this.apqTaskPlanGridContainer = GRID_CONTAINERS_GENERIC_NAMES.APQ_TASK_PLAN_GRID_CONTAINER;
        this.apqTaskPlanGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.APQ_TASK_PLAN_GRID_GENERIC_NAME;
        this.apqTaskCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.APQ_TASK_CODE_GRID_CONTAINER;
        this.taskPlanTemplateUpperGridContainer = GRID_CONTAINERS_GENERIC_NAMES.APQ_TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER;
        this.taskPlanTemplateLowerGridContainer = GRID_CONTAINERS_GENERIC_NAMES.APQ_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER;
        this.taskPlanTemplateUpper = [];
        this.apqTypeTaskPlanTempRelList = [];
        this.currentSelectedRecordApqType = null;
        this.isHeaderTask = false;
        this.forceLoadApqTaskRelatedMemo = false;
        this.thisContext = this;
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService( this.domain, "APQ_RECORD_CHANGED", () => {
            if (this.isModified) {
                this.saveTaskPlans().then( () => {
                    this.isModified = false;
                    this.initializeScreen(true);
                });
            } else {
                this.initializeScreen(true);
            }
        } );

        this.deregisterTransitionOnStart();
        this.deregisterTransitionOnStart = this.uiRouter.transitionService.onBefore({to: "**"}, transition => {
            let failedRowData = null;
            this.apqTaskPlanGridData.forEach(row => {
                let validationMsg =  this.validateDueDateAssignedToforTaskCode(row, false);
    
                if(!isNullOrEmpty(validationMsg)){
                    if (!failedRowData) {
                        failedRowData = row;
                    }
                }
    
                if(validationMsg.length > 0 ){
                     this.tipSharedService.messageDialogBoxService.show(validationMsg, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                     this.isModified = false;
                     let dataGrid = this.apqTaskPlanGrid.getGridInstance();
                     let index = dataGrid.getRowIndexByKey(failedRowData);
                     dataGrid.editRow(index);
                 });
                 }
            });
            if(!isNullOrUndefined(failedRowData)){
                return false;
            }
            if (this.isModified) {
                let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            }
            return super.beforeTransitionStart(transition);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.apqTaskPlanGridHelper = new GridHelper(this.angularDataService, this.apqTaskPlanGridContainer, this.apqTaskPlanGridGenericName, this.apqTaskPlanGrid.getGridInstance());
        this.setEditorConfigTaskCodeText();
        this.setEditorConfigTaskDescription();
        this.setEditorConfigForTaskResults();
        this.initializeScreen(false);
        this.apqTaskPlanGridConfig = this.getApqTaskPlanGridConfig();
    }

    initializeScreen(loadGridData: boolean) {
        if (this.apqTaskPlanGrid) {
            this.apqTaskPlanGrid.getGridInstance().clearSelection();
        }
        this.apqRecord = this.domain.getApqRecord();
        this.apqTaskCodeList = [];
        this.taskPlanTemplateUpper = [];
        this.taskPlanTemplateLower = [];
        this.setApqTaskPlanGridEditPermission(!this.isScreenReadOnly() && this.apqRecord.apqStatus === "WP");
        this.isScreenViewOnly = !this.gridCanEdit;
        this.isTaskPlanRestrictToClose = false;
        this.restrictedDiffLoginApprovalCompletion = lodash.get(this.domain.apqData, 'apqType.restrictTaskCompletion', "F") == "T";

        if (this.domain.apqData.apqType.restrictTaskCompletion === 'T' && (this.userData.loginId !== this.apqRecord.apqWhoResp)) {
            this.isTaskPlanRestrictToClose = true;
        }

        this.taskDescriptionComment = {
            "id":            "taTask",
            "isReadOnly":    this.isScreenViewOnly,
            "dataSource":    this.zoomDataSource,
            "bindValue":     "taskDescText",
            "ngChangeEvent": this.updateTaskDescriptionText.bind(this)
        };

        this.taskResultsComment = {
            "id":            "taFollow",
            "isReadOnly":    this.isScreenViewOnly,
            "dataSource":    this.zoomResultDataSource,
            "bindValue":     "taskResultsText",
            "ngChangeEvent": this.updateTaskResultsText.bind(this)
        };

        this.selectedApqTaskPlanRowIndex = -1;
        this.indexNeedsToBeSelectedAfterUpdate = -1;
        this.isTaskPlanGridCellUpdating = false;

        this.getApqTaskCodeList();
        this.initAttachmentBars();
        if (loadGridData) {
            this.loadApqTaskPlanGrid();
        } else {
            this.apqTaskPlanGridData = this.domain.apqTaskPlanGridData;
            this.apqTaskPlanGridData = lodash.sortBy(this.domain.apqTaskPlanGridData, 'taskSequence');
            this.prepareApqTaskPlanGridData();
        }

        if (this.apqRecord && this.apqRecord.apqsn > 0) {
            this.subscribeForRecordLockNotification();
        }
    }

    getAllEditableAttachmentComponents() {
        return [this.taskDescriptionAttachmentComponent, this.taskResultAttachmentComponent];
    }

    getApqTaskPlanGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.apqTaskCodeGridContainer);
        gridConfig.columns = this.apqTaskPlanService.getApqTaskPlanGridColumns( this.vari[0], this.domain.apqData.apqType);
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.sorting =  {
            "mode": 'none'
        };
        // gridConfig.scrolling = {
        //     "mode":            "virtual"
        // },
        gridConfig.height = 400;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0) {
                this.selectedApqTaskPlanRowIndex = this.selectedApqTaskPlanRowIndex ? this.selectedApqTaskPlanRowIndex : 0;
                console.log("selecting from contentReady", this.selectedApqTaskPlanRowIndex);
                if (this.selectedApqTaskPlanRowIndex >= 0)
                    e.component.selectRowsByIndexes([this.selectedApqTaskPlanRowIndex]);
                else if (this.apqTaskPlanGridData && this.apqTaskPlanGridData.length > 0) {
                    this.selectedApqTaskPlanRowIndex = 0;
                    e.component.selectRowsByIndexes([0]);
                }
                this.updateViews();
            } else if (this.apqTaskPlanGridData) {
                let index = this.apqTaskPlanGridData.findIndex(element => element.taskCode === keys[0].taskCode);
                if (index >= 0) {
                    this.selectedApqTaskPlanRowIndex = index;
                    e.component.selectRowsByIndexes([index]);
                    if (this.forceLoadApqTaskRelatedMemo) {
                        this.updateViews();
                        this.forceLoadApqTaskRelatedMemo = false;
                    }
                }
            }
        };

        gridConfig.rowDragging = {
            allowReordering: this.gridCanEdit,
            onReorder: this.onReorderTask.bind(this),
            showDragIcons: false
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            let currentRow = e.component.getRowIndexByKey( e.key );
            console.log("onEditingStart: ", currentRow, this.selectedApqTaskPlanRowIndex);
            if ( this.selectedApqTaskPlanRowIndex !== currentRow ) {
                if (this.isModified && this.isTaskPlanGridCellUpdating) {
                    // if a record modified and we select an editing cell then selection event was triggering before update completed
                    // as a result, grid is not being saved properly and populating with the previous data
                    // so we will select the row after update is successful
                    this.indexNeedsToBeSelectedAfterUpdate = currentRow;
                } else {
                    console.log("selecting from Editing Start", currentRow);
                    e.component.selectRowsByIndexes([currentRow]);
                }
            }

            if ( e.data ) {
                if (e.column.dataField != 'percentComplete' && e.data.isHeader == 'T') {
                    e.cancel = true;
                } else if ((e.column.dataField == 'daysRequired' && e.data.dateActionDue)
                    || (e.column.dataField == 'dateActionDue' && e.data.daysRequired && e.data.daysRequired > 0)
                    || (e.column.dataField == 'dateExtended' && !e.data.dateActionDue)) {
                    console.log("cancel edit ", e.data);
                    e.cancel = true;
                } else if ((e.column.dataField == 'dateCompleted' && !this.isOkToCompleteTask(this.currentSelectedTask))) {
                    e.cancel = true;
                } else if ((e.column.dataField == 'dateCompleted' || e.column.dataField == 'completedBy') &&
                        !this.allowEditDateCompleteAndCompleteBy()) {
                    e.cancel = true;
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            //On grid data update this event is getting fired with null selected data
            if ( e.selectedRowsData.length > 0 ) {
                let currentRow = e.component.getRowIndexByKey( e.selectedRowsData[0] );
                console.log("Selection Changed: ", currentRow, this.selectedApqTaskPlanRowIndex);
                if ( ( this.selectedApqTaskPlanRowIndex !== currentRow ) && ( currentRow != -1 ) ) {
                    this.selectedApqTaskPlanRowIndex = currentRow;
                    if (this.isModified) {
                        this.isModified = false;
                        e.component.saveEditData().then( () => {
                            this.saveTaskPlans().then( () => {
                                console.log("selecting from selectionChanged", this.selectedApqTaskPlanRowIndex);
                                e.component.selectRowsByIndexes([currentRow]);
                                this.updateViews();
                            });
                        } );
                    } else {
                        this.updateViews();
                    }
                }
            }
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoved', e );
            e.component.saveEditData();
            this.isModified = true;
            this.saveTaskPlans(  );
        };

        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'rowPrepared', e );
            if ( e.rowType != 'data' ) {
                return;
            }

            $(e.rowElement).addClass( 'myRow' ).data( 'keyValue', e.key );
        };

        gridConfig.onCellClick = (e) => {
            if (e.data) {
                $log.info( 'onCellClick', e );
                if (this.domain.apqData.apqType.editTaskPlanDateComplete == 'T') {
                    e.component.columnOption("dateCompleted", "allowEditing", true);
                    e.component.columnOption("completedBy", "allowEditing", true);
                } else {
                    e.component.columnOption("dateCompleted", "allowEditing", false);
                    e.component.columnOption("completedBy", "allowEditing", false);
                }
                if (e.column && (!e.column.type || e.column.type != "selection")) {
                    e.component.selectRowsByIndexes( [e.rowIndex] );
                }
            }
        };

        gridConfig.onRowUpdated = ( e ) =>{
            $log.info( 'onRowUpdated', e );
            let rowNeedsToBeUpdate = this.apqTaskPlanGridData.find(taskPlan => this.checkIfTaskPlansAreSame(taskPlan, e.data));
            if (rowNeedsToBeUpdate) {
                lodash.merge(rowNeedsToBeUpdate, e.data);
            }
            if (this.indexNeedsToBeSelectedAfterUpdate != -1) {
                console.log("selecting from Row Updated", this.selectedApqTaskPlanRowIndex);
                e.component.selectRowsByIndexes([this.indexNeedsToBeSelectedAfterUpdate]);
            }
            this.indexNeedsToBeSelectedAfterUpdate = -1;
            this.isTaskPlanGridCellUpdating = false;
            if (!this.isScreenViewOnly && this.domain.lockedSnInCurrentSession != this.apqRecord.apqsn) {
                this.lockApq(this.apqRecord.apqsn);
                this.subscribeApqRecord();
            }
            if (e.key.dateCompleted && this.isNullOrEmptyZeroAsNotNull(e.key.completedBy)) {
                e.key.completedBy = this.userData.loginId;
            }
        };
        gridConfig.onRowUpdating = ( e ) =>{
            $log.info( 'onRowUpdating', e );
            this.isModified = true;
            e.cancel = new Promise((resolve, reject) => {
                this.isTaskPlanGridCellUpdating = true;
                if (e.newData.assignTo && (e.oldData.assignTo != e.newData.assignTo)) {
                    this.loginInputValidityTest(e, "assignTo", resolve, reject);
                } else if ( e.key.dateCompleted && e.newData.completedBy != undefined
                                && !isNullOrEmptyZeroAsNotNull(e.oldData.completedBy)
                                    && isNullOrEmptyZeroAsNotNull(e.newData.completedBy) ) {
                    e.component.cancelEditData();
                    this.showMessageBox('PLEASE_ENTER_COMPLETE_BY', this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then((res) => {
                            this.focusOnACell("completedBy");
                        });
                    this.isTaskPlanGridCellUpdating = false;
                    reject();
                } else if (e.newData.completedBy && (e.oldData.completedBy != e.newData.completedBy)) {
                    this.loginInputValidityTest( e, "completedBy", resolve, reject);
                } else {
                    resolve();
                }

            });
        };

        // Drop Down
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns) => {
            superCustomizeColumns(columns);
            columns.forEach((col, index) => {
                if (col.dataField === 'scheduleStatus') {
                    col.lookup = {
                        "dataSource": [ {
                            "key":   'Pending',
                            "value": 'Pending'
                        },
                        {
                            "key":   'Late',
                            "value": 'Late'
                        },
                        {
                            "key":   '',
                            "value": ''
                        }
                        ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                    col.editorOptions = {}
                }
            })
        };

        gridConfig.stateStoring = this.apqTaskPlanGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.apqTaskPlanGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    setApqTaskPlanGridEditPermission(canEdit: boolean) {
        this.gridCanEdit = canEdit;
        if(this.apqTaskPlanGridConfig) {
            this.apqTaskPlanGridConfig.editing.allowUpdating = canEdit;
            this.apqTaskPlanGridConfig.rowDragging.allowReordering = canEdit;
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly(canEditThisStatus) {
        setTimeout(() => {
            this.isScreenViewOnly = true;
            this.setApqTaskPlanGridEditPermission(false);
            this.taskDescriptionAttachSettings.isViewOnly = true;
            this.taskResultsAttachSettings.isViewOnly = true;
        });
    }

    loginInputValidityTest(gridEvent, field, resolveFn, rejectFn) {
        let params = {
            "loginId":      gridEvent.newData[field],
            "businessUnit": this.userData.businessUnit
        };
        this.apqTaskPlanService.validateAssignToData( params ).subscribe( data =>{
            if ( data.message ) {
                if ( data.message.includes( "INVALID" ) ) {
                    gridEvent.component.cancelEditData();
                    this.showMessageBox(data.message ? data.message : 'ENTER_VALID_LOGINID', this.enums.MESSAGE_DIALOG_BOX.OK).then (() =>{
                        this.focusOnACell(field);
                    });
                }
                this.isTaskPlanGridCellUpdating = false;
                rejectFn();
            } else {
                gridEvent.key[field] = gridEvent.newData[field];
                this.isModified = true;
                resolveFn();
            }
        } );
    }

    focusOnACell(cellName) {
        let index = this.apqTaskPlanGrid.getGridInstance().getRowIndexByKey(this.currentSelectedTask);
        this.apqTaskPlanGrid.setFocusOnAParticularCellOfGrid(index, cellName);
    }

    allowEditDateCompleteAndCompleteBy() {
        return this.loginIdApprGrpValidity() && (lodash.get(this.currentSelectedTask, "taskComplete", "F") == "F" || this.domain.apqData.apqType.editTaskPlanDateComplete == 'T');
    }

    loginIdApprGrpValidity() {
        return !this.restrictedDiffLoginApprovalCompletion || this.validLoginIdOrApprovalGroup();
    }

    validLoginIdOrApprovalGroup () {
        let loginIdOrAppGrp = lodash.get(this.currentSelectedTask, 'assignTo', '');
        if (isNullOrEmptyZeroAsNotNull(loginIdOrAppGrp)) {
            return false;
        }
        return this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, loginIdOrAppGrp, this.enums.MODULE_NAME.APQ);
    }

    // APQ Task Plan Grid Section

    checkIfTaskPlansAreSame(taskPlanA, taskPlanB) {
        return taskPlanA.taskCode == taskPlanB.taskCode && taskPlanA.taskSequence == taskPlanB.taskSequence;
    }

    clickDelete() {
        this.showMessageBox('DELETING_TASK_PLAN_WILL_ALSO_DELETE_ASSOCIATED_RISK_ASSESSMENT_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteTasks();
            }
        });
    }

    deleteTasks() {
        let dataGrid = this.apqTaskPlanGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        selectedRows.forEach(row => {
            let selectedRowIndex = this.apqTaskPlanGridData.indexOf(row);
            this.apqTaskPlanGridData.splice(selectedRowIndex, 1);
        });
        this.selectedApqTaskPlanRowIndex--;
        if(this.apqTaskPlanGridData.length > 0 && this.selectedApqTaskPlanRowIndex <= 0) {
            this.selectedApqTaskPlanRowIndex = 0;
        }
        if (this.selectedApqTaskPlanRowIndex != -1) {
            dataGrid.selectRows([this.apqTaskPlanGridData[this.selectedApqTaskPlanRowIndex]], false);
        }
        this.saveTaskPlans();
    }

    clickResequence() {
        this.showMessageBox('YOU_ARE_ABOUT_TO_RESEQUENCE_TASK_PLAN_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(resp => {
            if (resp == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.resequence();
            }
        });
    }

    resequence() {
        let unSortedList = lodash.cloneDeep(this.apqTaskPlanGridData);
        let sortedList = lodash.sortBy(unSortedList, 'taskSequence');
        for (let i = 0; i < sortedList.length; i++) {
            sortedList[i].taskSequence = i + 1;
        }
        this.apqTaskPlanGridData = lodash.cloneDeep(sortedList);
        this.saveTaskPlans();
    }

    isOkToCompleteTask(row: ApqTaskPlanDTO) {
        if ( !this.loginIdApprGrpValidity() ) {
            this.showMessageBox('CURRENT_TASK_PLAN_ROW_IS_NOT_ALLOWED_ASSIGNEE_IS_NOT_PROPER', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (row && row.isHeader == "T" && !this.isAssociatedTaskPlansOfHeaderCompleted(row)) {
            this.showMessageBox('ONE_OR_MORE_TASKS_ASSOCIATED_TO_THIS_HEADER_TASK_ARE_NOT_COMPLETE', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (row.riskAssessmentReq == "T" && (!row.riskAssessmentLevel || row.riskAssessmentLevel == "" || row.riskAssessmentLevel == undefined)) {
            this.showMessageBox('RSK_ASSESSMENT_EVALUATION_REQUIRED_FOR_TASK', this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    clickComplete() {
        let row = this.getSelectedRow();
        if (row && this.isOkToCompleteTask(row)) {
            row.taskReopening = row.taskComplete;
            row.taskCompleting = row.taskComplete == 'F' ? 'T' : 'F';
            this.saveTaskPlans();
        }
    }

    clickApproveDisapprove() {
        let row = this.getSelectedRow();
        if (row) {
            if (isNullOrEmpty(row.approvedBy)) {
                row.approvedBy = this.userData.loginId;
                row.dateApproved = this.getCurrentDatetime();
            } else {
                row.approvedBy = "";
                row.dateApproved = null;
            }
            this.saveTaskPlans();
        }
    }

    getCurrentDatetime() {
        let currentDate = new Date();
        return dateToFrmtDateDetailed(currentDate);
    }

    populateManualCompletionTaskCompleteFlag() {
        this.apqTaskPlanGridData = this.apqTaskPlanGridData.map( (taskPlan) => {
            if ( taskPlan.dateCompleted && taskPlan.taskComplete != 'T' ) {
                taskPlan.taskReopening = 'F';
                taskPlan.taskCompleting = 'T';
            }
            return taskPlan;
        });
    }

    saveTaskPlans(fromInsertTask?: boolean) {
        let errorMsg = "";
        let validationMsg = "";
        let failedRowData = null;
        let validateAssignedToDueDateWpflag = false;
        this.apqTaskPlanGridData.forEach(row => {
            if (this.domain.apqData.apqType.reqTaskActionDueDate == 'T' &&
                !isNullOrEmpty(row.assignTo) &&
                isNullOrEmpty(row.dateActionDue) &&
                isNullOrEmpty(row.daysRequired)) {
                errorMsg += ", " + row.taskCode;
                if (!failedRowData) {
                    failedRowData = row;
                }
            }

            validationMsg = this.validateDueDateAssignedToforTaskCode(row, fromInsertTask);

            if(!isNullOrEmpty(validationMsg)){
                if (!failedRowData) {
                    failedRowData = row;
                }
            }
           
        });
        if (errorMsg.length > 0 || validationMsg.length > 0 ) {
            if(validationMsg.length > 0 ){
               return this.tipSharedService.messageDialogBoxService.show(validationMsg, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.isModified = false;
                let dataGrid = this.apqTaskPlanGrid.getGridInstance();
                let index = dataGrid.getRowIndexByKey(failedRowData);
                //dataGrid.focus(dataGrid.getRowElement(index));
                dataGrid.editRow(index);
                return false;
            });
            }else{
            errorMsg = errorMsg.slice(2);
            let warningMsg = this.getVariMessage("AN_ACTION_DUE_DATE_IS_REQUIRED_FOR_TASK_CODE").replace("%1%", errorMsg);
            return this.tipSharedService.messageDialogBoxService.show(warningMsg, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.isModified = false;
                let dataGrid = this.apqTaskPlanGrid.getGridInstance();
                let index = dataGrid.getRowIndexByKey(failedRowData);
                dataGrid.focus(dataGrid.getCellElement(index, 'dateActionDue'));
                dataGrid.editCell(index, "dateActionDue");
                return false;
            });
        }
        } else {
            this.populateManualCompletionTaskCompleteFlag();
            return TipAttachmentBarComponent.saveAttachmentBars(this.getAllEditableAttachmentComponents()).then(() => {
                let request: ApqTaskPlanSaveRequestDTO = {
                    "apqsn":              this.apqRecord.apqsn,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "recordBusinessUnit": this.apqRecord.businessUnit,
                    "apqTaskPlans":       this.apqTaskPlanGridData,
                };
                this.formatDatesToStringTaskPlan(request.apqTaskPlans);
                return firstValueFrom(this.apqTaskPlanService.saveApqTaskPlans(request)).then(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return false
                    } else {
                        this.forceLoadApqTaskRelatedMemo = true;
                        this.isModified = false;
                        this.apqTaskPlanGridData = data.apqTaskPlanList ? data.apqTaskPlanList : [];
                        this.updateDmWhereUsedList();
                        this.prepareApqTaskPlanGridData();
                        this.setCurrentSelectedTask(this.apqTaskPlanGridData);
                        return true;
                    }
                });
            });
        }
    }

    setCurrentSelectedTask(newUpdatedTaskList: ApqTaskPlanDTO[]) {
        let row = this.getSelectedRow();
        if (!row || !newUpdatedTaskList) {
            return;
        }
        this.currentSelectedTask = newUpdatedTaskList.find((task) => (row.tpsn == task.tpsn
            && row.apqsn == task.apqsn && row.businessUnit == task.businessUnit));
        return;
    }

    // Task Description Memo Section
    setEditorConfigTaskDescription() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change',  (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateTaskDescriptionText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = this.isScreenViewOnly;
        
        setHtmlConfigToComponent(this.taskDescriptionComponent, editorConfig);
    }

    updateTaskDescriptionText() {
        let row = this.getSelectedRow();
        if (row != null) {
            this.isModified = true;
            row.isTaskPlanTextRevised = 'T';
            row.taskPlanText = this.zoomDataSource.taskDescText;
            if (this.domain.lockedSnInCurrentSession != this.apqRecord.apqsn) {
                this.lockApq(this.apqRecord.apqsn);
            }
        }
    }

    // Task Results Memo Section
    setEditorConfigForTaskResults() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateTaskResultsText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = this.isScreenViewOnly;
        
        setHtmlConfigToComponent(this.taskResultComponent, editorConfig);
    }

    updateTaskResultsText() {
        if (this.domain.lockedSnInCurrentSession != this.apqRecord.apqsn) {
            this.lockApq(this.apqRecord.apqsn);
        }
        let row = this.getSelectedRow();
        if (row != null) {
            this.isModified = true;
            row.isResultTextRevised = 'T';
            row.taskResultText = this.zoomResultDataSource.taskResultsText;
        }
    }

    // Attachment Bars Section
    initAttachmentBars() {
        this.taskDescriptionAttachSettings = {
            "isViewOnly":          (this.isScreenViewOnly) ? true : false,
            "moduleType":          "APQ",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.taskResultsAttachSettings = {
            "isViewOnly":          (this.isScreenViewOnly) ? true : false,
            "moduleType":          "APQ",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.apqTaskCodeAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.apqTaskTemplateAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars(this.taskDescriptionAttachSettings);
        this.setupAttachBars(this.taskResultsAttachSettings);
        this.setupAttachBars(this.apqTaskCodeAttachSettings);
        this.setupAttachBars(this.apqTaskTemplateAttachSettings);
    }

    saveTaskDescriptionAttachments(attachmentGrp) {
        let row = this.getSelectedRow();
        if (row != null) {
            this.isModified = true;
            row.attachGrpTaskPlan = attachmentGrp;
        }
    }

    saveTaskResultsAttachments(attachmentGrp) {
        let row = this.getSelectedRow();
        if (row != null) {
            this.isModified = true;
            row.attachGrpResult = attachmentGrp;
        }
    }

    // Task Code Grid Section
    getApqTaskCodeList() {
        let params: GTaskCodeRequestDTO = {
            "appliesToAPQ": "T",
            "businessUnit": this.userData.businessUnit
        };
        this.apqTaskPlanService.getApqTaskCodeList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.apqTaskCodeList = data.dmTaskCodeList ? data.dmTaskCodeList : [];
            }
        });
    }

    openApqTaskCodeGrid() {
        this.apqTaskCodeGridData = lodash.cloneDeep(this.apqTaskCodeList);
        let dataGrid = this.apqTaskCodeGrid.getGridInstance();
        if (dataGrid) {
            dataGrid.deselectAll();
        }
        this.apqTaskCodeGridConfig = this.getApqTaskCodeGridConfig();
        showModal('#ApqTaskCodeModal');
        if (this.apqTaskCodeGridData && this.apqTaskCodeGridData.length > 0) {
            dataGrid.selectRows([this.apqTaskCodeGridData[0]], false ).then(() => {
                setTimeout(()=> {
                    this.scrollToSelectedListRow(dataGrid, 0);
                }, 300);
            });
        }
    }

    getApqTaskCodeGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.apqTaskCodeGridContainer);
        gridConfig.columns = this.apqTaskPlanService.getApqTaskCodeGridColumns(this.vari[0]);
        gridConfig.selection = {
            "mode": "multiple",
        };
        gridConfig.paging = {
            "pageSize": 5
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = e.component;
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                let apqTaskCodeRowData = e.component.getSelectedRowsData()[0];
                this.apqTaskCodeAttachSettings.attachmentGrp = apqTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRowsByIndexes([e.rowIndex]);
                let apqTaskCodeRowData = e.data;
                this.apqTaskCodeAttachSettings.attachmentGrp = apqTaskCodeRowData.attachGrpTaskPlan;
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.loadApqTaskCodeMemoText(e);
        };
        return gridConfig;
    }

    setEditorConfigTaskCodeText() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.apqTaskCodeTextComponent, editorConfig);
    }

    saveButtonClick() {
        let dataGrid = this.apqTaskCodeGrid.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans();
        });
    }

    closeAndNavBack() {
        let failedRowData = null;
        let validationMsg = "";
         
		if (this.isModified) {
			this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
		}  else {
            this.apqTaskPlanGridData.forEach(row => {
                validationMsg =  this.validateDueDateAssignedToforTaskCode(row, false);
    
                if(!isNullOrEmpty(validationMsg)){
                    if (!failedRowData) {
                        failedRowData = row;
                    }
                }
    
                if(validationMsg.length > 0 ){
                     this.tipSharedService.messageDialogBoxService.show(validationMsg, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                     this.isModified = false;
                     let dataGrid = this.apqTaskPlanGrid.getGridInstance();
                     let index = dataGrid.getRowIndexByKey(failedRowData);
                     //dataGrid.focus(dataGrid.getRowElement(index));
                     dataGrid.editRow(index);
                 });
                 }
            });
            if(isNullOrUndefined(failedRowData)) {
                this.navBackToApqProcessing();
            } 
		}
	}

    cancelAndNavBack() {
        let failedRowData = null;
        let validationMsg = "";
        TipAttachmentBarComponent.cancelAttachmentBars(this.getAllEditableAttachmentComponents()).then(() => {
            this.isModified = false;
            this.apqTaskPlanGridData.forEach(row => {
                validationMsg =  this.validateDueDateAssignedToforTaskCode(row, false);
    
                if(!isNullOrEmpty(validationMsg)){
                    if (!failedRowData) {
                        failedRowData = row;
                    }
                }
    
                if(validationMsg.length > 0 ){
                     this.tipSharedService.messageDialogBoxService.show(validationMsg, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                     this.isModified = false;
                     let dataGrid = this.apqTaskPlanGrid.getGridInstance();
                     let index = dataGrid.getRowIndexByKey(failedRowData);
                     //dataGrid.focus(dataGrid.getRowElement(index));
                     dataGrid.editRow(index);
                 });
                 }
            });
            if(isNullOrUndefined(failedRowData)) {
                this.navBackToApqProcessing();
            }
        });
    }

    loadApqTaskCodeMemoText(e: SelectionChangedEvent) {
        e.currentSelectedRowKeys.forEach((rowData) => {
            let apqTaskCodeTextReqDto: MemoRequestDTO = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": rowData.businessUnit
            };
            if (apqTaskCodeTextReqDto.mtsn != null && apqTaskCodeTextReqDto.mtsn != 0) {
                this.apqTaskPlanService.getMemoText(apqTaskCodeTextReqDto).subscribe(data => {
                    this.apqTaskCodeText = data.text;
                });
            } else {
                this.apqTaskCodeText = '';
            }
        });
    }

    insertTaskByApqTaskCode() {
        if (this.domain.lockedSnInCurrentSession != this.apqRecord.apqsn) {
            this.lockApq(this.apqRecord.apqsn);
        }
        let dataGrid = this.apqTaskCodeGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        hideModal('#ApqTaskCodeModal');
        let lastSequence = this.findLastSequenceNumber();
        let row = this.getSelectedRow();
        if (row) {
            lastSequence = row.taskSequence;
            let offset = selectedRows.length;
            for (let dataIndex = 0; dataIndex < this.apqTaskPlanGridData.length; dataIndex++) {
                if (this.apqTaskPlanGridData[dataIndex].taskSequence > lastSequence) {
                    this.apqTaskPlanGridData[dataIndex].taskSequence += offset;
                }
            }
        }
        let selectedRowsCopy = lodash.cloneDeep(selectedRows);
        this.cloneAttachments(selectedRowsCopy, lastSequence);
    }

    insertTask(selectedRows: GTaskPlanTemplateLowerDetailsDTO[], lastSequence) {
        if (!selectedRows) {
            return;
        }

        let nullFields = [
            "parentTpsn", "dateCompleted", "completedBy", "dateInspected", "inspectedBy", "dateModified",
            "assignTo", "dateActionDue", "dateExtended", "extendedBy", "nextEscDate", "lastEscLoginid", "scheduledStartDate", "riskAssessmentLevel",
            "organization"
        ];

        for (let i = 0; i < selectedRows.length; i++) {
            let taskObject: ApqTaskPlanDTO = {
                "apqsn":                 this.apqRecord.apqsn,
                "businessUnit":          this.userData.businessUnit,
                "taskCode":              selectedRows[i].taskCode,
                "taskDesc":              selectedRows[i].taskDesc,
                "whoModified":           this.userData.loginId,
                "isHeader":              selectedRows[i].header,
                "taskSequence":          ++lastSequence,
                "taskPlanMtsn":          selectedRows[i].taskPlanMtsn,
                "attachGrpTaskPlan":     selectedRows[i].attachGrpTaskPlan,
                "isTaskPlanTextRevised": isNullOrEmpty(selectedRows[i].taskPlanMtsn) ? "F" : "T",
                "taskPlanText":          null,
                "resultMtsn":            0,
                "attachGrpResult":       0,
                "isResultTextRevised":   "F",
                "inspectComplete":       "F",
                "taskComplete":          "F",
                "existInDb":             "F",
                "occurrence":            0,
                "daysRequired":          0,
                "predecessorId":         0,
                "percentComplete":       0,
                "effectiveness":         0,
                "tpsn":                  0,
                "revision":              0,
                "taskId":                1,
                "escsn":                 1,
                "scheduleStatus":        "",
                "riskAssessmentReq":     isNullOrEmpty(selectedRows[i].riskAssessmentReq ) || selectedRows[i].riskAssessmentReq != "T" ? "F" : "T",
                "approvalRequired":      selectedRows[i].taskApprovalRequired,
            };
            //coming from single task select using fully spelled out name
            if ((selectedRows[i] as any).riskAssesmentRequired && (selectedRows[i] as any).riskAssesmentRequired == "T" ) {
                taskObject.riskAssessmentReq = "T";
            }
            nullFields.forEach(field => {
                taskObject[field] = null;
            });
            this.apqTaskPlanGridData.push(taskObject);
        }
        this.saveTaskPlans(true);
    }

    findLastSequenceNumber() {
        let sequences: number[] = [];
        this.apqTaskPlanGridData.forEach(element => {
            sequences.push(parseInt(element.taskSequence as any));
        });
        return sequences.length > 0 ? Math.max.apply(null, sequences) : 0;
    }

    getSelectedRow() {
        let row = this.apqTaskPlanGrid.getGridInstance().getSelectedRowsData()[0];
        return row as ApqTaskPlanDTO;
    }

    // Task Plan Template Grid Section
    openTaskPlanTemplateGrid() {
        if (this.taskPlanTemplateUpper.length == 0) {
            this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
            this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
            let params: GTaskPLanTemplateListRequestDTO = {
                "RStatus":      "A",
                "appliesToAPQ": "T",
                "businessUnit": this.userData.businessUnit
            };
            this.apqTaskPlanService.getApqTaskPlanTemplateList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.taskPlanTemplateUpper = data.taskPlanTemplates ? data.taskPlanTemplates : [];
                    this.getApqTypeTaskPlanTempRelList();
                }
            });
        } else {
            this.getApqTypeTaskPlanTempRelList();
        }
    }

    getTaskPlanTemplateUpperGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateUpperGridContainer);
        gridConfig.columns = this.apqTaskPlanService.getTaskPlanGridTemplateUpperColumns(this.vari[0]);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.apqTaskTemplateText = '';
                let rows = this.taskPlanTemplateUpperGrid.getGridInstance().getSelectedRowsData(); 
                this.taskPlanTemplateLower = rows[0].gtaskPlanTemplateLower;
            }
        };
        gridConfig.paging = {
            "pageSize": 5
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateLowerGridContainer);
        gridConfig.columns = this.apqTaskPlanService.getTaskPlanGridTemplateLowerColumns(this.vari[0]);
        gridConfig.paging = {
            "pageSize": 5
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = e.component;
            let keys = dataGrid.getSelectedRowKeys() as any[];
            let found = this.taskPlanTemplateLower.find(element => keys[0] && element.taskCode === keys[0].taskCode);
            if (keys.length == 0 || !found) {
                e.component.selectRowsByIndexes([0]);
                let apqTaskCodeRowData = e.component.getSelectedRowsData()[0];
                if (apqTaskCodeRowData) {
                    this.apqTaskTemplateAttachSettings.attachmentGrp = apqTaskCodeRowData.attachGrpTaskPlan;
                    this.loadApqTaskTemplateMemoTextByRow(apqTaskCodeRowData);
                }
            } else if (keys.length > 0) {
                this.loadApqTaskTemplateMemoText(keys);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let apqTaskCodeRowData = e.data;
                this.apqTaskTemplateAttachSettings.attachmentGrp = apqTaskCodeRowData.attachGrpTaskPlan;
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            let dataRows = lodash.get(e, 'currentSelectedRowKeys', []);
            this.loadApqTaskTemplateMemoText(dataRows);
        };
        return gridConfig;
    }

    loadApqTaskTemplateMemoText(rows: GTaskPlanTemplateLowerDetailsDTO[]) {
        rows.forEach((rowData) => {
            this.loadApqTaskTemplateMemoTextByRow(rowData);
        });
    }

    loadApqTaskTemplateMemoTextByRow(rowData: GTaskPlanTemplateLowerDetailsDTO) {
        let apqTaskTemplateTextReqDto: MemoRequestDTO = {
            "moduleType":   "G",
            "rStatus":      "A",
            "mtsn":         rowData.taskPlanMtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (apqTaskTemplateTextReqDto.mtsn != null && apqTaskTemplateTextReqDto.mtsn != 0) {
            this.apqTaskPlanService.getMemoText(apqTaskTemplateTextReqDto).subscribe(data => {
                this.apqTaskTemplateText = data.text;
            });
        } else {
            this.apqTaskTemplateText = '';
        }
    }

    insertTaskUsingTemplate() {
        hideModal('#ApqTaskPlanTemplateModal');
        if (this.domain.lockedSnInCurrentSession != this.apqRecord.apqsn) {
            this.lockApq(this.apqRecord.apqsn);
        }
        let lastSequence = this.findLastSequenceNumber();
        let row = this.getSelectedRow();
        if (row) {
            lastSequence = row.taskSequence;
            let offset = this.taskPlanTemplateLower.length;
            for (let dataIndex = 0; dataIndex < this.apqTaskPlanGridData.length; dataIndex++) {
                if (this.apqTaskPlanGridData[dataIndex].taskSequence > lastSequence) {
                    this.apqTaskPlanGridData[dataIndex].taskSequence += offset;
                }
            }
        }
        let selectedRowsCopy = lodash.cloneDeep(this.taskPlanTemplateLower);
        selectedRowsCopy.sort((a, b)=>{
            return a.taskSequence - b.taskSequence;
        });
        this.cloneAttachments(selectedRowsCopy, lastSequence);
    }

    cloneAttachments( selectedRows: GTaskPlanTemplateLowerDetailsDTO[], lastSequence ) {
        var promiseList = [];
        selectedRows.forEach( ( rowData ) => {
            if (rowData.attachGrpTaskPlan) {
                var copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                    "copyFromAttachmentDTO": {},
                    "copyToAttachmentDTO":   {}
                };
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'G';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = rowData.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = rowData.attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'APQ';
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.userData.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;
                let promise = firstValueFrom(this.tipSharedService.angularDataService.copyAttachments( copyAttachmentsDTO ))
                    .then( result => {
                        rowData.attachGrpTaskPlan = result;
                    } );
                promiseList.push(promise);
            }
        } );
        //Memo texts are being handled on the server
        Promise.all( promiseList ).then( () => {
            this.insertTask( selectedRows, lastSequence );
        } );
    }

    navBackToApqProcessing() {
        this.setCurrentRecord(this.domain.currentGridResults[this.domain.currentApqRecordIndex]).then(() => {
            this.uiRouter.stateService.go('app.advproductquality.apqprocessing');
        });
    }

    onReorderTask(e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this.apqTaskPlanGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = this.apqTaskPlanGridData.indexOf(e.itemData);
        const draggingRowKey = this.apqTaskPlanGridData[draggingIndex];
        const targetRowKey = this.apqTaskPlanGridData[targetIndex];
        if (this.draggingAllowed(draggingIndex, targetIndex)) {
            let draggingSequence = draggingRowKey.taskSequence;
            let targetSequence = targetRowKey.taskSequence;
            let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
            let moveTo = lodash.cloneDeep( targetRowKey );
            this.apqTaskPlanGridData.forEach(row => {
                if (row.taskSequence > Math.min(targetSequence, draggingSequence) && row.taskSequence < Math.max(targetSequence, draggingSequence)) {
                    row.taskSequence += draggingDirection;
                }
            });
            this.apqTaskPlanGridData[targetIndex].taskSequence += draggingDirection;
            this.apqTaskPlanGridData[draggingIndex].taskSequence = moveTo.taskSequence;
            this.apqTaskPlanGridData.splice(draggingIndex, 1);
            this.apqTaskPlanGridData.splice(targetIndex, 0, draggingRowKey);
            this.apqTaskPlanGrid.getGridInstance().refresh();
            this.apqTaskPlanGrid.getGridInstance().repaint();
        }
    }

    draggingAllowed(draggingIndex, targetIndex) {
        for (let index = Math.min(draggingIndex, targetIndex); index <= Math.max(draggingIndex, targetIndex); index += 1) {
            if (this.apqTaskPlanGridData[index] && this.apqTaskPlanGridData[index].isHeader === "T") {
                return false;
            }
        }
        return true;
    }

    loadApqTaskPlanGrid () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "apqsn":        this.apqRecord.apqsn
        };
        this.apqTaskPlanService.getApqTaskPlanList( params )
            .subscribe( data => {
                $log.info( 'Received: ', data );
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.apqTaskPlanGridData = data.apqTaskPlanList ? data.apqTaskPlanList : [];
                    this.domain.apqTaskPlanGridData = this.apqTaskPlanGridData;
                    this.prepareApqTaskPlanGridData();
                }
            } );
    }

    openPersonApprovalGroupModal(index) {
        this.loginIdFindFormClickIndex = index;
        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.domain.getApqRecord().apqSupplier, this.domain.getApqRecord().siteCode, true, true, true);
        this.reassignFindForm.loadComponent()
            .then(element => {
                element.showPersonApprovalFindForm(false, supplierRestObj);
            })
    }

    approvalGroupFindFormGridClickOK(rows: AssigneeRecordDataDTO[]) {
        this.isModified = true;
        let datagrid = this.apqTaskPlanGrid.getGridInstance();
        let key: ApqTaskPlanDTO = datagrid.getKeyByRowIndex(this.loginIdFindFormClickIndex);
        if (rows && rows[0]) {
            let index = this.apqTaskPlanGridData.findIndex(row => row.apqTaskPlanPk === key.apqTaskPlanPk);
            if (index > -1) {
                if (rows[0].apprGrp || rows[0].description) {
                    this.apqTaskPlanGridData[index].assignTo = rows[0].apprGrp;
                } else if (rows[0].loginId) {
                    this.apqTaskPlanGridData[index].assignTo = rows[0].loginId;
                }
                if (this.domain.lockedSnInCurrentSession != this.apqRecord.apqsn) {
                    this.lockApq(this.apqRecord.apqsn);
                }
            }
        }
    }

    openRiskAssessmentModal(rowIndex) {
        let dataGrid = this.apqTaskPlanGrid.getGridInstance();
        let selectedRow = dataGrid.getKeyByRowIndex(rowIndex);
        this.occurrence = selectedRow.occurrence;
        this.effectiveness = selectedRow.effectiveness;
        this.organization = selectedRow.organization;
        this.riskAssessmentLevel = selectedRow.riskAssessmentLevel;
        this.riskDesc = selectedRow.riskDesc;
        this.riskMitigations = selectedRow.riskMitigations;
        this.riskModalModified = false;
        this.currentSelectedApqTaskPlanRow = selectedRow;
        dataGrid.selectRowsByIndexes(rowIndex);
        showModal('#riskAssessmentModal');
    }

    calculateRiskNumber() {
        return (!this.occurrence || !this.organization || !this.effectiveness) ? 0 : this.occurrence * this.organization * this.effectiveness;
    }

    riskAssessmentModalClickOk() {
        let row = this.getSelectedRow();
        if (this.riskModalModified && row) {
            row.occurrence = this.occurrence;
            row.effectiveness = this.effectiveness;
            row.organization = this.organization;
            row.riskAssessmentLevel = this.riskAssessmentLevel;
            row.effectiveness = this.effectiveness;
            row.riskDesc = this.riskDesc;
            row.riskMitigations = this.riskMitigations;
            this.isModified = true;
        }
        hideModal('#riskAssessmentModal');
    }

    setRiskModalModified() {
        this.riskModalModified = true;
    }

    updateViews() {
        let row = this.getSelectedRow();
        this.isHeaderTask = (row && row.isHeader == 'T');
        this.currentSelectedTask = row;
        if (row) {
            let index = this.apqTaskPlanGridData.findIndex(element => element.taskCode === row.taskCode);
            if (index >= 0) {
                this.updateMemoText(row);
                this.taskDescriptionAttachSettings.attachmentGrp = row.attachGrpTaskPlan;
                this.taskResultsAttachSettings.attachmentGrp = row.attachGrpResult;
                return;
            }
        }
        this.zoomDataSource.taskDescText = '';
        this.zoomResultDataSource.taskResultsText = '';
        this.taskDescriptionAttachSettings.attachmentGrp = 0;
        this.taskResultsAttachSettings.attachmentGrp = 0;
    }

    updateMemoText (row: ApqTaskPlanDTO) {
        this.zoomDataSource.taskDescText = '';
        this.zoomResultDataSource.taskResultsText = '';
        if (row) {
            let taskDescReqDto = {
                "moduleType": "APQ",
                "rStatus": "A",
                "mtsn": row.taskPlanMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (taskDescReqDto.mtsn != null && taskDescReqDto.mtsn != 0) {
                this.apqTaskPlanService.getMemoText(taskDescReqDto)
                    .subscribe(data => {
                        this.zoomDataSource.taskDescText = data.text;
                    });
            }

            let resultTextReqDto = {
                "moduleType": "APQ",
                "rStatus": "A",
                "mtsn": row.resultMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (resultTextReqDto.mtsn != null && resultTextReqDto.mtsn != 0) {
                this.apqTaskPlanService.getMemoText(resultTextReqDto)
                    .subscribe(data => {
                        this.zoomResultDataSource.taskResultsText = data.text;

                    });
            }

        }
        row.isTaskPlanTextRevised = 'F';
        row.isResultTextRevised = 'F';
    }

    openDmTaskCodeFindForm(rowIndex) {
        this.rowIndexForTaskCodeFindForm = rowIndex;
        this.dmTaskCodeFindForm.showFindForm("APQ", false);
    }

    dmTaskCodeFindFormGridClickOK(data: DmTaskCodeFindFormEvent) {
        if (data && data.length > 0) {
            this.setTaskCodeData(data[0], this.rowIndexForTaskCodeFindForm);
            if (this.domain.lockedSnInCurrentSession != this.apqRecord.apqsn) {
                this.lockApq(this.apqRecord.apqsn);
            }
        }
    }

    validateAndSetTaskCode(e: ValueChangedEvent, options: ColumnEditCellTemplateData) {
        let taskCode = lodash.toUpper(e.value);
        let cellElement = GridComponent.getCellElement(options);
        let rowIndex = options.rowIndex;
        let index = this.apqTaskCodeList.findIndex(row => row.taskCode === taskCode);
        if (index > -1) {
            this.setTaskCodeData(this.apqTaskCodeList[index], rowIndex);
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("INVALID_TASK_CODE"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = this.apqTaskPlanGrid.getGridInstance();
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "taskCode");
            });
        }
    }

    setTaskCodeData(taskCodeData: GTaskCode, rowIndex) {
        let datagrid = this.apqTaskPlanGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(rowIndex);
        let index = this.apqTaskPlanGridData.findIndex(row => row.apqTaskPlanPk === key.apqTaskPlanPk);
        if (index > -1) {
            this.apqTaskPlanGridData[index].taskCode = taskCodeData.taskCode;
            this.apqTaskPlanGridData[index].taskDesc = taskCodeData.taskDesc;
            this.apqTaskPlanGridData[index].isHeader = taskCodeData.header;
            this.apqTaskPlanGridData[index].approvalRequired = taskCodeData.taskApprovalRequired;
            this.isModified = true;
        }
    }

    validateTaskSequence(e: NumberBoxValueChangedEvent, options: ColumnEditCellTemplateData) {
        if (isNullOrEmpty(e.value)) {
            let cellElement = GridComponent.getCellElement(options);
            let rowIndex = options.rowIndex;
            this.showMessageBox("INVALID_TASK_SEQUENCE", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = this.apqTaskPlanGrid.getGridInstance();
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "taskSequence");
            });
            return false;
        }
        options.setValue(e.value);
        return true;
    }

    validateDateActionDue(value, rowIndex, cellElement) {
        if (this.domain.getApqType() && this.domain.getApqType().reqTaskActionDueDate && isNullOrEmpty(value)) {
            this.showMessageBox("INVALID_ACTION_DUE_DATE", this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = this.apqTaskPlanGrid.getGridInstance();
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "taskSequence");
            });
            return false;
        }
        return true;
    }

    prepareApqTaskPlanGridData() {
        this.apqTaskPlanGridData = lodash.sortBy(this.apqTaskPlanGridData, 'taskSequence');
        this.apqTaskPlanGridData.forEach(row => {
            row.isTaskPlanTextRevised = "F";
            row.isResultTextRevised = "F";
        });
        this.taskPlanGridDataCopy = lodash.cloneDeep(this.apqTaskPlanGridData);
    }

    isAssociatedTaskPlansOfHeaderCompleted(headerRow: ApqTaskPlanDTO) {
        let isCompleted = true;
        let apqTaskList = lodash.cloneDeep(this.apqTaskPlanGridData);
        apqTaskList.sort((a, b) => (a.taskSequence > b.taskSequence) ? 1 : -1);
        let index = apqTaskList.findIndex(item => (item.taskCode == headerRow.taskCode) && (item.taskSequence == headerRow.taskSequence));
        for (let i = index + 1; i < apqTaskList.length; i++) {
            if (apqTaskList[i].isHeader == 'T') {
                break;
            }
            if (apqTaskList[i].taskComplete != 'T') {
                isCompleted = false;
                break;
            }
        }
        return isCompleted;
    }

    getApqTypeTaskPlanTempRelList() {
        if (this.currentSelectedRecordApqType != this.domain.getApqType().type) {
            this.currentSelectedRecordApqType = this.domain.getApqType().type;
            let params: ApqTypeRequestDTO = {
                "type":         this.currentSelectedRecordApqType,
                "businessUnit": this.userData.businessUnit
            };

            this.apqTaskPlanService.getApqTypeTaskPlanTempRelList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.apqTypeTaskPlanTempRelList != null) {
                        this.apqTypeTaskPlanTempRelList = data.apqTypeTaskPlanTempRelList;
                    } else {
                        this.apqTypeTaskPlanTempRelList = [];
                    }
                    if (this.apqTypeTaskPlanTempRelList.length > 0) {
                        this.taskPlanTemplateUpper = this.taskPlanTemplateUpper.filter(item => {
                            return this.apqTypeTaskPlanTempRelList.find(element =>  {
                                return element.templateName === item.gtaskPlanTemplateUpper.templateName;
                            });
                        });
                    }
                    this.showApqTaskPlanTemplateModal();
                }
            });
        } else {
            this.showApqTaskPlanTemplateModal();
        }
    }

    showApqTaskPlanTemplateModal() {
        showModal('#ApqTaskPlanTemplateModal');
        setTimeout(() => {
            let dataGrid = this.taskPlanTemplateUpperGrid.getGridInstance();
            dataGrid.selectRowsByIndexes([0]);
            this.apqTaskTemplateText = '';
            let rows = dataGrid.getSelectedRowsData() as GTaskPlanTemplateDTO[];
            this.taskPlanTemplateLower = rows[0].gtaskPlanTemplateLower;
            // forcefully refreshing the grid so that onContentReady() gets initiated.
            let lowerDataGrid = this.taskPlanTemplateLowerGrid.getGridInstance();
            if (lowerDataGrid) {
                lowerDataGrid.refresh();
            }
            dataGrid.refresh();
        }, 100);
    }

    completeDisabled() {
        if (this.isScreenViewOnly || this.isHeaderTask) {
            return true;
        }
        let dataGrid = this.apqTaskPlanGrid?.getGridInstance();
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

    approveDisapproveDisabled() {
        let btnDisabled = false;
        if (this.isScreenViewOnly || "T" != this.domain.apqPwadmin.allowPerformTaskApproval) {
            btnDisabled = true;
        } else {
            let dataGrid = this.apqTaskPlanGrid?.getGridInstance();
            if (dataGrid) {
                let rows = dataGrid.getSelectedRowsData();
                if (rows.length != 1 || "T" != rows[0].approvalRequired || this.isNullOrEmpty(rows[0].dateCompleted)) {
                    btnDisabled = true;
                }
            } else {
                btnDisabled = true;
            }
        }
        return btnDisabled;
    }

    getTaskPlanDateFields() {
        return [ 'dateCompleted', 'dateModified', 'dateActionDue', 'dateExtended', 'scheduledStartDate' ];
    }

    formatDatesToStringTaskPlan(taskPlanList: ApqTaskPlanDTO[]) {
        if (taskPlanList) {
            let allDateFields = this.getTaskPlanDateFields();
            taskPlanList.forEach(taskPlan => {
                allDateFields.forEach(dateField => {
                    taskPlan[dateField] = taskPlan[dateField] ? moment(taskPlan[dateField]).format('MM/DD/YYYY hh:mm:ss') : null;
                });
            });
        }
    }

    drilldownAssignedTo(value) {
        this.showInfoDrilldownFrom(value, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    showInfoDrilldownFrom(fieldData: string, caption: string, type: number, fieldData2?: string) {
        if (!isNullOrEmpty(fieldData) && type != null) {
            this.infoDrillDownComponent.loadComponent()
                .then(element => {
                    let params: InfoDrilldownRequestDTO = {
                        "drilldownValue":  fieldData,
                        "drilldownValue2": fieldData2,
                        "businessUnit":    this.userData.businessUnit,
                        "drilldownType":   type
                    };
                    element.showInfoDrilldown(caption, params);
                })
        }
    }

    validateDueDateAssignedToforTaskCode(row, fromInsertTask){
        let validationMsg = "";
        if((!isNullOrUndefined(fromInsertTask) && !fromInsertTask) || isNullOrUndefined(fromInsertTask))
        {
            if(this.domain.apqData.apqRecord?.apqStatus == 'WP' && this.domain.apqData.apqType?.validateAssignedToDueDateWp == 'T' && (isNullOrEmpty(row.assignTo) || isNullOrEmpty(row.dateActionDue)))
            {

                if(isNullOrEmpty(row.dateActionDue) && isNullOrEmpty(row.assignTo)){
                    validationMsg = this.vari[0].DUE_DATE_AND_ASSIGNED_TO_REQUIRED_FOR_TASK_CODE+","+row.taskCode;
                }else if (isNullOrEmpty(row.dateActionDue) && !isNullOrEmpty(row.assignTo)){
                    validationMsg = this.vari[0].DUE_DATE_REQUIRED_FOR_TASK_CODE+","+row.taskCode;
                }else if(isNullOrEmpty(row.assignTo) && !isNullOrEmpty(row.dateActionDue)){
                    validationMsg = this.vari[0].ASSIGNED_TO_REQUIRED_FOR_TASK_CODE+","+row.taskCode;
                }
                
            }
        }
        return validationMsg;
    }

    updateDmWhereUsedList(): void {
        this.taskDescriptionAttachmentComponent.settings.dmWhereUsedDTOList = [];
        this.taskResultAttachmentComponent.settings.dmWhereUsedDTOList = [];
        for (let savedRow of this.apqTaskPlanGridData) {
            let prevRow = this.taskPlanGridDataCopy?.find(row => row.apqTaskPlanPk == savedRow.apqTaskPlanPk);
            if (!prevRow || savedRow.attachGrpTaskPlan != prevRow.attachGrpTaskPlan) {
                this.taskDescriptionAttachmentComponent.settings.dmWhereUsedDTOList.push({
                prevAttachGrp: prevRow ? prevRow.attachGrpTaskPlan : 0,
                attachmentGrp: savedRow.attachGrpTaskPlan ?? 0,
                moduleType:    this.taskDescriptionAttachmentComponent.settings.moduleType,
                businessUnit:  this.taskDescriptionAttachmentComponent.settings.businessUnit,
                });
            }
            if (!prevRow || savedRow.attachGrpResult != prevRow.attachGrpResult) {
                this.taskResultAttachmentComponent.settings.dmWhereUsedDTOList.push({
                prevAttachGrp: prevRow ? prevRow.attachGrpResult : 0,
                attachmentGrp: savedRow.attachGrpResult ?? 0,
                moduleType:    this.taskResultAttachmentComponent.settings.moduleType,
                businessUnit:  this.taskResultAttachmentComponent.settings.businessUnit,
                });
            }
        };
        TipAttachmentBarComponent.updateDmWhereUsedList([this.taskDescriptionAttachmentComponent, this.taskResultAttachmentComponent]);
    }
}
