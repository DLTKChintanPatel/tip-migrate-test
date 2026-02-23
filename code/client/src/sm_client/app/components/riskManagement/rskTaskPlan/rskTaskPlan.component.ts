'use strict';
import * as lodash from 'lodash';
import { OnInit, OnDestroy, AfterViewInit, Component, ViewChild } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { RskTaskPlanDTO } from 'src/sm_client/app/common/dataservice/dto/rskTaskPlanDTO.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX, MODULE_NAME } from 'src/sm_client/app/components/common/enums-angular';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { LinkedCaCreationParams, TipLinkedCaCreationPromptComponent } from '../../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.component';
import { ExtendedRskRecord, RiskManagementDomain } from '../riskManagement.domian';
import { RiskManagementService } from '../riskManagement.svc';
import { RiskManagementCommonController } from '../riskManagementCommon.controller';
import { RskTaskPlanService } from './rskTaskPlan.svc';
import dxDataGrid from 'devextreme/ui/data_grid';
import dxHtmlEditor, { Properties } from 'devextreme/ui/html_editor';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { RskTypeHist } from 'src/sm_client/app/common/dataservice/domain/rskTypeHist.model';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { FmeSaveMemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeSaveMemoRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { RskTaskPlanSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTaskPlanSaveRequestDTO.model';
import { RskTaskPlanListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTaskPlanListRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { ReasonDateExtendedModalClosedEvent, TipTaskPlanCommonComponent } from '../../tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.component';
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import TaskPlanUtil from 'src/sm_client/app/utils/taskPlan.util';
import { TaskPlanEmailRequestDTO } from 'src/sm_client/app/common/dataservice/dto/taskPlanEmailRequestDTO.model';

export interface LinkedCaCreationRskRecordType extends ExtendedRskRecord {
    maxRiskImpact?: string;
    rskTaskPlanGridData?: RskTaskPlanDTO[];
    rskTaskPlanForCaList?: RskTaskPlanDTO[];
}

@Component({
    selector: 'rsk-task-plan',
    templateUrl: './rskTaskPlan.html',
    standalone: true,
    imports: [
        CommonModule,
        DxHtmlEditorModule,
        DxTextBoxModule,
        GridComponent,
        FormsModule,
        TipZoomMemoFormComponent,
        TipInfoDrilldownComponent,
        ReassigneeFindFormComponent,
        TipLinkedCaCreationPromptComponent,
        TipTaskPlanCommonComponent
    ]
})
export class RskTaskPlanComponent extends RiskManagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    rskTaskPlanGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    rskTaskPlanGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    rskTaskPlanGridConfig: TipGridConfig<RskTaskPlanDTO>;
    rskTaskPlanGridHelper: GridHelper;
    rskTaskPlanGridData: RskTaskPlanDTO[];
    originalRskTaskPlanGridData: RskTaskPlanDTO[];
    rskTaskPlanForCaGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    rskTaskPlanForCaGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    rskTaskPlanForCaGridConfig: TipGridConfig<RskTaskPlanDTO>;
    rskTaskPlanForCaGridHelper: GridHelper;
    rskTaskPlanForCaList: RskTaskPlanDTO[];
    rskRecord: ExtendedRskRecord;
    gridCanEdit: boolean;
    isScreenViewOnly: boolean;
    isModified: boolean;
    isTaskPlanRestrictToClose: boolean;
    forceLoadRskTaskRelatedMemo: boolean;
    enableRskTaskPlanRecordsForCaOk: boolean;
    selectedRskTaskPlanRowIndex: number;
    loginIdFindFormClickIndex: number;
    taskDescriptionComment: TipQaUiElement;
    taskDescText: string;
    assignToField: string;
    thisContext: RskTaskPlanComponent = this;
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    linkedCaCreationPrompt = new LazyLoadedChildHelper<TipLinkedCaCreationPromptComponent>();
    dateExtendedRecordIndex: number;
    isRowFocusedAfterWarning: boolean;
    editableColumns: string[] = [];
    private isSaving: boolean = false;
    assignToChangedTaskPlanList: TaskPlanEmailRequestDTO = {rskTaskPlans: []};
    rskTaskPlanListBeforeSendingEmail: RskTaskPlanDTO[] = [];
    
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    @ViewChild(TipLinkedCaCreationPromptComponent) set linkedCaCreationPromptInit(element: TipLinkedCaCreationPromptComponent) {
        this.linkedCaCreationPrompt.componentSetter(element);
    }
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }
    taskPlanCommon = new LazyLoadedChildHelper<TipTaskPlanCommonComponent>();
    @ViewChild(TipTaskPlanCommonComponent) set taskPlanCommonInit(element: TipTaskPlanCommonComponent) {
        this.taskPlanCommon.componentSetter(element);
    }
    @ViewChild(TipZoomMemoFormComponent) zoomMemoForm: TipZoomMemoFormComponent;
    @ViewChild('rskTaskPlanGrid') rskTaskPlanGrid: GridComponent;
    @ViewChild('rskTaskPlanForCaGrid') rskTaskPlanForCaGrid: GridComponent;
    @ViewChild('taskDescHtmlEditor') taskDescHtmlEditor: DxHtmlEditorComponent;

    constructor(public rskTaskPlanService: RskTaskPlanService, domain: RiskManagementDomain, riskManagementService: RiskManagementService, tipSharedService: TipSharedService, notificationService: NotificationService, router: Router) {
        super("rskTaskPlan", domain, tipSharedService, notificationService, riskManagementService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.rskTaskPlanGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_TASK_PLAN_GRID_CONTAINER;
        this.rskTaskPlanGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_TASK_PLAN_GRID_GENERIC_NAME;
        this.rskTaskPlanForCaGridContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_TASK_PLAN_RECORDS_FOR_CA_GRID_CONTAINER;
        this.rskTaskPlanForCaGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_TASK_PLAN_RECORDS_FOR_CA_GRID_GENERIC_NAME;
        this.forceLoadRskTaskRelatedMemo = false;

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.RSK_RECORD_CHANGED, () => {
            if (this.isModified) {
                this.saveTaskPlans().then(() => {
                    this.isModified = false;
                    this.activate(true);
                });
            } else {
                this.activate(true);
            }
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.MAKE_SCREEN_VIEW_ONLY, () => {
            this.setScreenViewOnly();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.rskTaskPlanGridHelper = new GridHelper(this.angularDataService, this.rskTaskPlanGridContainer, this.rskTaskPlanGridGenericName, this.rskTaskPlanGrid.getGridInstance());
        this.rskTaskPlanForCaGridHelper = new GridHelper(this.angularDataService, this.rskTaskPlanForCaGridContainer, this.rskTaskPlanForCaGridGenericName, this.rskTaskPlanForCaGrid.getGridInstance());
        this.activate(false);
        this.setEditorConfigTaskDescription();
    }
    
    activate(isLockingRskRecord?: boolean): void {
        this.rskRecord = this.domain.getRskRecord();
        this.rskTaskPlanForCaList = [];
        this.rskTaskPlanGridData = [];
        this.originalRskTaskPlanGridData = [];
        this.gridCanEdit = !this.isScreenReadOnly() && this.rskRecord.rskStatus === "WP";
        this.isScreenViewOnly = !this.gridCanEdit;
        this.isTaskPlanRestrictToClose = false;
        this.enableRskTaskPlanRecordsForCaOk = false;
        this.assignToField = "assignTo";

        if (!this.isScreenViewOnly && this.domain.lockedSnInCurrentSession != this.rskRecord.rsksn) {
            if(isLockingRskRecord) {
                this.lockRskRecord(this.rskRecord.rsksn);
            }
            this.subscribeRskRecord();
        }

        if (this.domain.rskData.rskType.restrictTaskCompletion === 'T' && (this.userData.loginId !== this.rskRecord.rskWhoResp)) {
            this.isTaskPlanRestrictToClose = true;
        }

        this.taskDescriptionComment = {
            "id":            "taTask",
            "isReadOnly":    this.isSelectedTaskViewOnly(),
            "dataSource":    this,
            "bindValue":     "taskDescText",
            "ngChangeEvent": this.updateTaskDescriptionText
        };

        this.selectedRskTaskPlanRowIndex = -1;
        if (!this.rskTaskPlanGridConfig) {
            this.rskTaskPlanGridConfig = this.getRskTaskPlanGridConfig();
        }
        if (!this.rskTaskPlanForCaGridConfig) {
            this.rskTaskPlanForCaGridConfig = this.getRskTaskPlanRecordsForCaGridConfig();
        }
        this.loadRskTaskPlanGrid();
    }

    getRskTaskPlanGridConfig(): TipGridConfig<RskTaskPlanDTO> {
        let gridConfig: TipGridConfig<RskTaskPlanDTO> = GridComponent.getGridDefaultConfig(this.rskTaskPlanGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.rskTaskPlanService.getRskTaskPlanGridColumns(this.vari[0], this);
        this.editableColumns = GridHelper.getEditableColumns(gridConfig.columns);
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit,
        };
        gridConfig.sorting =  {
            "mode": 'none'
        },
        gridConfig.allowColumnReordering = false;
        gridConfig.columnChooser = {
            "enabled": false
        };
        gridConfig.height = 580;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.rskTaskPlanGridData.length > 0) {
                let keys: RskTaskPlanDTO[] = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    this.selectedRskTaskPlanRowIndex = this.selectedRskTaskPlanRowIndex ? this.selectedRskTaskPlanRowIndex : 0;
                    e.component.selectRowsByIndexes([this.selectedRskTaskPlanRowIndex]);
                    this.updateViews();
                } else if (this.rskTaskPlanGridData) {
                    let index: number = this.rskTaskPlanGridData.findIndex(row => row.rskTaskPlanPk && keys[0].rskTaskPlanPk ? row.rskTaskPlanPk === keys[0].rskTaskPlanPk : row.taskSequence === keys[0].taskSequence);
                    if (index >= 0) {
                        this.selectedRskTaskPlanRowIndex = index;
                        e.component.selectRowsByIndexes([index]);
                        if (this.forceLoadRskTaskRelatedMemo) {
                            this.updateViews();
                            this.forceLoadRskTaskRelatedMemo = false;
                        }
                    }
                }
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == "dataRow") {
                if (e.dataField == "risk") {
                    e.editorOptions.maxLength = 30;
                }
                if (e.dataField == "ptAreasOfImp") {
                    e.editorOptions.maxLength = 50;
                }
                if (e.dataField == "action") {
                    e.editorOptions.maxLength = 255;
                }

                let findFormAndSelectDataFields = [
                    "ptAreasOfImp", "severity", "likelihood", "reEvalSeverity", "reEvalLikelihood"
                ];
                let textBoxAndDateDataFields = [
                    "risk", "action", "reEvalRiskImpact", "dateActionDue", "dateExtended"
                ];
                if([...findFormAndSelectDataFields, ...textBoxAndDateDataFields].indexOf(e.dataField) != -1) {
                    e.editorOptions.onValueChanged = (args) => {
                        this.lockRskRecord(this.rskRecord.rsksn);
                        this.isModified = true;
                        e.row.data[e.dataField] = args.value;
                        e.row.data.isDateExtendedUpdated = e.dataField === "dateExtended" ? true : e.row.data.isDateExtendedUpdated;
                        e.setValue(args.value);
                        if(["ptAreasOfImp", "dateActionDue", "dateExtended"].indexOf(e.dataField) != -1) {
                            this.updateReEvalRiskRatio(e.row.data);
                        }
                    }
                }
            }

            e.editorOptions.onFocusIn = () => {
                if (e.editorName === 'dxTextBox' && this.isModified) {
                    this.lockRskRecord(this.rskRecord.rsksn);
                    this.autoSave();
                }
            };
        };

        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);

            if (e.data && this.isTaskCompleted(e.data)) {
                e.cancel = true;
                return;
            }
            if (e.data) {
                if (e.column.dataField == 'dateExtended' && !e.data.dateActionDue) {
                    e.cancel = true;
                }
                let rskType: RskTypeHist = this.domain.getRskType();
                if (e.column.dataField == 'dateCompleted' && rskType && rskType.editTaskPlanDateComplete != 'T') {
                    e.cancel = true;
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            //On grid data update this event is getting fired with null selected data
            if (e.selectedRowKeys.length > 0) {
                let currentRow: number = e.component.getRowIndexByKey(e.selectedRowKeys[0]);
                if ((this.selectedRskTaskPlanRowIndex !== currentRow) && (currentRow != -1)) {
                    this.selectedRskTaskPlanRowIndex = currentRow;
                    if (this.isModified) {
                        this.isModified = false;
                        e.component.saveEditData().then(() => {
                            this.saveTaskPlans().then((success) => {
                                if (success) {
                                    e.component.selectRowsByIndexes([currentRow]);
                                }
                            });
                        });
                    }
                    this.updateViews();
                }
            }
        };

        gridConfig.onRowRemoved = (e) => {
            e.component.saveEditData();
            this.isModified = true;
            this.saveTaskPlans();
        };

        gridConfig.onRowPrepared = (e) => {
            if (e.rowType != 'data') {
                return;
            }
        };

        gridConfig.onRowUpdating = ( e ) =>{
            // TODO: Fix hlog usage - $log.info( 'onRowUpdating', e );
            this.isModified = true;
            this.lockRskRecord(this.rskRecord.rsksn);
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.data) {
                GridHelper.addRemoveReadOnly(e, this.editableColumns, (data) => this.isTaskCompleted(data));
            }
        };

        gridConfig.onCellClick = (e) => {
            if(e.data) {
                GridHelper.addRemoveReadOnly(e, this.editableColumns, (data) => this.isTaskCompleted(data));
                e.component.selectRowsByIndexes([e.rowIndex]);
            }
        };

        gridConfig.customizeColumns = (columns) => {
            for (let i: number = 0; i < columns.length; i++) {
                columns[i].visibleIndex = i;
            }
        };

        gridConfig.onFocusedCellChanged = (e) => {
            if ( this.isModified && (e.column.dataField === 'assignTo' || e.column.dataField === 'owner'))  {
                 this.autoSave();
            }
         };

         gridConfig.onKeyDown = (e) => {
            // TODO: Fix hlog usage - $log.info('onKeyDown', e.event.key);
            if (e.event.key == 'Enter' || e.event.key == 'Tab') {
                e.handled = true;
                this.autoSave();
            }
        };

        gridConfig.onRowUpdated = ( e ) =>{
            // TODO: Fix hlog usage - $log.info( 'onRowUpdated', e );
            this.isModified = true;
            this.lockRskRecord(this.rskRecord.rsksn);
        }

        gridConfig.stateStoring = this.rskTaskPlanGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.rskTaskPlanGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    setScreenViewOnly (): void {
        this.gridCanEdit = false;
        this.isScreenViewOnly = true;
    }

    validateAndSetLoginIdData(loginId: string, rowIndex: number, cellElement: HTMLElement, field: string): void {
        if (!isNullOrEmpty(loginId)) {
            let params: NcBaseDTO = {
                "loginId":      loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.rskTaskPlanService.validateAssignToData(params).subscribe(data =>{
                if (data.message) {
                    if (data.message.includes("INVALID")) {
                        let msgKey: string = field == "assignTo" ?
                            "ENTER_VALID_LOGINID_OR_APPROVAL_GROUP" :
                            "THE_LOGIN_ID_OR_APPROVAL_GROUP_ENTERED_IS_NOT_VALID";
                        this.showMessageBox(msgKey, MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.focusCellByTaskPlan(field, null, rowIndex, cellElement);
                        });
                    } else {
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.setOwnerOrAssignToData(loginId, field, rowIndex);
                }
            });
        } else {
            this.setOwnerOrAssignToData(loginId, field, rowIndex);
        }
        this.isModified = true;
    }

    setOwnerOrAssignToData(loginId: string, field: string, rowIndex: number): void {
        let datagrid: dxDataGrid = this.rskTaskPlanGrid.getGridInstance();
        let key: RskTaskPlanDTO = datagrid.getKeyByRowIndex(rowIndex);
        let index: number = this.rskTaskPlanGridData.findIndex(row => row.rskTaskPlanPk === key.rskTaskPlanPk);
        if (index > -1) {
            this.rskTaskPlanGridData[index][field] = loginId;
            this.isModified = true;
            this.lockRskRecord(this.rskRecord.rsksn);
        }
    }

    getRskTaskPlanRecordsForCaGridConfig(): TipGridConfig<RskTaskPlanDTO> {
        let gridConfig: TipGridConfig<RskTaskPlanDTO> = GridComponent.getGridDefaultConfig(this.rskTaskPlanForCaGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.rskTaskPlanService.getTaskPlanRecordsForCaColumns(this.vari[0], this);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": false,
            "allowAdding":   false,
            "allowDeleting": false
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.height = 400;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };
        gridConfig.onSelectionChanged = (e) => {
            this.enableRskTaskPlanRecordsForCaOk = e.selectedRowsData.length > 0;
        };
        
        gridConfig.stateStoring = this.rskTaskPlanForCaGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.rskTaskPlanForCaGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    mapSeverityToValue(severity: string): number {
        let rskType: RskTypeHist = this.domain.getRskType();
        if (rskType) {
            switch (severity) {
                case 'Acceptable':
                    return rskType.riskEvalAcceptable;
                case 'Tolerable':
                    return rskType.riskEvalTolerable;
                case 'Undesirable':
                    return rskType.riskEvalUndesirable;
                case 'Intolerable':
                    return rskType.riskEvalIntolerable;
                default:
                    return null;
            }
        } else {
            return null;
        }
    }

    mapLikelihoodToValue(likelihood: string): number {
        let rskType: RskTypeHist = this.domain.getRskType();
        if (rskType) {
            switch (likelihood) {
                case 'Rare':
                    return rskType.riskEvalRare;
                case 'Improbable':
                    return rskType.riskEvalImprobable;
                case 'Possible':
                    return rskType.riskEvalPossible;
                case 'Probable':
                    return rskType.riskEvalProbable;
                default:
                    return null;
            }
        } else {
            return null;
        }
    }

    calculateRiskRatio(severity: string, likelihood: string): number {
        let severityValue: number = this.mapSeverityToValue(severity);
        let likelihoodValue: number = this.mapLikelihoodToValue(likelihood);
        return severityValue != null && likelihoodValue != null ? severityValue * likelihoodValue : null;
    }

    getRiskImpactLabel(riskRatio: number): string {
        let rskType: RskTypeHist = this.domain.getRskType();
        if (rskType) {
            if (riskRatio < rskType.riskPriorityMedThres) {
                return this.getVariMessage('RISK_IMPACT_LOW');
            } else if (riskRatio >= rskType.riskPriorityMedThres && riskRatio < rskType.riskPriorityHighThres) {
                return this.getVariMessage('RISK_IMPACT_MEDIUM');
            } else if (riskRatio >= rskType.riskPriorityHighThres && riskRatio < rskType.riskPriorityExtrThres) {
                return this.getVariMessage('RISK_IMPACT_HIGH');
            } else if (riskRatio >= rskType.riskPriorityExtrThres) {
                return this.getVariMessage('RISK_IMPACT_EXTREME');
            } else {
                return null;
            }
        } else {
            return null;
        }
    }

    mapRiskRatiosToRiskImpact(rows: RskTaskPlanDTO[]): string {
        return this.getRiskImpactLabel(Math.max(...rows.map(row => row.riskRatio)));
    }

    updateRiskRatio(row: RskTaskPlanDTO): void {
        let oldRiskRatio: number = row.riskRatio;
        row.riskRatio = this.calculateRiskRatio(row.severity, row.likelihood);
        row.riskImpact = row.severity != null && row.likelihood != null ? this.getRiskImpactLabel(row.riskRatio) : null;
        if (oldRiskRatio != row.riskRatio && row.riskRatio > 0) {
            let rskType: RskTypeHist = this.domain.getRskType();
            if (row.riskRatio >= rskType.riskPriorityExtrThres) {
                if (rskType && rskType.usingCaTrace == 'T') {
                    row.caRequired = rskType.riskPriorityExtrCaReq;
                }
                row.reEvalRequired = rskType.riskPriorityExtrReEvalReq;
            } else if (row.riskRatio >= rskType.riskPriorityHighThres && row.riskRatio < rskType.riskPriorityExtrThres) {
                if (rskType && rskType.usingCaTrace == 'T') {
                    row.caRequired = rskType.riskPriorityHighCaReq;
                }
                row.reEvalRequired = rskType.riskPriorityHighReEvalReq;
            } else if (row.riskRatio >= rskType.riskPriorityMedThres && row.riskRatio < rskType.riskPriorityHighThres) {
                if (rskType && rskType.usingCaTrace == 'T') {
                    row.caRequired = rskType.riskPriorityMedCaReq;
                }
                row.reEvalRequired = rskType.riskPriorityMedReEvalReq;
            } else {
                if (rskType && rskType.usingCaTrace == 'T') {
                    row.caRequired = rskType.riskPriorityLowCaReq;
                }
            }
        }
    }

    updateReEvalRiskRatio(row: RskTaskPlanDTO): void {
        row.reEvalRiskRatio = this.calculateRiskRatio(row.reEvalSeverity, row.reEvalLikelihood);
        row.reEvalRiskImpact = row.reEvalSeverity != null && row.reEvalLikelihood != null ? this.getRiskImpactLabel(row.reEvalRiskRatio) : null;
    }

    // Open RSK Task Plan records for CA selection modal
    openRskTaskPlanRecordsForCaModal(): void {
        let dataGrid: dxDataGrid = this.rskTaskPlanGrid.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans().then(() => {
                this.rskTaskPlanForCaList = this.rskTaskPlanGridData.filter(record => !record.dateCompleted && record.caRequired == 'T' && !record.caNumber);
                if (this.rskTaskPlanForCaList.length > 1) {
                    this.enableRskTaskPlanRecordsForCaOk = true;
                    showModal('#rskTaskPlanForCa');
                   this.rskTaskPlanForCaGrid.getGridInstance().selectRows(this.rskTaskPlanForCaList, false);
                } else if (this.rskTaskPlanForCaList.length) {
                    this.createCa(this.rskTaskPlanForCaList);
                } else {
                    this.showMessageBox('THERE_ARE_NO_TASK_PLAN_RECORDS_WHERE_CA_REQUIRED_IS_CHECKED_BUT_NO_CA_IS_REFERENCED', MESSAGE_DIALOG_BOX.OK);
                }
            });
        });
    }

    selectTaskPlanRecordsForCa(): void {
        this.createCa(this.rskTaskPlanForCaGrid.getGridInstance().getSelectedRowsData());
    }

    // TODO: Check why recieved "rows" are not used in createCa() method
    createCa(rows: RskTaskPlanDTO[]): void {
        let propertyMap: Map<string, string> = new Map([
            ["caPn", "rskPn"],
            ["caPnRev", "rskPnRev"],
            ["caSupplier", "rskSupplier"],
            ["siteCode", "siteCode"],
            ["caContract", "rskContract"],
            ["caProject", "rskProject"],
            ["modLinkSn", "rsksn"],
            ["caProgramCode", "rskProgramcode"],
            ["caSummary", "rskSummary"],
            ["caSupPn", "rskSupPn"],
            ["mfgPartNumber", "mfgPartNumber"
    ]
        ]);
        let list: Promise<any>[] = this.rskTaskPlanForCaList.map(row => this.convertRowIntoLetter(row));
        let copiedRecord: LinkedCaCreationRskRecordType = lodash.cloneDeep(this.rskRecord);
        copiedRecord.maxRiskImpact = this.mapRiskRatiosToRiskImpact(this.rskTaskPlanForCaList);
        copiedRecord.rskTaskPlanGridData = this.rskTaskPlanGridData;
        copiedRecord.rskTaskPlanForCaList = this.rskTaskPlanForCaList;
        Promise.all(list).then(lines => {
            let params: LinkedCaCreationParams = {
                "parentRecord":        copiedRecord,    //Object from where you want to copy data to CA identification
                "parentLines":         lines,           //Object(s) from where you want to copy data to CA Discrepancy
                "propertyMap":         propertyMap,     //Map which map properties of two module
                "currentModule":       'RSK',           //Module in which you are currently in
                "letterFieldName":     'taskSequence',  //Filed name of letter eg: ncLetter, chLetter
                "allowLetterSelect":   true,            //If you want to create CA using multiple letter then true, else false
                "defaultLine":         null,            //allowLetterSelect is false than set the current line as default line
                "caDataField":         'rsknumber',     //casn or caNumber in defaultLine/parentLines
                "moduleFk":            this.domain.getRskType().rskTypePk,
                "moduleRev":           this.domain.getRskType().typeRev,
                "moduleName":          "RSK",
                "moduleSn":            this.rskRecord.rsksn,
                "screenName":          "rskProcessing",
                "skipLetterSelection": true,
            };

            if (lines.length == 1) {
                params.allowLetterSelect = false;
                params.defaultLine = lines[0];
            }
            this.lockRskRecord(this.rskRecord.rsksn).then(data => {
                setTimeout(() => {
                    if (this.domain.lockedSnInCurrentSession == this.rskRecord.rsksn && !this.domain.currentRecordLockedByOther) {
                        this.linkedCaCreationPrompt.loadComponent().then(element => {
                            element.openLinkedCaCreationPrompt(params)
                        });
                    } else if (objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                        this.showMessageBox("UNABLE_TO_GET_LOCK", MESSAGE_DIALOG_BOX.OK);
                    }
                }, 0);
            });
        });
    }

    convertRowIntoLetter(row: RskTaskPlanDTO): Promise<any> {
        let lines: string[] = [
            `<b>${this.getVariMessage('RISK')}</b>`,
            row.risk && row.risk.trim() ? row.risk : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('POTENTIAL_AREA_OF_IMPACT')}</b>`,
            row.ptAreasOfImp && row.ptAreasOfImp.trim() ? row.ptAreasOfImp : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('SEVERITY')}</b>`,
            row.severity && row.severity.trim() ? row.severity : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('LIKELIHOOD')}</b>`,
            row.likelihood && row.likelihood.trim() ? row.likelihood : this.getVariMessage('NO_DATA')
    ];
        let text: string = lines.join(`<br>${this.getVariMessage('DIVIDER')}<br>`);
        let params: FmeSaveMemoRequestDTO = {
            "module":       'RSK',
            "businessUnit": row.businessUnit,
            "memoText":     text
        };
        return firstValueFrom(this.rskTaskPlanService.fmeSaveMemo(params)).then(data => {
            return {
                "taskSequence":         row.taskSequence,
                "nclineMtsn":           data.mtsn,
                "businessUnit":         row.businessUnit,
                "defaultAttachmentGrp": 0
            };
        });
    }

    canCreateCa(): boolean {
        return !(this.isScreenViewOnly ||
                this.domain.getRskType()?.usingCaTrace != 'T' ||
                (this.domain.rskPwadmin && this.domain.rskPwadmin.allowCaDocumentCreation != 'T') ||
                (this.rskRecord?.rskStatus != 'WP'));
    }

    clickDelete(): void {
        this.showMessageBox('DO_YOU_WISH_TO_DELETE_THIS_TASK_PLAN', MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteTask();
            }
        });
    }

    deleteTask(): void {
        this.lockRskRecord(this.rskRecord.rsksn);
        let dataGrid: dxDataGrid = this.rskTaskPlanGrid.getGridInstance();
        let selectedRows: RskTaskPlanDTO[] = dataGrid.getSelectedRowsData();
        selectedRows.forEach(row => {
            let selectedRowIndex: number = this.rskTaskPlanGridData.indexOf(row);
            this.rskTaskPlanGridData.splice(selectedRowIndex, 1);
        });
        this.resequence();
        this.saveTaskPlans();
    }

    resequence(): void {
        this.rskTaskPlanGridData.sort((first, second) => {
            if (first.taskSequence < second.taskSequence) {
                return -1;
            } else if (first.taskSequence > second.taskSequence) {
                return 1;
            } else {
                return 0;
            }
        });
    }

    clickComplete(): void {
        this.rskTaskPlanGrid.getGridInstance().saveEditData().then(() => {
            let row: RskTaskPlanDTO = this.getSelectedRow();
            if (row) {
                let promise: Promise<boolean> = Promise.resolve(true);
                if (!row.dateCompleted) {
                    promise = this.validateTaskPlan(row);
                }
                promise.then(success => {
                    if (success) {
                        this.lockRskRecord(this.rskRecord.rsksn);
                        row.taskReopening = row.taskComplete;
                        row.taskCompleting = row.taskComplete == 'F' ? 'T' : 'F';
                        this.saveTaskPlans();
                    }
                });
            }
        });
    }

    focusCellByTaskPlan(field: string, taskPlan: RskTaskPlanDTO, rowIndex?: number, cellElement?: HTMLElement): void {
        let dataGrid: dxDataGrid = this.rskTaskPlanGrid.getGridInstance();
        if (isNullOrUndefined(rowIndex)) {
            rowIndex = dataGrid.getRowIndexByKey(taskPlan);
        }
        if (!cellElement) {
            cellElement = dataGrid.getCellElement(rowIndex, field);
        }
        if (rowIndex >= 0) {
            dataGrid.focus(cellElement);
            dataGrid.editCell(rowIndex, field);
            this.isRowFocusedAfterWarning = true;
            //After executing next two lines, the onSelectionChanged event triggers. To prevent re-calling saveTasPlans from onSelectionChanged, we use the isRowFocusedAfterWarning flag.
            dataGrid.clearSelection();
            dataGrid.selectRows([taskPlan], false);
            this.isRowFocusedAfterWarning = false;
        }
    }

    validateCaRequired(taskPlan: RskTaskPlanDTO): Promise<boolean> {
        return new Promise((resolve, reject) => {
            let rskType: RskTypeHist = this.domain.getRskType();
            if (rskType) {
                if (taskPlan.caRequired == 'T' && rskType.usingCaTrace == 'T') {
                    if (!taskPlan.caNumber) {
                        if (rskType.alwTaskPlanCompleteWoCa == 'P') {
                            this.showMessageBox('A_CA_IS_REQUIRED_FOR_THIS_TASK_PLAN_ROW_AND_NO_CA_HAS_BEEN_CREATED', MESSAGE_DIALOG_BOX.OK).then(() => {
                                resolve(false);
                            });
                        } else if (rskType.alwTaskPlanCompleteWoCa == 'M') {
                            this.showMessageBox('A_CA_IS_REQUIRED_FOR_THIS_TASK_PLAN_ROW_AND_NO_CA_HAS_BEEN_CREATED_DO_YOU_WISH_TO_CONTINUE', MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                resolve(choice == MESSAGE_DIALOG_BOX.YES);
                            });
                        } else {
                            resolve(true);
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateCaClosed(taskPlan: RskTaskPlanDTO): Promise<boolean> {
        return new Promise((resolve, reject) => {
            let rskType: RskTypeHist = this.domain.getRskType();
            if (rskType) {
                if (taskPlan.caNumber) {
                    if (taskPlan.caStatus != 'CLS') {
                        if (rskType.reqClsCaForTaskPlanComp == 'P') {
                            this.showMessageBox('CA_LINKED_TO_THIS_TASK_PLAN_ROW_IS_NOT_CLOSED', MESSAGE_DIALOG_BOX.OK).then(() => {
                                resolve(false);
                            });
                        } else if (rskType.reqClsCaForTaskPlanComp == 'M') {
                            this.showMessageBox('A_CA_LINKED_TO_THIS_TASK_PLAN_ROW_IS_NOT_CLOSED_DO_YOU_WISH_TO_CONTINUE', MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                resolve(choice == MESSAGE_DIALOG_BOX.YES);
                            });
                        } else {
                            resolve(true);
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateReEvalRpn(taskPlan: RskTaskPlanDTO): Promise<boolean> {
        return new Promise((resolve, reject) => {
            let rskType: RskTypeHist = this.domain.getRskType();
            if (rskType) {
                if (taskPlan.reEvalRiskRatio && rskType.riskPrioritySpecRatio && taskPlan.reEvalRiskRatio > rskType.riskPrioritySpecRatio && rskType.riskPrioritySpecRatio > 0) {
                    if (rskType.limitTaskPlanComplete == 'P') {
                        this.showMessageBox('THE_RE_EVALUATION_RISK_RATIO_VALUE_IS_GREATER_THAN_SPECIFIED_AND_THE_TASK_ROW_CANNOT_BE_COMPLETED', MESSAGE_DIALOG_BOX.OK).then(() => {
                            resolve(false);
                        });
                    } else if (rskType.limitTaskPlanComplete == 'M') {
                        this.showMessageBox('THE_TASK_PLAN_ROW_RE_EVALUATION_RISK_RATIO_IS_GREATER_THAN_SPECIFIED_DO_YOU_WISH_TO_CONTINUE', MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            resolve(choice == MESSAGE_DIALOG_BOX.YES);
                        });
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateRestrictTaskComplete(taskPlan: RskTaskPlanDTO): Promise<boolean> {
        return new Promise((resolve, reject) => {
            let rskType: RskTypeHist = this.domain.getRskType();
            if (rskType) {
                if (rskType.restrictTaskCompletion == 'T' && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, taskPlan.assignTo, MODULE_NAME.RSK)) {
                    this.showMessageBox('RESTRICT_TASK_PLAN_TO_ASSIGN_TO_LOGIN_ID', MESSAGE_DIALOG_BOX.OK).then(() => {
                        resolve(false);
                    });
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateTaskPlan(taskPlan: RskTaskPlanDTO): Promise<boolean> {
        return new Promise((resolve, reject) => {
            if (!this.validateTaskPlanNonEmptyFields(taskPlan)) {
                return resolve(false);
            }

            this.validateRestrictTaskComplete(taskPlan).then(success => {
                if (success) {
                    this.validateCaRequired(taskPlan).then(success => {
                        if (success) {
                            this.validateCaClosed(taskPlan).then(success => {
                                if (success) {
                                    this.validateReEvalRpn(taskPlan).then(success => {
                                        resolve(success);
                                    });
                                } else {
                                    resolve(false);
                                }
                            });
                        } else {
                            resolve(false);
                        }
                    });
                } else {
                    resolve(false);
                }
            });
        });
    }

    validateTaskPlanNonEmptyFields(taskPlan: RskTaskPlanDTO): boolean {
        let fieldName: string = null;
        let msgKey: string = null;

        let fieldMap: any[] = [
            {
                "fieldName": "risk",
                "msgKey":    "ENTER_RISK_VALUE"
            },
            {
                "fieldName": "ptAreasOfImp",
                "msgKey":    "ENTER_POTENTIAL_AREA_OF_IMPACT"
            },
            {
                "fieldName": "severity",
                "msgKey":    "ENTER_SEVERITY_VALUE"
            },
            {
                "fieldName": "likelihood",
                "msgKey":    "ENTER_LIKELIHOOD_VALUE"
            }
    ];

        fieldMap.forEach(item => {
            if (isNullOrEmptyString(taskPlan[item.fieldName]) && !fieldName) {
                fieldName = item.fieldName;
                msgKey = item.msgKey;
            }
        });

        if (!isNullOrEmptyString(fieldName)) {
            this.showMessageBox(msgKey, MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusCellByTaskPlan(fieldName, taskPlan);
            });
            return false;
        }

        if (taskPlan.reEvalRequired === 'T') {
            let warningMessage: string = this.getVariMessage("A_RE_EVALUATION_RISK_RATIO_IS_REQUIRED");
            let focusField: string;
            if (isNullOrEmptyString(taskPlan.reEvalSeverity)) {
                focusField = "reEvalSeverity";
            } else if (isNullOrEmptyString(taskPlan.reEvalLikelihood)) {
                focusField = "reEvalLikelihood";
            }

            if (focusField &&  focusField.length > 0) {
                this.showMessageBox(warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.focusCellByTaskPlan(focusField, taskPlan);
                });
                return false;
            }
        }

        return true;
    }

    dateExtendedValidation(): Promise<boolean> {
        let isDateExtendedUpdated = false;
        let index = -1;
        for (let i = 0; i < this.rskTaskPlanGridData.length; i++) {
            if (this.rskTaskPlanGridData[i].dateExtended && this.rskTaskPlanGridData[i].dateActionDue) {
                let dateExtended = frmtDateToDate(lodash.clone(this.rskTaskPlanGridData[i].dateExtended));
                let dateActionDue = frmtDateToDate(lodash.clone(this.rskTaskPlanGridData[i].dateActionDue));
                if (dateExtended < dateActionDue) {
                    this.warningMessage = this.getVariMessage("DATE_EXTENDED_LOWER_THAN_DATE_ACTION_DUE_FOR_LINE") + " " + this.rskTaskPlanGridData[i].taskSequence;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    setTimeout(() => {
                        this.focusCellByTaskPlan("dateExtended", this.rskTaskPlanGridData[i]);
                    })
                    return Promise.resolve(false);
                }
            }
            if (isNullOrUndefined(this.rskTaskPlanGridData[i].rskTaskPlanPk)) {
                if (this.rskTaskPlanGridData[i].dateExtended && this.rskTaskPlanGridData[i].isDateExtendedUpdated) {
                    isDateExtendedUpdated = true;
                    index = i;
                }
            } else {
                let rskTaskPlanPk = this.rskTaskPlanGridData[i].rskTaskPlanPk;
                index = this.originalRskTaskPlanGridData.findIndex(taskPlan => taskPlan.rskTaskPlanPk == rskTaskPlanPk);
                if (index == -1 || !this.rskTaskPlanGridData[i].isDateExtendedUpdated) {
                    continue;
                }
                let dateExtendedValue = this.originalRskTaskPlanGridData[index].dateExtended ? dateToFrmtDate(new Date(this.originalRskTaskPlanGridData[index].dateExtended)) : null;
                let updatedDateExtendedValue = this.rskTaskPlanGridData[i].dateExtended ? dateToFrmtDate(new Date(this.rskTaskPlanGridData[i].dateExtended)) : null;
                if (updatedDateExtendedValue && (dateExtendedValue != updatedDateExtendedValue)) {
                    isDateExtendedUpdated = true;
                    break;
                }   
            }
        }
        if (this.domain.rskData.rskType.requireCommentOnDateExtended == 'T' && isDateExtendedUpdated) {
            this.dateExtendedRecordIndex = index;
            this.taskPlanCommon.loadComponent().then((element) => {
                element.showReasonDateExtendedCommentModal();   
            });
            return Promise.resolve(false);
        }
        return Promise.resolve(true);
    }

    reasonDateExtendedModalClosed (reasonDateExtendedModalClosedEvent: ReasonDateExtendedModalClosedEvent): void {
        if (reasonDateExtendedModalClosedEvent.okClicked) {
            this.rskTaskPlanGridData[this.dateExtendedRecordIndex].reasonDateExtended = reasonDateExtendedModalClosedEvent.reason;
            this.rskTaskPlanGridData[this.dateExtendedRecordIndex].isDateExtendedUpdated = false;
            this.saveTaskPlans();
        } else {
            this.focusCellByTaskPlan("dateExtended", this.rskTaskPlanGridData[this.dateExtendedRecordIndex]);
            this.selectedRskTaskPlanRowIndex = this.dateExtendedRecordIndex;
            this.isModified = true;
        }
    }

    saveTaskPlans(isSaveButtonClicked: boolean = false): Promise<boolean> {
        if (this.isSaving) {
            // Prevent concurrent saveTaskPlans calls that cause unique index violations
            // when validation warnings trigger multiple grid events simultaneously
            return Promise.resolve(false);
        }

        this.isSaving = true;
        return this.validateDateActionDue().then(success => {
            if (success) {
                return this.dateExtendedValidation().then(res => {
                    if (res) {
                        // Convert all date strings/numbers to appropriate formats for backend
                        this.formatRskDatesForBackend();

                        let request: RskTaskPlanSaveRequestDTO = {
                            "rsksn":              this.rskRecord.rsksn,
                            "loginId":            this.userData.loginId,
                            "businessUnit":       this.userData.businessUnit,
                            "recordBusinessUnit": this.rskRecord.businessUnit,
                            "rskTaskPlans":       this.rskTaskPlanGridData,
                        };

                        return firstValueFrom(this.rskTaskPlanService.saveRskTaskPlans(request)).then(data => {
                            if (data.message) {
                                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                                return false;
                            } else {
                                this.forceLoadRskTaskRelatedMemo = true;
                                this.isModified = false;
                                this.rskTaskPlanGridData.splice(0, this.rskTaskPlanGridData.length,
                                    ...(data.rskTaskPlanList ? data.rskTaskPlanList : []));
                                this.resequence();
                                this.rskTaskPlanGridData.forEach(row => row.isTaskPlanTextRevised = "F");
                                this.originalRskTaskPlanGridData = lodash.cloneDeep(this.rskTaskPlanGridData);
                                this.unlockRsk(this.rskRecord.rsksn);

                                // Only send emails when user explicitly clicks Save button
                                if (isSaveButtonClicked) {
                                    this.sendRskTaskPlanAssigneeEmail();
                                }

                                return true;
                            }
                        });
                    } else {
                        return false;
                    }
                })
            }
        }).finally(() => {
            this.isSaving = false;
        });
}

    // Auto-save without sending emails
    autoSave(): void {
        let dataGrid: dxDataGrid = this.rskTaskPlanGrid.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans(false);
        });
    }

    // Explicit save button click - sends emails
    saveButtonClick(): void {
        let dataGrid: dxDataGrid = this.rskTaskPlanGrid.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans(true);
        });
    }

    closeAndNavBack() {
		setTimeout( () => {
            if (this.isModified) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.navBackToRskProcessing();
            }
        }, 100);
	}

    cancelAndNavBack(): void {
        this.isModified = false;
        this.rskTaskPlanGridData.forEach(item => {
            let foundItem: RskTaskPlanDTO = this.originalRskTaskPlanGridData.find(item1 => item1.rskTaskPlanPk == item.rskTaskPlanPk);
            if (foundItem) {
                foundItem.revision = item.revision;
                foundItem.taskPlanMtsnToDelete = foundItem.taskPlanMtsn != item.taskPlanMtsn ? item.taskPlanMtsn : null;
            }
        });
        this.rskTaskPlanGridData.splice(0, this.rskTaskPlanGridData.length, ...lodash.cloneDeep(this.originalRskTaskPlanGridData));
        this.saveTaskPlans().then((data) => {
            this.rskTaskPlanGridData.forEach(row => row.taskPlanMtsnToDelete = null);
            this.navBackToRskProcessing();
        });
    }

    getLastSequence(): number {
        let lastSequence: number = 0;
        this.rskTaskPlanGridData.forEach(task => lastSequence = Math.max(task.taskSequence, lastSequence));
        return lastSequence;
    }

    insertTask(): void {
        let nullFields: string[] = [
            "dateCompleted", "completedBy", "dateModified",
            "assignTo", "dateActionDue", "dateExtended", "extendedBy", "nextEscDate", "lastEscLoginid",
            "risk", "ptAreasOfImp", "severity", "likelihood", "riskImpact",
            "owner", "action", "caNumber", "reEvalSeverity", "reEvalLikelihood", "reEvalRiskImpact"
        ];

        let taskObject: RskTaskPlanDTO = {
            "rsksn":                 this.rskRecord.rsksn,
            "businessUnit":          this.userData.businessUnit,
            "riskRatio":             null,
            "reEvalRiskRatio":       null,
            "whoModified":           this.userData.loginId,
            "taskSequence":          this.getLastSequence() + 1,
            "taskComplete":          "F",
            "existInDb":             "F",
            "caRequired":            "F",
            "reEvalRequired":        "F",
            "tpsn":                  0,
            "revision":              0,
            "escsn":                 1,
            "taskPlanMtsn":          null,
            "taskPlanText":          null,
            "isTaskPlanTextRevised": "F",
            "taskPlanMtsnToDelete":  null
        };

        nullFields.forEach(field => {
            taskObject[field] = null;
        });

        if(this.rskTaskPlanGridData.length == 0 || this.selectedRskTaskPlanRowIndex < 0 || this.selectedRskTaskPlanRowIndex >= this.rskTaskPlanGridData.length) {
            this.rskTaskPlanGridData.push(taskObject);
            this.selectedRskTaskPlanRowIndex = this.rskTaskPlanGridData.length - 1;
        } else {
            let currentGrid = lodash.cloneDeep(this.rskTaskPlanGridData);
            taskObject.taskSequence = currentGrid[this.selectedRskTaskPlanRowIndex].taskSequence + 1;
            this.selectedRskTaskPlanRowIndex++;                   
            this.incrementTaskSequeceNumberForTaskPlans(this.selectedRskTaskPlanRowIndex, currentGrid);
            currentGrid.splice(this.selectedRskTaskPlanRowIndex, 0, taskObject);
            this.rskTaskPlanGridData = lodash.cloneDeep(currentGrid);
        }        

        // this.rskTaskPlanGrid.getGridInstance().selectRowsByIndexes([this.selectedRskTaskPlanRowIndex]);
        this.rskTaskPlanGrid.getGridInstance().selectRows([taskObject], false);
        this.lockRskRecord(this.rskRecord.rsksn);
    }

    incrementTaskSequeceNumberForTaskPlans(index: number, currentGrid: RskTaskPlanDTO[]): void {
        while(index < currentGrid.length) {
            currentGrid[index].taskSequence += 1;
            index++;
        }
    }

    isEditCaRequiredAllowed(): boolean {
        return this.domain.rskPwadmin && this.domain.rskPwadmin.alwOverrideCaReq == 'T' && this.domain.rskPwadmin.allowCaDocumentCreation == 'T' &&
                (this.domain.getRskType()?.usingCaTrace == 'T');
    }

    findLastSequenceNumber(): number {
        let sequences: number[] = [];
        this.rskTaskPlanGridData.forEach(element => {
            sequences.push(element.taskSequence);
        });
        return sequences.length > 0 ? Math.max.apply(null, sequences) : 0;
    }

    getSelectedRow(): RskTaskPlanDTO {
        let row: RskTaskPlanDTO = this.rskTaskPlanGrid.getGridInstance().getSelectedRowsData()[0];
        return row;
    }

    navBackToRskProcessing(): void {
        this.navigate(['/app/riskmanagement/rskprocessing']);
    }

    loadRskTaskPlanGrid(): Promise<any> {
        let params: RskTaskPlanListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "rsksn":        this.rskRecord.rsksn
        };
        return firstValueFrom(this.rskTaskPlanService.getRskTaskPlanList(params)).then(data => {
            // TODO: Fix hlog usage - $log.info('Received: ', data);
            if (data.message) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                let newRskTaskPlanGridData: RskTaskPlanDTO[] = lodash.sortBy(data.rskTaskPlanList, 'taskSequence');
                this.rskTaskPlanGridData.splice(0, this.rskTaskPlanGridData.length, ...newRskTaskPlanGridData);
                this.originalRskTaskPlanGridData.splice(0, this.originalRskTaskPlanGridData.length, ...lodash.cloneDeep(newRskTaskPlanGridData));
                this.rskTaskPlanGridData.forEach(row => row.isTaskPlanTextRevised = "F");
                this.rskTaskPlanGridData.forEach(row => this.updateRiskRatio(row));
                this.rskTaskPlanGridData.forEach(row => this.updateReEvalRiskRatio(row));
                this.rskTaskPlanListBeforeSendingEmail = lodash.cloneDeep(this.rskTaskPlanGridData);
            }
        });
    }

    openPersonApprovalGroupModal(index: number, field: string): void {
        this.loginIdFindFormClickIndex = index;
        this.assignToField = field;
        let supplierRestObj: any = this.getRestrictSupplierParamInfoObj(this.domain.getRskRecord().rskSupplier, this.domain.getRskRecord().siteCode, true, true, true);
        this.reassignFindForm.loadComponent().then(element => {
            element.showPersonApprovalFindForm(false, supplierRestObj);
        })
    }

    approvalGroupFindFormGridClickOK(rows: AssigneeRecordDataDTO[]): void {
        this.isModified = true;
        let dataGrid: dxDataGrid = this.rskTaskPlanGrid.getGridInstance();
        let key: RskTaskPlanDTO = dataGrid.getKeyByRowIndex(this.loginIdFindFormClickIndex);
        if (rows && rows[0]) {
            let index: number = this.rskTaskPlanGridData.findIndex(row => row.rskTaskPlanPk === key.rskTaskPlanPk);
            if (index > -1) {
                if (rows[0].apprGrp || rows[0].description) {
                    this.rskTaskPlanGridData[index][this.assignToField] = rows[0].apprGrp;
                } else if (rows[0].loginId) {
                    this.rskTaskPlanGridData[index][this.assignToField] = rows[0].loginId;
                }
                this.lockRskRecord(this.rskRecord.rsksn);
            }
        }
    }

    validateDateActionDue(): Promise<boolean> {
        return new Promise((resolve, reject) => {
            let rskType: RskTypeHist = this.domain.getRskType();
            if (rskType && rskType.reqTaskActionDueDate == 'T') {
                let taskPlans: RskTaskPlanDTO[] = this.rskTaskPlanGridData.filter(item => item.assignTo && !item.dateActionDue);
                if (taskPlans.length > 0) {
                    let riskString: string = taskPlans.map(item => item.risk || `${item.taskSequence}`).join(', ');
                    this.messageDialogBoxService.show(this.getVariMessage('AN_ACTION_DUE_DATE_IS_REQUIRED_FOR_ITEM').replace('%1%', riskString), MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.focusCellByTaskPlan("dateActionDue", taskPlans[0]);
                        resolve(false);
                    });
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    getRiskRatioColor(riskRatio: number): string {
        let rskType: RskTypeHist = this.domain.rskData.rskType;
        if (rskType && rskType.riskPriorityExtrThres && rskType.riskPriorityHighThres && rskType.riskPriorityMedThres
                && rskType.riskPriorityExtrColor && rskType.riskPriorityHighColor
                && rskType.riskPriorityMedColor && rskType.riskPriorityLowColor) {
            if (riskRatio >= rskType.riskPriorityExtrThres) {
                return rskType.riskPriorityExtrColor;
            } else if (riskRatio >= rskType.riskPriorityHighThres && riskRatio < rskType.riskPriorityExtrThres) {
                return rskType.riskPriorityHighColor;
            } else if (riskRatio >= rskType.riskPriorityMedThres && riskRatio < rskType.riskPriorityHighThres) {
                return rskType.riskPriorityMedColor;
            } else if (riskRatio < rskType.riskPriorityMedThres) {
                return rskType.riskPriorityLowColor;
            } else {
                return '#00ff00';
            }
        } else {
            return '#00ff00';
        }
    }

    clickOnRiskComment() {
        if (this.isModified) {
            this.autoSave();
        }

    }

    // Risk Comments Memo Section
    setEditorConfigTaskDescription(): void {
        let editorConfig: Properties = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.onContentReady = (e) => {
            let instance: dxHtmlEditor = e.component;
            let quillInstane: any = instance.getQuillInstance();
            quillInstane.on('text-change', (delta, oldDelta, source) => {
                if (source == 'user') {
                    this.updateTaskDescriptionText();
                }
            });
        };
        setHtmlConfigToComponent(this.taskDescHtmlEditor, editorConfig);
    }

    updateTaskDescriptionText(): void {
        let row: RskTaskPlanDTO = this.getSelectedRow();
        if (row != null) {
            this.isModified = true;
            row.isTaskPlanTextRevised = 'T';
            row.taskPlanText = this.taskDescText;
            if (this.domain.lockedSnInCurrentSession != this.rskRecord.rsksn) {
                this.lockRskRecord(this.rskRecord.rsksn);
            }
        }
    }

    updateViews(): void {
        let row: RskTaskPlanDTO = this.getSelectedRow();
        if (row) {
            let index: number = this.rskTaskPlanGridData.findIndex(element => element.rskTaskPlanPk === row.rskTaskPlanPk);
            if (index >= 0) {
                this.updateMemoText(row);
                return;
            }
        }
        this.taskDescText = '';
    }

    updateMemoText(row: RskTaskPlanDTO): void {
        this.taskDescText = '';
        this.getMemo(row.taskPlanMtsn);
        row.isTaskPlanTextRevised = 'F';
    }

    getMemo(mtsn: number): void {
        let resultTextReqDto: MemoRequestDTO = {
            "moduleType":   "RSK",
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.userData.businessUnit
        };
        if (resultTextReqDto.mtsn != null && resultTextReqDto.mtsn != 0) {
            this.rskTaskPlanService.getMemoText(resultTextReqDto).subscribe(data => {
                this.taskDescText = data?.text;
            });
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        if (this.rskRecord) {
            this.sendRskTaskPlanAssigneeEmail();
        }
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.isModified) {
                    this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    deleteDisable(): boolean {
        return TaskPlanUtil.isDeleteDisabledForSingle(this.rskTaskPlanGrid, this.isScreenViewOnly, (row) => this.isTaskCompleted(row));
    }
  
    isTaskViewOnly(row: RskTaskPlanDTO): boolean {
        return TaskPlanUtil.isTaskViewOnly(row, this.isScreenViewOnly, (row) => this.isTaskCompleted(row));
    }
  
    isSelectedTaskViewOnly(): boolean {
        let isViewOnly: boolean = TaskPlanUtil.isSelectedTaskViewOnly(this.rskTaskPlanGrid, this.isScreenViewOnly, (row) => this.isTaskCompleted(row));
        if(this.taskDescriptionComment) {
            this.taskDescriptionComment.isReadOnly = isViewOnly;
        }
        return isViewOnly
    }
  
    isTaskEditable(row: RskTaskPlanDTO): boolean {
        return TaskPlanUtil.isTaskEditable(row, !this.isScreenReadOnly(), (row) => this.isTaskCompleted(row));
    }
  
    isTaskCompleted(row: RskTaskPlanDTO): boolean {
        return row?.taskComplete === 'T';
    }

    sendRskTaskPlanAssigneeEmail(): void {
        const changedTaskPlans = this.rskTaskPlanGridData.filter(item1 => {
            const sameTaskCodes = this.rskTaskPlanListBeforeSendingEmail.find(item2 => item1.rskTaskPlanPk === item2.rskTaskPlanPk);
            return !isNullOrEmpty(item1.assignTo) && (!sameTaskCodes || (sameTaskCodes && item1.assignTo !== sameTaskCodes.assignTo));
        });

        this.rskTaskPlanListBeforeSendingEmail = lodash.cloneDeep(this.rskTaskPlanGridData);

        if(!isNullOrEmpty(changedTaskPlans)) {
            // Send complete task plan objects so the email template has all the data
            this.assignToChangedTaskPlanList.rskTaskPlans = changedTaskPlans;

            this.rskTaskPlanService.sendTaskPlanAssignEmails(this.assignToChangedTaskPlanList).subscribe((data) => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        }
    }

    formatRskDatesForBackend(): void {
        // Convert all date fields to backend-expected formats
        this.rskTaskPlanGridData.forEach(taskPlan => {
            // Simple date fields: MM/dd/yyyy
            ['dateActionDue', 'dateExtended'].forEach(field => {
                if (taskPlan[field]) taskPlan[field] = dateToFrmtDate(new Date(taskPlan[field]));
            });
            // Date-time fields: MM/dd/yyyy HH:mm:ss
            ['dateCompleted', 'dateModified'].forEach(field => {
                if (taskPlan[field]) taskPlan[field] = dateToFrmtDateDetailedWithoutAmPm(new Date(taskPlan[field]));
            });
            // ISO fields: yyyy-MM-ddTHH:mm:ss.SSSZ
            ['nextEscDate', 'lastEscDate'].forEach(field => {
                if (taskPlan[field]) taskPlan[field] = new Date(taskPlan[field]).toISOString();
            });
        });
    }
}
