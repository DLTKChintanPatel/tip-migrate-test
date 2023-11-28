'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { OnInit, OnDestroy, AfterViewInit, ViewChild, Component } from '@angular/core';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChangeManagementDomain, ExtendedCmRecord } from '../changeManagement.domain';
import { ChangeManagementService } from '../changeManagement.svc';
import { ChangemanagementCommonController } from '../changeManagementCommon.controller';
import { CmTaskPlanService } from './cmTaskPlan.svc';
import { CmTaskPlanSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTaskPlanSaveRequestDTO.model';
import { GTaskCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskCodeReqeustDTO.model';
import { MESSAGE_DIALOG_BOX, INFO_DRILLDOWN_TYPE, GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { CmTaskPlanListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTaskPlanListRequestDTO.model';
import { CmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { GTaskPLanTemplateListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPLanTemplateListRequestDTO.model';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { CmTaskPlanDTO } from 'src/sm_client/app/common/dataservice/dto/cmTaskPlanDTO.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { GTaskPlanTemplateDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateDTO.model';
import { CmTypeTaskPlanTempRelDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeTaskPlanTempRelDTO.model';
import { GTaskCode } from 'src/sm_client/app/common/dataservice/domain/gTaskCode.model';
import { GTaskPlanTemplateLowerDetailsDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateLowerDetailsDTO.model';
import { TipQaUiElement } from '../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { ColumnEditCellTemplateData, RowDraggingReorderEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { AttachmentCopyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { DmTaskCodeFindFormComponent, DmTaskCodeFindFormEvent } from '../../common/findFormAngular/dmTaskCodeFindForm/dmTaskCodeFindForm.component';
import { ReassigneeFindFormComponent } from '../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipZoomMemoFormComponent } from '../../common/tipZoomMemoForm/tipZoomMemoForm.component';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ValueChangedEvent as NumberBoxValueChangedEvent } from "devextreme/ui/number_box";
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { Properties } from 'devextreme/ui/html_editor';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { isNullOrUndefined } from '../../../utils/objectUtils';

@Component({
    selector: 'cm-task-plan',
    templateUrl: './cmTaskPlan.html'
})
export class CmTaskPlanComponent extends ChangemanagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    cmTaskPlanGridContainer: string;
    cmTaskPlanGridGenericName: string;
    cmTaskPlanGridData: CmTaskPlanDTO[];
    cmTaskPlanGridConfig: TipGridConfig<CmTaskPlanDTO>;
    cmTaskPlanGridHelper: GridHelper;
    cmTaskCodeGridContainer: string;
    cmTaskCodeGridData: GTaskCode[];
    cmTaskCodeGridConfig: TipGridConfig<GTaskCode>;
    taskPlanTemplateUpperGridContainer: string;
    taskPlanTemplateUpper: GTaskPlanTemplateDTO[];
    taskPlanTemplateUpperGridConfig: TipGridConfig<GTaskPlanTemplateDTO>;
    taskPlanTemplateLowerGridContainer: string;
    taskPlanTemplateLower: GTaskPlanTemplateLowerDetailsDTO[];
    taskPlanTemplateLowerGridConfig: TipGridConfig<GTaskPlanTemplateLowerDetailsDTO>;
    cmTypeTaskPlanTempRelList: CmTypeTaskPlanTempRelDTO[];
    currentSelectedRecordCmType: string;
    cmRecord: ExtendedCmRecord;
    cmTaskCodeList: GTaskCode[];
    gridCanEdit: boolean;
    isScreenViewOnly: boolean;
    taskDescriptionComment: TipQaUiElement;
    taskResultsComment: TipQaUiElement;
    selectedCmTaskPlanRowIndex: number;
    indexNeedsToBeSelectedAfterUpdate: number;
    isTaskPlanGridCellUpdating: boolean;
    isModified: boolean;
    taskDescriptionAttachSettings: TipAttachmentSettings;
    taskResultsAttachSettings: TipAttachmentSettings;
    cmTaskCodeAttachSettings: TipAttachmentSettings;
    cmTaskTemplateAttachSettings: TipAttachmentSettings;
    cmTaskTemplateText: string;
    cmTaskCodeText: string;
    taskDescText: string;
    taskResultsText: string;
    loginIdFindFormClickIndex: number;
    rowIndexForTaskCodeFindForm: number;
    thisContext: CmTaskPlanComponent = this;
    navigatingBackToProcessing: boolean;
    taskPlanGridDataCopy: CmTaskPlanDTO[];
    
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    dmTaskCodeFindForm = new LazyLoadedChildHelper<DmTaskCodeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    @ViewChild(DmTaskCodeFindFormComponent) set dmTaskCodeFindFormInit(element: DmTaskCodeFindFormComponent) {
        this.dmTaskCodeFindForm.componentSetter(element);
    }
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChild('cmTaskPlanGrid') cmTaskPlanGrid: GridComponent;
    @ViewChild('cmTaskCodeGrid') cmTaskCodeGrid: GridComponent;
    @ViewChild('taskPlanTemplateUpperGrid') taskPlanTemplateUpperGrid: GridComponent;
    @ViewChild('taskPlanTemplateLowerGrid') taskPlanTemplateLowerGrid: GridComponent;
    @ViewChild('taskDescriptionComponent') taskDescriptionComponent: DxHtmlEditorComponent;
    @ViewChild('taskResultComponent') taskResultComponent: DxHtmlEditorComponent;
    @ViewChild('cmTaskCodeTextComponent') cmTaskCodeTextComponent: DxHtmlEditorComponent;
    @ViewChild('taskDescriptionAttachmentComponent') taskDescriptionAttachmentComponent: TipAttachmentBarComponent;
    @ViewChild('taskResultAttachmentComponent') taskResultAttachmentComponent: TipAttachmentBarComponent;

    constructor(public cmTaskPlanService: CmTaskPlanService, domain: ChangeManagementDomain, changeManagementService: ChangeManagementService, 
        tipSharedService: TipSharedService, notificationService: NotificationService) {
        super("cmTaskPlan", domain, tipSharedService, notificationService, changeManagementService);
    }

    ngOnInit(): void {
        super.onInit();
        this.cmTaskPlanGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_TASK_PLAN_GRID_CONTAINER;
        this.cmTaskPlanGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_TASK_PLAN_GRID_GENERIC_NAME;
        this.cmTaskCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_TASK_CODE_GRID_CONTAINER;
        this.taskPlanTemplateUpperGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER;
        this.taskPlanTemplateLowerGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER;
        this.taskPlanTemplateUpper = [];
        this.cmTypeTaskPlanTempRelList = [];
        this.currentSelectedRecordCmType = null;

        this.subscribeToEventQueueService( this.domain, "CM_RECORD_CHANGED", () => {
            if (this.isModified) {
                this.saveTaskPlans().then( () => {
                    this.isModified = false;
                    this.initializeScreen(true);
                });
            } else {
                this.initializeScreen(true);
            }
        } );
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.cmTaskPlanGridHelper = new GridHelper(this.angularDataService, this.cmTaskPlanGridContainer, this.cmTaskPlanGridGenericName, this.cmTaskPlanGrid.getGridInstance());
        this.setEditorConfigTaskCodeText();
        this.setEditorConfigTaskDescription();
        this.setEditorConfigForTaskResults();
        this.initializeScreen(false);
    }

    initializeScreen(loadGridData: boolean): void {
        this.cmRecord = this.domain.getCmRecord();
        this.cmTaskCodeList = [];
        this.taskPlanTemplateUpper = [];
        this.taskPlanTemplateLower = [];
        this.gridCanEdit = !this.isScreenReadOnly() && this.cmRecord.cmStatus === "WP";
        this.isScreenViewOnly = !this.gridCanEdit;
        

        if (this.gridCanEdit && this.domain.lockedSnInCurrentSession != this.cmRecord.cmsn) {
            if (!this.navigatingBackToProcessing) {
                this.lockCm(this.cmRecord.cmsn);
            }
            this.subscribeCmRecord();
        }

        this.taskDescriptionComment = {
            "id":            "taTask",
            "isReadOnly":    this.isScreenViewOnly,
            "dataSource":    this,
            "bindValue":     "taskDescText",
            "ngChangeEvent": this.updateTaskDescriptionText
        };

        this.taskResultsComment = {
            "id":            "taFollow",
            "isReadOnly":    this.isScreenViewOnly,
            "dataSource":    this,
            "bindValue":     "taskResultsText",
            "ngChangeEvent": this.updateTaskResultsText
        };

        this.selectedCmTaskPlanRowIndex = -1;
        this.indexNeedsToBeSelectedAfterUpdate = -1;
        this.isTaskPlanGridCellUpdating = false;
        this.cmTaskPlanGridConfig = this.getCmTaskPlanGridConfig();

        this.getCmTaskCodeList();
        this.initAttachmentBars();
        if (loadGridData) {
            this.loadCmTaskPlanGrid();
        } else {
            this.cmTaskPlanGridData = lodash.sortBy(this.domain.cmTaskPlanGridData, 'taskSequence');
            this.prepareCmTaskPlanGridData();
        }
    }

    getAllEditableAttachmentComponents(): TipAttachmentBarComponent[] {
        return [this.taskDescriptionAttachmentComponent, this.taskResultAttachmentComponent];
    }

    getCmTaskPlanGridConfig(): TipGridConfig<CmTaskPlanDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.cmTaskCodeGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.cmTaskPlanService.getCmTaskPlanGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
            "allowAdding"  : false,
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.sorting =  {
            "mode": 'none'
        },
        gridConfig.height = 400;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info( 'onContentReady' );
            superOnContentReady(e);
            let keys: CmTaskPlanDTO[] = e.component.getSelectedRowKeys();
            if ( keys.length == 0) {
                this.selectedCmTaskPlanRowIndex = this.selectedCmTaskPlanRowIndex ? this.selectedCmTaskPlanRowIndex : 0;
                console.log("selecting from contentReady", this.selectedCmTaskPlanRowIndex);
                if (this.selectedCmTaskPlanRowIndex >= 0) {
                    e.component.selectRowsByIndexes([this.selectedCmTaskPlanRowIndex]);
                } else if (this.cmTaskPlanGridData && this.cmTaskPlanGridData.length > 0) {
                    this.selectedCmTaskPlanRowIndex = 0;
                    e.component.selectRowsByIndexes([0]);
                }
            } else if (this.cmTaskPlanGridData) {
                let index: number = this.cmTaskPlanGridData.findIndex(element => element.cmTaskPlanPk === keys[0].cmTaskPlanPk);
                if (index == -1 && this.selectedCmTaskPlanRowIndex >= this.cmTaskPlanGridData.length) {
                    index = this.cmTaskPlanGridData.length - 1;
                }
                if (index >= 0) {
                    this.selectedCmTaskPlanRowIndex = index;
                    e.component.selectRowsByIndexes([index]);
                }
            }
            this.updateViews();
        };

        gridConfig.rowDragging = {
            allowReordering: this.gridCanEdit,
            onReorder: this.onReorderTask.bind(this),
            showDragIcons: false
        };

        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            let currentRow: number = e.component.getRowIndexByKey(e.key);
            console.log("onEditingStart: ", currentRow, this.selectedCmTaskPlanRowIndex);
            if ( this.selectedCmTaskPlanRowIndex !== currentRow ) {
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
                if ((e.column.dataField == 'daysRequired' && e.data.dateActionDue)
                    || (e.column.dataField == 'dateActionDue' && e.data.daysRequired && e.data.daysRequired > 0)
                    || (e.column.dataField == 'dateExtended' && !e.data.dateActionDue)) {
                    console.log("cancel edit ", e.data);
                    e.cancel = true;
                }
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            //On grid data update this event is getting fired with null selected data
            if ( e.selectedRowsData.length > 0 ) {
                let currentRow: number = e.component.getRowIndexByKey(e.selectedRowsData[0]);
                console.log("Selection Changed: ", currentRow, this.selectedCmTaskPlanRowIndex);
                if ( ( this.selectedCmTaskPlanRowIndex !== currentRow ) && ( currentRow != -1 ) ) {
                    this.selectedCmTaskPlanRowIndex = currentRow;
                    if (this.isModified) {
                        e.component.saveEditData().then( () => {
                            this.saveTaskPlans().then( (data) => {
                                if (data) {
                                    this.isModified = false;
                                    console.log("selecting from selectionChanged", this.selectedCmTaskPlanRowIndex);
                                    e.component.selectRowsByIndexes([this.selectedCmTaskPlanRowIndex]);
                                    this.updateViews();
                                }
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
            this.saveTaskPlans();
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
                if (this.domain.cmData.cmType.editTaskPlanDateComplete == 'T') {
                    e.component.columnOption("dateCompleted", "allowEditing", true);
                } else {
                    e.component.columnOption("dateCompleted", "allowEditing", false);
                }
                if (e.column && (!e.column.type || e.column.type != "selection")) {
                    e.component.selectRowsByIndexes([e.rowIndex]);
                }
            }
        };

        gridConfig.onRowUpdated = ( e ) =>{
            $log.info( 'onRowUpdated', e );
            let rowNeedsToBeUpdate: CmTaskPlanDTO = this.cmTaskPlanGridData.find(taskPlan => this.checkIfTaskPlansAreSame(taskPlan, e.data));
            if (rowNeedsToBeUpdate) {
                lodash.merge(rowNeedsToBeUpdate, e.data);
            }
            if (this.indexNeedsToBeSelectedAfterUpdate != -1) {
                console.log("selecting from Row Updated", this.selectedCmTaskPlanRowIndex);
                e.component.selectRowsByIndexes([this.indexNeedsToBeSelectedAfterUpdate]);
            }
            this.indexNeedsToBeSelectedAfterUpdate = -1;
            this.isTaskPlanGridCellUpdating = false;
        };

        gridConfig.onRowUpdating = ( e ) =>{
            $log.info( 'onRowUpdating', e );
            this.isModified = true;
            let d = $.Deferred();
            e.cancel = d.promise();
            this.isTaskPlanGridCellUpdating = true;
            if (e.newData.assignTo && (e.oldData.assignTo != e.newData.assignTo)) {
                let params: NcBaseDTO = {
                    "loginId":      e.newData.assignTo,
                    "businessUnit": this.userData.businessUnit
                };
                this.cmTaskPlanService.validateAssignToData(params).subscribe( data =>{
                    if ( data.message ) {
                        if ( data.message.includes( "INVALID" ) ) {
                            e.component.cancelEditData();
                            let warnMessage = data.message.includes("INVALID_MIXED") ? data.message : "ENTER_VALID_LOGINID_OR_APPROVAL_GROUP";
                            this.showMessageBox(warnMessage, MESSAGE_DIALOG_BOX.OK).then(()=>{
                                let index: number = e.component.getRowIndexByKey(e.key);
                                e.component.focus(e.component.getCellElement(index, 'assignTo'));
                                e.component.editCell(index, "assignTo");
                            });
                        }
                        this.isTaskPlanGridCellUpdating = false;
                        d.reject();
                    } else {
                        e.key.assignTo = e.newData.assignTo;
                        this.isModified = true;
                        d.resolve();
                    }
                } );
            } else {
                d.resolve();
            }
        };

        gridConfig.stateStoring = this.cmTaskPlanGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.cmTaskPlanGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    // CM Task Plan Grid Section
    checkIfTaskPlansAreSame(taskPlanA: CmTaskPlanDTO, taskPlanB: CmTaskPlanDTO): boolean {
        return taskPlanA.taskCode == taskPlanB.taskCode && taskPlanA.taskSequence == taskPlanB.taskSequence;
    }

    clickDelete(): void {
        this.showMessageBox('DELETE_TASK_CONFIRM', MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteTasks();
            }
        });
    }

    deleteTasks(): void {
        let dataGrid = this.cmTaskPlanGrid.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        selectedRows.forEach(row => {
            let selectedRowIndex: number = this.cmTaskPlanGridData.indexOf(row);
            this.cmTaskPlanGridData.splice(selectedRowIndex, 1);
        });
        this.saveTaskPlans();
    }

    clickResequence(): void {
        this.showMessageBox('YOU_ARE_ABOUT_TO_RESEQUENCE_TASK_PLAN_DO_YOU_WISH_TO_CONTINUE', MESSAGE_DIALOG_BOX.YESNO).then(resp => {
            if (resp == MESSAGE_DIALOG_BOX.YES) {
                this.resequence();
            }
        });
    }

    resequence(): void {
        let unSortedList: CmTaskPlanDTO[] = lodash.cloneDeep(this.cmTaskPlanGridData);
        let sortedList: CmTaskPlanDTO[] = lodash.sortBy(unSortedList, 'taskSequence');
        for (let i = 0; i < sortedList.length; i++) {
            sortedList[i].taskSequence = i + 1;
        }
        this.cmTaskPlanGridData = lodash.cloneDeep(sortedList);
        this.saveTaskPlans();
    }

    clickComplete(): void {
        let row: CmTaskPlanDTO = this.getSelectedRow();
        if (row) {
            let msg: string = row.taskComplete == 'F' ? 'COMPLETE_TASK_CONFIRM' : 'REOPEN_TASK_CONFIRM';
            this.showMessageBox(msg, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    row.taskReopening = row.taskComplete;
                    row.taskCompleting = row.taskComplete == 'F' ? 'T' : 'F';
                    this.saveTaskPlans();
                }
            });
        }
    }

    saveTaskPlans(fromInsertTask?: boolean): Promise<boolean> {
        let errorMsg: string = "";
        let failedRowData = null;
        let validationMsg: string = "";
       // let validateAssignedToDueDateWpflag = false;
        this.cmTaskPlanGridData.forEach(row => {
            if (this.domain.cmData.cmType.reqTaskActionDueDate == 'T' &&
                !isNullOrEmpty(row.assignTo) &&
                isNullOrEmpty(row.dateActionDue) &&
                isNullOrEmpty(row.daysRequired)) {
                errorMsg += ", " + row.taskCode;
                if (!failedRowData) {
                    failedRowData = row;
                }
            }

            validationMsg = this.validateDueDateAssignedToforTaskCode(row, fromInsertTask);

            if (!failedRowData) {
                failedRowData = row;
            }
            
        });

        if (errorMsg.length > 0 || validationMsg.length > 0 ) {
            if(validationMsg.length > 0 ) {
                return this.messageDialogBoxService.show(validationMsg, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                 this.isModified = false;
                 let dataGrid = this.cmTaskPlanGrid.getGridInstance();
                 let index = dataGrid.getRowIndexByKey(failedRowData);
                 //dataGrid.focus(dataGrid.getRowElement(index));
                 dataGrid.editRow(index);
                 this.updateViews();
                 return false;
             });
            } else {
                let warningMsg: string = this.getVariMessage("INVALID_ACTION_DUE_DATE");
                return this.messageDialogBoxService.show(warningMsg, MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.isModified = false;
                    let dataGrid = this.cmTaskPlanGrid.getGridInstance();
                    let index: number = dataGrid.getRowIndexByKey(failedRowData);
                    this.selectedCmTaskPlanRowIndex = index;
                    dataGrid.selectRowsByIndexes([this.selectedCmTaskPlanRowIndex]);
                    dataGrid.focus(dataGrid.getCellElement(index, 'dateActionDue'));
                    dataGrid.editCell(index, "dateActionDue");
                    this.updateViews();
                    return false;
                });
         }
        } else {
            return TipAttachmentBarComponent.saveAttachmentBars(this.getAllEditableAttachmentComponents()).then(() => {
                this.formatTaskPlanDatesToString(this.cmTaskPlanGridData);
                let request: CmTaskPlanSaveRequestDTO = {
                    "cmsn":               this.cmRecord.cmsn,
                    "loginId":            this.userData.loginId,
                    "businessUnit":       this.userData.businessUnit,
                    "recordBusinessUnit": this.cmRecord.businessUnit,
                    "cmTaskPlans":        this.cmTaskPlanGridData,
                };

                return firstValueFrom(this.cmTaskPlanService.saveCmTaskPlans(request)).then(data => {
                    if (data.message && data.message != "CM_TASK_PLAN_COMPLETION_FAILED_MSG") {
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                        return false;
                    } else {
                        this.isModified = false;
                        this.cmTaskPlanGridData = data.cmTaskPlanList ? data.cmTaskPlanList : [];
                        this.updateDmWhereUsedList();
                        this.prepareCmTaskPlanGridData();
                        if(data.message){
                            let infoMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            this.showMessageBox(infoMessage, MESSAGE_DIALOG_BOX.OK);
                        }
                        return true;
                    }
                });
            });
        }
    }

    formatTaskPlanDatesToString(taskPlanList: CmTaskPlanDTO[]): void {
        if (taskPlanList) {
            let allDateFields: string[] = this.getTaskPlanDateFields();
            taskPlanList.forEach(taskPlan => {
                allDateFields.forEach(dateField => {
                    taskPlan[dateField] = taskPlan[dateField] ? dateToFrmtDateDetailedWithoutAmPm(taskPlan[dateField]) : null;
                });
            });
        }
    }

    getTaskPlanDateFields(): string[] {
        return [ 'dateCompleted', 'dateModified', 'dateActionDue', 'dateExtended' ];
    }

    // Task Description Memo Section
    setEditorConfigTaskDescription(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateTaskDescriptionText();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        editorConfig.readOnly = this.isScreenViewOnly;
        setHtmlConfigToComponent(this.taskDescriptionComponent, editorConfig);
    }

    updateTaskDescriptionText(): void {
        let row: CmTaskPlanDTO = this.getSelectedRow();
        if (row != null) {
            this.isModified = true;
            row.isTaskPlanTextRevised = 'T';
            row.taskPlanText = this.taskDescText;
        }
    }

    // Task Results Memo Section
    setEditorConfigForTaskResults(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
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

    updateTaskResultsText(): void {
        let row: CmTaskPlanDTO = this.getSelectedRow();
        if (row != null) {
            this.isModified = true;
            row.isResultTextRevised = 'T';
            row.taskResultText = this.taskResultsText;
        }
    }

    // Attachment Bars Section
    initAttachmentBars(): void {
        this.taskDescriptionAttachSettings = {
            "isViewOnly":          (this.isScreenViewOnly) ? true : false,
            "moduleType":          "CM",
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
            "moduleType":          "CM",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.cmTaskCodeAttachSettings = {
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

        this.cmTaskTemplateAttachSettings = {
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
        this.setupAttachBars(this.cmTaskCodeAttachSettings);
        this.setupAttachBars(this.cmTaskTemplateAttachSettings);
    }

    saveTaskDescriptionAttachments(attachmentGrp: number): void {
        let row: CmTaskPlanDTO = this.getSelectedRow();
        if (row != null) {
            this.isModified = true;
            row.attachGrpTaskPlan = attachmentGrp;
        }
    }

    saveTaskResultsAttachments(attachmentGrp: number): void {
        let row: CmTaskPlanDTO = this.getSelectedRow();
        if (row != null) {
            this.isModified = true;
            row.attachGrpResult = attachmentGrp;
        }
    }

    // Task Code Grid Section
    getCmTaskCodeList(): void {
        let params: GTaskCodeRequestDTO = {
            "appliesToCM":  "T",
            "businessUnit": this.userData.businessUnit
        };
        this.cmTaskPlanService.getCmTaskCodeList(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.cmTaskCodeList = data.dmTaskCodeList ? data.dmTaskCodeList : [];
            }
        });
    }

    openCmTaskCodeGrid(): void {
        this.clearGridSelection(this.cmTaskCodeGrid);
        this.cmTaskCodeGridData = lodash.cloneDeep(this.cmTaskCodeList);
        this.cmTaskCodeGridConfig = this.getCmTaskCodeGridConfig();
        showModal('#CmTaskCodeModal');
    }

    getCmTaskCodeGridConfig(): TipGridConfig<GTaskCode> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.cmTaskCodeGridContainer);
        gridConfig.columns = this.cmTaskPlanService.getCmTaskCodeGridColumns(this.vari[0]);
        gridConfig.selection = {
            "mode":     "multiple"
        };
        gridConfig.paging = {
            "pageSize": 5
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys: GTaskCode = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                let cmTaskCodeRowData: GTaskCode = e.component.getSelectedRowsData()[0];
                this.cmTaskCodeAttachSettings.attachmentGrp = cmTaskCodeRowData.attachGrpTaskPlan;
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let cmTaskCodeRowData: GTaskCode = e.data;
                this.cmTaskCodeAttachSettings.attachmentGrp = cmTaskCodeRowData.attachGrpTaskPlan;
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.loadCmTaskCodeMemoText(e);
        };
        return gridConfig;
    }

    setEditorConfigTaskCodeText(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.cmTaskCodeTextComponent, editorConfig);
    }

    saveButtonClick(): void {
        let dataGrid = this.cmTaskPlanGrid.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans();
        });
    }

    closeAndNavBack() {
        let failedRowData = null;
        let validationMsg = "";

		if (this.isModified) {
			this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
		} else {
            this.cmTaskPlanGridData.forEach(row => {
                validationMsg =  this.validateDueDateAssignedToforTaskCode(row, false);
        
                    if(!isNullOrEmpty(validationMsg)){
                        if (!failedRowData) {
                            failedRowData = row;
                        }
                    }
    
                    if(validationMsg.length > 0 ) {
                         this.messageDialogBoxService.show(validationMsg, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                         this.isModified = false;
                         let dataGrid = this.cmTaskPlanGrid.getGridInstance();
                         let index = dataGrid.getRowIndexByKey(failedRowData);
                         //dataGrid.focus(dataGrid.getRowElement(index));
                         dataGrid.editRow(index);
                         this.updateViews();
                     });
                    }
            });
            if(isNullOrUndefined(failedRowData)) {
                this.navBackToCmProcessing();
            } 
		}
	}

    cancelAndNavBack(): void {
        let failedRowData = null;
        let validationMsg = "";
        TipAttachmentBarComponent.cancelAttachmentBars(this.getAllEditableAttachmentComponents()).then(() => {
            this.isModified = false;
            this.cmTaskPlanGridData.forEach(row => {
                validationMsg =  this.validateDueDateAssignedToforTaskCode(row, false);
                
                if(!isNullOrEmpty(validationMsg)){
                    if (!failedRowData) {
                        failedRowData = row;
                    }
                }

                if(validationMsg.length > 0 ) {
                     this.messageDialogBoxService.show(validationMsg, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                     this.isModified = false;
                     let dataGrid = this.cmTaskPlanGrid.getGridInstance();
                     let index = dataGrid.getRowIndexByKey(failedRowData);
                     //dataGrid.focus(dataGrid.getRowElement(index));
                     dataGrid.editRow(index);
                     this.updateViews();
                 });
                }
                   
            });
            if(isNullOrUndefined(failedRowData)) {
                this.navBackToCmProcessing();
            }
        });
    }

    loadCmTaskCodeMemoText(e: SelectionChangedEvent): void {
        e.currentSelectedRowKeys.forEach(rowData => {
            let cmTaskCodeTextReqDto: MemoRequestDTO = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": rowData.businessUnit
            };
            if (cmTaskCodeTextReqDto.mtsn != null && cmTaskCodeTextReqDto.mtsn != 0) {
                this.cmTaskPlanService.getMemoText(cmTaskCodeTextReqDto).subscribe(data => {
                    this.cmTaskCodeText = data.text;
                });
            } else {
                this.cmTaskCodeText = '';
            }
        });
    }

    insertTaskByCmTaskCode(): void {
        let selectedRows: GTaskCode[] = this.cmTaskCodeGrid.getGridInstance().getSelectedRowsData();
        hideModal('#CmTaskCodeModal');
        let lastSequence: number = this.findLastSequenceNumber();
        let row: CmTaskPlanDTO = this.getSelectedRow();
        if (row) {
            lastSequence = row.taskSequence;
            let offset: number = selectedRows.length;
            this.adjustRowSequenceBeforeInsert(lastSequence, offset);
        }
        let selectedRowsCopy: GTaskPlanTemplateLowerDetailsDTO[] = lodash.cloneDeep(selectedRows);
        this.cloneAttachments(selectedRowsCopy, lastSequence);
    }

    insertTask(selectedRows: GTaskPlanTemplateLowerDetailsDTO[], lastSequence: number): void {
        if (!selectedRows) {
            return;
        }

        let nullFields: string[] = [
            "parentTpsn", "dateCompleted", "completedBy", "dateInspected", "inspectedBy", "dateModified",
            "dateActionDue", "dateExtended", "extendedBy", "nextEscDate", "lastEscLoginid",  "organization"
        ];

        for (let i = 0; i < selectedRows.length; i++) {
            let taskObject: CmTaskPlanDTO = {
                "cmsn":                  this.cmRecord.cmsn,
                "businessUnit":          this.userData.businessUnit,
                "taskCode":              selectedRows[i].taskCode,
                "taskDesc":              selectedRows[i].taskDesc,
                "whoModified":           this.userData.loginId,
                "taskSequence":          ++lastSequence,
                "taskPlanMtsn":          selectedRows[i].taskPlanMtsn,
                "assignTo":              selectedRows[i].assignTo,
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
            };

            nullFields.forEach(field => {
                taskObject[field] = null;
            });

            this.cmTaskPlanGridData.push(taskObject);
        }
        this.saveTaskPlans(true);
    }

    findLastSequenceNumber(): number {
        let sequences: number[] = [];
        this.cmTaskPlanGridData.forEach(element => {
            sequences.push(element.taskSequence);
        });
        return sequences.length > 0 ? Math.max.apply(null, sequences) : 0;
    }

    getSelectedRow(): CmTaskPlanDTO {
        let row: CmTaskPlanDTO = this.cmTaskPlanGrid.getGridInstance().getSelectedRowsData()[0];
        return row;
    }

    // Task Plan Template Grid Section
    openTaskPlanTemplateGrid(): void {
        if (this.taskPlanTemplateUpper.length == 0) {
            this.clearGridSelection(this.taskPlanTemplateUpperGrid);
            this.clearGridSelection(this.taskPlanTemplateLowerGrid);
            this.taskPlanTemplateUpperGridConfig = this.getTaskPlanTemplateUpperGridConfig();
            this.taskPlanTemplateLowerGridConfig = this.getTaskPlanTemplateLowerGridConfig();
            let params: GTaskPLanTemplateListRequestDTO = {
                "RStatus":      "A",
                "appliesToCM":  "T",
                "businessUnit": this.userData.businessUnit
            };
            this.cmTaskPlanService.getCmTaskPlanTemplateList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.taskPlanTemplateUpper = data.taskPlanTemplates ? data.taskPlanTemplates : [];
                    this.getCmTypeTaskPlanTempRelList();
                }
            });
        } else {
            this.getCmTypeTaskPlanTempRelList();
        }
    }

    getTaskPlanTemplateUpperGridConfig(): TipGridConfig<GTaskPlanTemplateDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateUpperGridContainer);
        gridConfig.columns = this.cmTaskPlanService.getTaskPlanGridTemplateUpperColumns(this.vari[0]);
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.cmTaskTemplateText = '';
                let rows = e.component.getSelectedRowsData();
                this.taskPlanTemplateLower = rows[0].gtaskPlanTemplateLower;
            }
        };
        gridConfig.paging = {
            "pageSize": 5
        };
        return gridConfig;
    }

    getTaskPlanTemplateLowerGridConfig(): TipGridConfig<GTaskPlanTemplateLowerDetailsDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanTemplateLowerGridContainer);
        gridConfig.columns = this.cmTaskPlanService.getTaskPlanGridTemplateLowerColumns(this.vari[0]);
        gridConfig.paging = {
            "pageSize": 5
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let keys: GTaskPlanTemplateLowerDetailsDTO[] = e.component.getSelectedRowKeys();
            let found: GTaskPlanTemplateLowerDetailsDTO;
            if (lodash.size(keys)) {
                found = this.taskPlanTemplateLower.find(element => element.taskCode === keys[0].taskCode);
            }
            if (keys.length == 0 || !found) {
                e.component.selectRowsByIndexes([0]);
                let cmTaskCodeRowData: GTaskPlanTemplateLowerDetailsDTO = e.component.getSelectedRowsData()[0];
                if (cmTaskCodeRowData) {
                    this.cmTaskTemplateAttachSettings.attachmentGrp = cmTaskCodeRowData.attachGrpTaskPlan;
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let cmTaskCodeRowData: GTaskPlanTemplateLowerDetailsDTO = e.data;
                this.cmTaskTemplateAttachSettings.attachmentGrp = cmTaskCodeRowData.attachGrpTaskPlan;
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.loadCmTaskTemplateMemoText(e);
        };
        return gridConfig;
    }

    loadCmTaskTemplateMemoText(e: SelectionChangedEvent): void {
        e.currentSelectedRowKeys.forEach(rowData => {
            let cmTaskTemplateTextReqDto: MemoRequestDTO = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         rowData.taskPlanMtsn,
                "businessUnit": this.userData.businessUnit
            };
            if (cmTaskTemplateTextReqDto.mtsn != null && cmTaskTemplateTextReqDto.mtsn != 0) {
                this.cmTaskPlanService.getMemoText(cmTaskTemplateTextReqDto).subscribe(data => {
                    this.cmTaskTemplateText = data.text;
                });
            } else {
                this.cmTaskTemplateText = '';
            }
        });
    }

    insertTaskUsingTemplate(): void {
        hideModal('#CmTaskPlanTemplateModal');
        let lastSequence: number = this.findLastSequenceNumber();
        let selectedRowsCopy: GTaskPlanTemplateLowerDetailsDTO[] = lodash.cloneDeep(this.taskPlanTemplateLower);
        selectedRowsCopy.sort((a, b)=>{
            return a.taskSequence - b.taskSequence;
        });
        let row: CmTaskPlanDTO = this.getSelectedRow();
        if (row) {
            lastSequence = row.taskSequence;
            let offset: number = selectedRowsCopy.length;
            this.adjustRowSequenceBeforeInsert(lastSequence, offset);
        }
        this.cloneAttachments(selectedRowsCopy, lastSequence);
    }

    cloneAttachments(selectedRows: GTaskPlanTemplateLowerDetailsDTO[], lastSequence: number): void {
        let promiseList = [];
        selectedRows.forEach(rowData => {
            if (rowData.attachGrpTaskPlan) {
                let copyAttachmentsDTO: AttachmentCopyRequestDTO = {
                    "copyFromAttachmentDTO": {},
                    "copyToAttachmentDTO":   {}
                };
                copyAttachmentsDTO.copyFromAttachmentDTO.moduleType = 'G';
                copyAttachmentsDTO.copyFromAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyFromAttachmentDTO.businessUnit = rowData.businessUnit;
                copyAttachmentsDTO.copyFromAttachmentDTO.attachmentGrp = rowData.attachGrpTaskPlan;
                copyAttachmentsDTO.copyToAttachmentDTO.moduleType = 'CM';
                copyAttachmentsDTO.copyToAttachmentDTO.rStatus = "A";
                copyAttachmentsDTO.copyToAttachmentDTO.businessUnit = this.userData.businessUnit;
                copyAttachmentsDTO.copyToAttachmentDTO.attachmentGrp = 0;
                let promise = firstValueFrom(this.tipSharedService.angularDataService.copyAttachments(copyAttachmentsDTO)).then(data => {
                    rowData.attachGrpTaskPlan = data;
                });
                promiseList.push(promise);
            }
        } );
        //Memo texts are being handled on the server
        Promise.all(promiseList).then(() => {
            this.insertTask(selectedRows, lastSequence);
        } );
    }

    navBackToCmProcessing(): void {
        this.navigatingBackToProcessing = true;
        this.setCurrentRecord(this.domain.currentGridResults[this.domain.currentCmRecordIndex]).then(() => {
            this.uiRouter.stateService.go('app.changemanagement.cmprocessing');
        });
    }
    
    onReorderTask(e: RowDraggingReorderEvent): void {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex: number = this.cmTaskPlanGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex: number = this.cmTaskPlanGridData.indexOf(e.itemData);
        const draggingRowKey: CmTaskPlanDTO = this.cmTaskPlanGridData[draggingIndex];
        const targetRowKey: CmTaskPlanDTO = this.cmTaskPlanGridData[targetIndex];
        let draggingSequence: number = draggingRowKey.taskSequence;
        let targetSequence: number = targetRowKey.taskSequence;
        let draggingDirection: number = ( targetSequence < draggingSequence ) ? 1 : -1;
        let moveTo: CmTaskPlanDTO = lodash.cloneDeep( targetRowKey );
        this.cmTaskPlanGridData.forEach(row => {
            if (row.taskSequence > Math.min(targetSequence, draggingSequence) && row.taskSequence < Math.max(targetSequence, draggingSequence)) {
                row.taskSequence += draggingDirection;
            }
        });
        this.cmTaskPlanGridData[targetIndex].taskSequence += draggingDirection;
        this.cmTaskPlanGridData[draggingIndex].taskSequence = moveTo.taskSequence;
        this.cmTaskPlanGridData.sort((a, b) => {
            return a.taskSequence - b.taskSequence;
        });
    }

    loadCmTaskPlanGrid(): void {
        let params: CmTaskPlanListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "cmsn":         this.cmRecord.cmsn
        };
        this.cmTaskPlanService.getCmTaskPlanList(params).subscribe(data => {
            $log.info( 'Received: ', data );
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.cmTaskPlanGridData = data.cmTaskPlanList ? data.cmTaskPlanList : [];
                this.domain.cmTaskPlanGridData = this.cmTaskPlanGridData;
                this.prepareCmTaskPlanGridData();
            }
        });
    }

    openPersonApprovalGroupModal(index: number): void {
        this.loginIdFindFormClickIndex = index;
        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.domain.getCmRecord().cmSupplier, this.domain.getCmRecord().siteCode, true, true, true);
        this.reassignFindForm.loadComponent().then(element => {
            element.showPersonApprovalFindForm(false, supplierRestObj);
        })
    }

    approvalGroupFindFormGridClickOK(rows: AssigneeRecordDataDTO[]) {
        this.isModified = true;
        let dataGrid = this.cmTaskPlanGrid?.getGridInstance();
        let key: CmTaskPlanDTO = dataGrid.getKeyByRowIndex(this.loginIdFindFormClickIndex);
        if (rows && rows[0]) {
            let index: number = this.cmTaskPlanGridData.findIndex(row => row.cmTaskPlanPk === key.cmTaskPlanPk);
            if (index > -1) {
                if (rows[0].apprGrp || rows[0].description) {
                    this.cmTaskPlanGridData[index].assignTo = rows[0].apprGrp;
                } else if (rows[0].loginId) {
                    this.cmTaskPlanGridData[index].assignTo = rows[0].loginId;
                }
            }
        }
    }

    updateViews(): void {
        let row: CmTaskPlanDTO = this.getSelectedRow();
        if (row) {
            let index: number = this.cmTaskPlanGridData.findIndex(element => element.cmTaskPlanPk === row.cmTaskPlanPk);
            if (index >= 0) {
                if (row.isTaskPlanTextRevised != 'T' && row.isResultTextRevised != 'T' ) {
                    this.updateMemoText(row);
                }
                this.taskDescriptionAttachSettings.attachmentGrp = row.attachGrpTaskPlan;
                this.taskResultsAttachSettings.attachmentGrp = row.attachGrpResult;
                return;
            }
        }
        this.taskDescText = '';
        this.taskResultsText = '';
        this.taskDescriptionAttachSettings.attachmentGrp = 0;
        this.taskResultsAttachSettings.attachmentGrp = 0;
    }

    updateMemoText(row: CmTaskPlanDTO): void {
        this.taskDescText = '';
        this.taskResultsText = '';
        this.getMemo(row.taskPlanMtsn, false);
        this.getMemo(row.resultMtsn, true);
        row.isTaskPlanTextRevised = 'F';
        row.isResultTextRevised = 'F';
    }

    getMemo(mtsn: number, isResult: boolean): void {
        let resultTextReqDto: MemoRequestDTO = {
            "moduleType":   "CM",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (resultTextReqDto.mtsn != null && resultTextReqDto.mtsn != 0) {
            this.cmTaskPlanService.getMemoText(resultTextReqDto).subscribe(data => {
                if (isResult) {
                    this.taskResultsText = data.text;
                } else {
                    this.taskDescText = data.text;
                }
            });
        }
    }

    openDmTaskCodeFindForm(rowIndex: number): void {
        this.rowIndexForTaskCodeFindForm = rowIndex;
        this.dmTaskCodeFindForm.loadComponent().then(element => {
            element.showFindForm("CM");
        });
    }

    dmTaskCodeFindFormGridClickOK(data: DmTaskCodeFindFormEvent): void {
        if (data && data.length > 0) {
            this.setTaskCodeData(data[0], this.rowIndexForTaskCodeFindForm);
        }
    }

    validateAndSetTaskCode(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        let taskCode: string = lodash.toUpper(e.value);
        let cellElement: HTMLElement = GridComponent.getCellElement(options);
        let rowIndex: number = options.rowIndex;
        let index: number = this.cmTaskCodeList.findIndex(row => row.taskCode === taskCode);
        if (index > -1) {
            this.setTaskCodeData(this.cmTaskCodeList[index], rowIndex);
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("INVALID_TASK_CODE"), MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = this.cmTaskPlanGrid.getGridInstance();
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "taskCode");
            });
        }
    }

    setTaskCodeData(taskCodeData: GTaskCode, rowIndex: number): void {
        let dataGrid = this.cmTaskPlanGrid.getGridInstance();
        let key: CmTaskPlanDTO = dataGrid.getKeyByRowIndex(rowIndex);
        let index: number = this.cmTaskPlanGridData.findIndex(row => row.cmTaskPlanPk === key.cmTaskPlanPk);
        if (index > -1) {
            this.cmTaskPlanGridData[index].taskCode = taskCodeData.taskCode;
            this.cmTaskPlanGridData[index].taskDesc = taskCodeData.taskDesc;
            this.isModified = true;
        }
    }

    taskSequenceChanged(e: NumberBoxValueChangedEvent, options: ColumnEditCellTemplateData): void {
        $log.info('taskSequenceChanged', e, options);
        if(this.validateTaskSequence(e, options)) {
            options.setValue(e.value);
            this.isModified = true;
        }
    }

    validateTaskSequence(e: NumberBoxValueChangedEvent, options: ColumnEditCellTemplateData): boolean {
        if (isNullOrEmpty(e.value) || this.isDuplicateTaskPlan(options.data.taskCode, e.value)) {
            let cellElement: HTMLElement = GridComponent.getCellElement(options);
            let rowIndex: number = options.rowIndex;
            let message = isNullOrEmpty(e.value) ? "INVALID_TASK_SEQUENCE" : "DUPLICATE_RECORD_IN_GRID";
            this.showMessageBox(message, MESSAGE_DIALOG_BOX.OK).then(() => {
                let dataGrid = this.cmTaskPlanGrid.getGridInstance();
                dataGrid.focus(cellElement);
                dataGrid.editCell(rowIndex, "taskSequence");
            });
            return false;
        }
        return true;
    }

    isDuplicateTaskPlan(taskCode: string, taskSequence: number): boolean {
        return this.cmTaskPlanGridData.findIndex(taskPlan => taskPlan.taskCode == taskCode && taskPlan.taskSequence == taskSequence) != -1;
    }

    prepareCmTaskPlanGridData(): void {
        this.cmTaskPlanGridData = lodash.sortBy(this.cmTaskPlanGridData, 'taskSequence');
        this.cmTaskPlanGridData.forEach(row => {
            row.isTaskPlanTextRevised = "F";
            row.isResultTextRevised = "F";
        });
        this.taskPlanGridDataCopy = lodash.cloneDeep(this.cmTaskPlanGridData);
    }

    getCmTypeTaskPlanTempRelList(): void {
        if (this.currentSelectedRecordCmType != this.domain.getCmType().type) {
            this.currentSelectedRecordCmType = this.domain.getCmType().type;
            let params: CmTypeRequestDTO = {
                "type":         this.currentSelectedRecordCmType,
                "businessUnit": this.userData.businessUnit
            };

            this.cmTaskPlanService.getCmTypeTaskPlanTempRelList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.cmTypeTaskPlanTempRelList != null) {
                        this.cmTypeTaskPlanTempRelList = data.cmTypeTaskPlanTempRelList;
                    } else {
                        this.cmTypeTaskPlanTempRelList = [];
                    }
                    if (this.cmTypeTaskPlanTempRelList.length > 0) {
                        this.taskPlanTemplateUpper = this.taskPlanTemplateUpper.filter(item => {
                            return this.cmTypeTaskPlanTempRelList.find(element =>  {
                                return element.templateName === item.gtaskPlanTemplateUpper.templateName;
                            });
                        });
                    }
                    this.showCmTaskPlanTemplateModal();
                }
            });
        } else {
            this.showCmTaskPlanTemplateModal();
        }
    }

    showCmTaskPlanTemplateModal(): void {
        showModal('#CmTaskPlanTemplateModal');
        setTimeout(() => {
            let dataGrid = this.taskPlanTemplateUpperGrid.getGridInstance();
            dataGrid.selectRowsByIndexes([0]);
            this.cmTaskTemplateText = '';
            let rows: GTaskPlanTemplateDTO[] = dataGrid.getSelectedRowsData();
            this.taskPlanTemplateLower = rows[0].gtaskPlanTemplateLower;
        }, 100);
    }

    completeDisabled(): boolean {
        if (this.isScreenViewOnly) {
            return true;
        }
        let dataGrid = this.cmTaskPlanGrid?.getGridInstance();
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

    clearGridSelection(gridComponent: GridComponent): void {
        let dataGrid = gridComponent.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    drillDownInfoForAssignTo(value: string): void {
        let params: InfoDrilldownRequestDTO = {
            "drilldownType":  INFO_DRILLDOWN_TYPE.ASSIGNTO,
            "drilldownValue": value,
            "businessUnit":   this.userData.businessUnit
        }
        this.infoDrillDown.loadComponent().then(element => {
            element.showInfoDrilldown(this.vari[0].ASSIGNED_TO, params);
        });
    }

    adjustRowSequenceBeforeInsert(lastSequence: number, offset: number): void {
        for (let dataIndex = 0; dataIndex < this.cmTaskPlanGridData.length; dataIndex++) {
            if (this.cmTaskPlanGridData[dataIndex].taskSequence > lastSequence) {
                this.cmTaskPlanGridData[dataIndex].taskSequence += offset;
            }
        }
    }

    validateDueDateAssignedToforTaskCode(row, fromInsertTask){
        let validationMsg = "";
        if((!isNullOrUndefined(fromInsertTask) && !fromInsertTask) || isNullOrUndefined(fromInsertTask))
            {
            if(this.domain.cmData.cmRecord.cmStatus == 'WP' && this.domain.cmData.cmType.validateAssignedToDueDateWp == 'T' && (isNullOrEmpty(row.assignTo) || isNullOrEmpty(row.dateActionDue)))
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
        for (let savedRow of this.cmTaskPlanGridData) {
            let prevRow = this.taskPlanGridDataCopy?.find(row => row.cmTaskPlanPk == savedRow.cmTaskPlanPk);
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

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                //add validation here
                let failedRowData = null;
                this.cmTaskPlanGridData.forEach(row => {
                   let validationMsg =  this.validateDueDateAssignedToforTaskCode(row, false);
                    
                    if(!isNullOrEmpty(validationMsg)){
                        if (!failedRowData) {
                            failedRowData = row;
                        }
                    }
    
                    if(validationMsg.length > 0 ) {
                         this.messageDialogBoxService.show(validationMsg, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                         this.isModified = false;
                         let dataGrid = this.cmTaskPlanGrid.getGridInstance();
                         let index = dataGrid.getRowIndexByKey(failedRowData);
                         //dataGrid.focus(dataGrid.getRowElement(index));
                         dataGrid.editRow(index);
                         this.updateViews();
                     });
                    }   
                });
                if(!isNullOrUndefined(failedRowData)){
                    return false;
                }
                if (this.isModified) {
                    this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                    return false;
                }
                this.unlockCm(this.cmRecord?.cmsn);
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}
