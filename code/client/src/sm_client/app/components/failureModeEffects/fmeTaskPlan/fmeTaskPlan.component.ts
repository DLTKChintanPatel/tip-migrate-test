'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FailureModeEffectsCommonController } from "../failureModeEffectsCommon.controller";
import { FmeTaskPlanService } from "./fmeTaskPlan.service";
import { ExtendedFmeRecord, FailureModeEffectsDomain } from "../failureModeEffects.domain";
import { FailureModeEffectsService } from "../failureModeEffects.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { FmeTypeDomain } from "../fmeAdministration/moduleSetup/fmeType/fmeType.domain";
import { GridComponent, gridSaveEditData } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LinkedCaCreationParams, TipLinkedCaCreationPromptComponent } from '../../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { DetectionControlFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/detectionControlFindForm/detectionControlFindForm.component';
import { PreventionControlFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/preventionControlFindForm/preventionControlFindForm.component';
import { FailureModeFindFormComponent, FailureModeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/failureModeFindForm/failureModeFindForm.component';
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateDetailedCorrectHours, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { DetectionControlListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/detectionControlListRequestDTO.model';
import { PreventionControlListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/preventionControlListRequestDTO.model';
import { FailureModeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/failureModeListRequestDTO.model';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { FmeDetectionControl } from 'src/sm_client/app/common/dataservice/domain/fmeDetectionControl.model';
import { FmePreventionControl } from 'src/sm_client/app/common/dataservice/domain/fmePreventionControl.model';
import { FmeTaskPlanListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTaskPlanListRequestDTO.model';
import { FmeFailureMode } from 'src/sm_client/app/common/dataservice/domain/fmeFailureMode.model';
import { FmeTaskPlanSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTaskPlanSaveRequestDTO.model';
import { FmeTaskPlanDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTaskPlanDTO.model';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TaskPlanEmailRequestDTO } from 'src/sm_client/app/common/dataservice/dto/taskPlanEmailRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { FmeTypeHist } from 'src/sm_client/app/common/dataservice/domain/fmeTypeHist.model';
import { FmeSaveMemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeSaveMemoRequestDTO.model';
import dxDataGrid from 'devextreme/ui/data_grid';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { ReasonDateExtendedModalClosedEvent, TipTaskPlanCommonComponent } from '../../tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.component';
import TaskPlanUtil from 'src/sm_client/app/utils/taskPlan.util';
import { TipAgGridComponent } from '../../tipBasicComponents/ag-grid/tip-ag-grid.component';
import { TipAgGridConfig } from '../../tipBasicComponents/ag-grid/tip-ag-grid.types';
import { TipAgGridHelper } from '../../tipBasicComponents/ag-grid/tip-ag-grid-helper.util';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { DxTextBoxModule } from 'devextreme-angular';

@Component({
    selector: 'fme-task-plan',
    templateUrl: './fmeTaskPlan.html',
    styleUrls: ['./fmeTaskPlan.css'],
    standalone: true,
    imports: [
    CommonModule,
    GridComponent,
    FormsModule,
    TipZoomMemoFormComponent,
    TipLinkedCaCreationPromptComponent,
    DetectionControlFindFormComponent,
    PreventionControlFindFormComponent,
    FailureModeFindFormComponent,
    ReassigneeFindFormComponent,
    DxTextBoxModule,
    TipTaskPlanCommonComponent,
    TipAgGridComponent
]
})
export class FmeTaskPlanComponent extends FailureModeEffectsCommonController implements OnInit, OnDestroy, AfterViewInit {
    fmeTaskPlanGridContainer: string;
    fmeTaskPlanGridGenericName: string;
    fmeTaskPlanRecordsForCaGridContainer: string;
    fmeTaskPlanRecordsForCaGridGenericName: string;
    isModified: boolean;
    fmeRecord: ExtendedFmeRecord;
    detectionControlList: FmeDetectionControl[];
    preventionControlList: FmePreventionControl[];
    failureModeList: FmeFailureMode[];
    fmeTaskPlanRecordsForCaList: FmeTaskPlanDTO[];
    // fmeTaskPlanGridData: FmeTaskPlanDTO[];
    originalFmeTaskPlanGridData: FmeTaskPlanDTO[];
    gridCanEdit: boolean;
    isScreenViewOnly: boolean;
    isTaskPlanRestrictToClose: boolean;
    enableFmeTaskPlanRecordsForCaOk: boolean;
    selectedFmeTaskPlanRowIndex: number;
    // fmeTaskPlanGridConfig: TipGridConfig<FmeTaskPlanDTO>;
    fmeTaskPlanRecordsForCaGridConfig: TipGridConfig<FmeTaskPlanDTO>;
    loginIdFindFormClickIndex: number;
    rowIndexForFindForm: number;
    // fmeTaskPlanGridHelper: GridHelper;
    fmeTaskPlanRecordsForCaGridHelper: GridHelper;
    editableColumns: string[] = [];
    isSaving: boolean = false;
    assignToChangedTaskPlanList: TaskPlanEmailRequestDTO = {fmeTaskPlans: []};
    fmeTaskPlanListBeforeSendingEmail: FmeTaskPlanDTO[] = [];
    isReopening: boolean = false;
    completeAllCheckbox: boolean = false;
    headerCompletedBy: string = '';
    headerDateCompleted: string = '';

    fmeTaskPlanGridConfig: TipAgGridConfig<FmeTaskPlanDTO>;
    fmeTaskPlanGridData:  FmeTaskPlanDTO[];
    fmeTaskPlanGridHelper: TipAgGridHelper;
    currentFmeStyle: string = null;

    private lastEditedRowIndex: number = -1;
    private selectedRowIndicesBeforeEdit: Set<number> = new Set();
    private oldValueBeforeEdit: any = null;
    private editedField: string = '';
    private isShowingValidationMessage: boolean = false;

    // @ViewChild('fmeTaskPlanGrid') fmeTaskPlanGridComponent: GridComponent;
    @ViewChild('fmeTaskPlanGrid') fmeTaskPlanGrid: TipAgGridComponent;
    @ViewChild('fmeTaskPlanRecordsForCaGrid') fmeTaskPlanRecordsForCaGridComponent: GridComponent;

    // Temporary getter to redirect DevExtreme calls to AG Grid component
    get fmeTaskPlanGridComponent(): any {
        return this.fmeTaskPlanGrid;
    }

    linkedCaCreationPrompt = new LazyLoadedChildHelper<TipLinkedCaCreationPromptComponent>();
    reasonDateExtended: any;
    dateExtendedRecordIndex: number;
    isRowFocusedAfterWarning: boolean;
    @ViewChild(TipLinkedCaCreationPromptComponent) set linkedCaCreationPromptInit(element: TipLinkedCaCreationPromptComponent) {
        this.linkedCaCreationPrompt.componentSetter(element);
    }

    detectionControlFindForm = new LazyLoadedChildHelper<DetectionControlFindFormComponent>();
    @ViewChild(DetectionControlFindFormComponent) set detectionControlFindFormInit(element: DetectionControlFindFormComponent) {
        this.detectionControlFindForm.componentSetter(element);
    }

    preventionControlFindForm = new LazyLoadedChildHelper<PreventionControlFindFormComponent>();
    @ViewChild(PreventionControlFindFormComponent) set preventionControlFindFormInit(element: PreventionControlFindFormComponent) {
        this.preventionControlFindForm.componentSetter(element);
    }

    failureModeFindForm = new LazyLoadedChildHelper<FailureModeFindFormComponent>();
    @ViewChild(FailureModeFindFormComponent) set failureModeFindFormInit(element: FailureModeFindFormComponent) {
        this.failureModeFindForm.componentSetter(element);
    }

    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }

    taskPlanCommon = new LazyLoadedChildHelper<TipTaskPlanCommonComponent>();
    @ViewChild(TipTaskPlanCommonComponent) set taskPlanCommonInit(element: TipTaskPlanCommonComponent) {
        this.taskPlanCommon.componentSetter(element);
    }

    constructor(public fmeTaskPlanService: FmeTaskPlanService, public domain: FailureModeEffectsDomain, public failureModeEffectsService: FailureModeEffectsService, public tipSharedService: TipSharedService, public notificationService: NotificationService, public fmeTypeDomain: FmeTypeDomain, router: Router) {
        super('fmeTaskPlan', failureModeEffectsService, domain, tipSharedService, notificationService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.fmeTaskPlanGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FME_TASK_PLAN_GRID_CONTAINER;
        this.fmeTaskPlanGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FME_TASK_PLAN_GRID_GENERIC_NAME;
        this.fmeTaskPlanRecordsForCaGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FME_TASK_PLAN_RECORDS_FOR_CA_GRID_CONTAINER;
        this.fmeTaskPlanRecordsForCaGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FME_TASK_PLAN_RECORDS_FOR_CA_GRID_GENERIC_NAME;
        this.currentFmeStyle = this.domain.getFmeType()?.fmeStyle;
        this.initializeGrid();
        // Initialize empty data array
        if (!this.fmeTaskPlanGridData) {
            this.fmeTaskPlanGridData = [];
        }

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.SAVE_FME, () => {
            if (this.isModified) {
                const gridApi = this.fmeTaskPlanGrid?.agGrid?.api;
                if (gridApi) {
                    gridApi.stopEditing();
                }
                setTimeout(() => {
                    this.saveTaskPlans({}, true).then(() => {
                        this.isModified = false;
                    });
                }, 100);
            }
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            if (!this.domain.isFmeUpdating) {
                this.isModified = false;
                // Don't auto-lock on navigation - only reload data (consistent with other tabs)
                this.activate(false);
            } else if (this.isModified) {
                // Save before navigating to new record
                this.saveTaskPlans().then( () => {
                    this.isModified = false;
                    // Don't auto-lock after save - let user trigger lock on edit
                    this.activate(false);
                });
            } else {
                this.activate(false);
            }
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.fmeTaskPlanGridHelper = new TipAgGridHelper(this.tipSharedService.angularDataService, this.fmeTaskPlanGridContainer, this.fmeTaskPlanGridGenericName);
        this.fmeTaskPlanRecordsForCaGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.fmeTaskPlanRecordsForCaGridContainer,
            this.fmeTaskPlanRecordsForCaGridGenericName, this.fmeTaskPlanRecordsForCaGridComponent.getGridInstance());
        this.activate(false);
    }

    /**
     * Get column header name based on FME Style
     * PFMEA has different column headers, all other styles (DFMEA, SFMEA, SWFMEA, SEFMEA, FFMEA, LFMEA) use same headers
     */
    getColumnHeaderByFmeStyle(fieldName: string): string {
        const fmeType = this.domain.getFmeType();
        const fmeStyle = fmeType?.fmeStyle;

        // PFMEA has different headers
        if (fmeStyle === 'PFMEA') {
            const pfmeaHeaders: { [key: string]: string } = {
                'taskSequence': 'Operation*',
                'item': 'Step*',
                'functions': 'Process Functional Description'
            };
            return pfmeaHeaders[fieldName];
        }

        // All other FMEA styles (DFMEA, SFMEA, SWFMEA, SEFMEA, FFMEA, LFMEA) use same headers
        const standardHeaders: { [key: string]: string } = {
            'taskSequence': 'Doc (Line) Number',
            'item': 'Item',
            'functions': 'Function'
        };
        return standardHeaders[fieldName];
    }

    /**
     * Get column header class based on FME Style
     * For PFMEA, Operation and Step headers should be red
     */
    getColumnHeaderClass(fieldName: string): string {
        const fmeType = this.domain.getFmeType();
        const fmeStyle = fmeType?.fmeStyle;

        // For PFMEA, make Operation and Step headers red
        if (fmeStyle === 'PFMEA' && (fieldName === 'taskSequence' || fieldName === 'item')) {
            return 'required';
        }

        return '';
    }

    initializeGrid() {
        this.fmeTaskPlanGridConfig = TipAgGridComponent.getGridDefaultConfig(
            this.fmeTaskPlanGridContainer
        );

        this.fmeTaskPlanGridConfig.columns = [
            {
                field: "rowDrag",
                headerName: "",
                width: 40,
                pinned: "left",
                rowDrag: (params: any) => {
                    // Disable row dragging when grid is completed
                    return !this.completeAllCheckbox;
                },
                sortable: false,
                filter: false,
                editable: false,
                spanRows: false
            },
            {
                field: "checkbox",
                headerName: "",
                width: 40,
                pinned: "left",
                checkboxSelection: true,
                headerCheckboxSelection: true,
                sortable: false,
                filter: false,
                editable: false,
                spanRows: false
            },
            {
                field: this.domain.getFmeType()?.fmeStyle === 'PFMEA' ? "operation" : "taskSequence",
                headerName: this.getColumnHeaderByFmeStyle('taskSequence'),
                headerClass: this.getColumnHeaderClass('taskSequence'),
                cellClass: "text-center",
                width: 100,
                sortable: true,
                spanRows:  this.domain.getFmeType()?.fmeStyle === 'PFMEA',
                editable: this.domain.getFmeType()?.fmeStyle === 'PFMEA',
                valueSetter: (params: any) => {
                    return true;
                }
            },
            {
                field: this.domain.getFmeType()?.fmeStyle === 'PFMEA' ? "step" : "item",
                headerName:  this.getColumnHeaderByFmeStyle('item'),
                headerClass: this.getColumnHeaderClass('item'),
                cellClass: "text-center",
                width: 80,
                sortable: true,
                ...this.createOperationBoundaryColumnConfig(
                    this.domain.getFmeType()?.fmeStyle === 'PFMEA' ? 'step' : 'item'
                )
            },
            {
                field: "functions",
                headerName: this.getColumnHeaderByFmeStyle('functions'),
                width: 250,
                ...this.createOperationBoundaryColumnConfig('functions')
            },
            {
                field: "requirements",
                headerName: "Requirements",
                width: 150,
                ...this.createOperationBoundaryColumnConfig('requirements')
            },
            {
                field: "failureMode",
                headerName: (() => {
                    const fmeType = this.domain.getFmeType();
                    return (fmeType && (fmeType.failureModeVal === 'V' || fmeType.failureModeVal === 'L'))
                        ? "Potential Failure Mode *"
                        : "Potential Failure Mode";
                })(),
                headerClass: (params: any) => {
                    const fmeType = this.domain.getFmeType();
                    return (fmeType && (fmeType.failureModeVal === 'V' || fmeType.failureModeVal === 'L')) ? 'required' : '';
                },
                width: 250,
                singleClickEdit: true,
                editable: (params: any) => {
                    const fmeType = this.domain.getFmeType();
                    return !(fmeType && fmeType.failureModeVal === 'V');
                },
                ...this.createOperationBoundaryColumnConfig('failureMode'),
                cellRenderer: (params: any) => {
                    if (!params.data) return '';

                    let actualValue = params.value || '';
                    if (typeof actualValue === 'string' && actualValue.includes('###')) {
                        actualValue = actualValue.split('###')[1] || '';
                    }

                    const rowData = params.data;

                    // Create container with find form icon
                    const container = document.createElement('div');
                    container.className = 'cell-findform-editbox';
                    container.style.cssText = 'position: relative; min-height: 15px; width: 100%; display: flex; align-items: center;';

                    // Text span (takes remaining space)
                    const textSpan = document.createElement('span');
                    textSpan.textContent = actualValue;
                    textSpan.style.cssText = 'flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding-right: 30px;';
                    container.appendChild(textSpan);

                    // Find form icon button (3 vertical dots) - positioned absolutely on the right
                    const icon = document.createElement('span');
                    icon.className = 'cell-findform glyphicon glyphicon-option-vertical';
                    icon.title = 'Find Failure Mode';
                    icon.style.cssText = 'position: absolute; right: 5px; top: 85%; transform: translateY(-50%); cursor: pointer; color: #3a3b3bff; font-size: 12px;';

                    icon.addEventListener('click', (e) => {
                        e.stopPropagation();
                        // Find the row index dynamically from the data array
                        const rowIndex = this.fmeTaskPlanGridData.findIndex(row => row === rowData);
                        this.openFailureModeFindForm(rowIndex);
                    });

                    container.appendChild(icon);
                    return container;
                },
            },
             {
                field: "effects",
                headerName: "Potential Effect(s) of Failure",
                width: 300,
                // wrapText: true,
                // autoHeight: true,
                ...this.createOperationBoundaryColumnConfig('effects')
            },
            {
                field: "severity",
                headerName: "Severity",
                width: 70,
                cellClass: "text-center",
                headerClass: "vertical-header-centered",
                cellClassRules: {
                    'rpn-contributing-value': (params: any) => {
                        return this.isMaxSeverityForFailureMode(params.data);
                    },
                },
                cellEditor: "agSelectCellEditor",
                cellEditorParams: (params: any) => {
                    return {
                        values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                        value: params.data.severity
                    };
                },
                valueGetter: (params: any) => {
                    if (params.data) {
                        return `${params.data.effects}###${params.data.severity ?? ''}`;
                    }
                    return '';
                },
                // filter: 'agTextColumnFilter',
                filterParams: {
                    keyCreator: (params: any) => {
                        if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                            const parts = params.value.split('###');
                            return parts.length > 1 ? parts[1] : '';
                        }
                        return params.value ? params.value.toString() : '';
                    },
                    valueFormatter: (params: any) => {
                        if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                            const parts = params.value.split('###');
                            return parts.length > 1 ? parts[1] : params.value;
                        }
                        return params.value ? params.value.toString() : '';
                    }
                },
                valueFormatter: (params: any) => {
                    if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                        const parts = params.value.split('###');
                        return parts.length > 1 ? parts[1] : '';
                    }
                    return params.value ? params.value.toString() : '';
                }
            },
            {
                field: "klass",
                headerName: "Classification",
                headerClass: "vertical-header-centered",
                width: 70,
                cellClass: "text-center",
                ...this.createOperationBoundaryColumnConfig('klass'),
                cellEditor: 'agSelectCellEditor',
                cellEditorParams: (params: any) => {
                    let klassValue = params.data.klass;
                    if (typeof klassValue === 'string' && klassValue.includes('###')) {
                        klassValue = klassValue.split('###')[1] || '';
                    }
                    return {
                        values: ['', 'A', 'B', 'C', 'D'],
                        value: klassValue
                    };
                }
            },
            {
                field: "causes",
                headerName: "Potential Cause(s) of Failure",
                width: 300,
                ...this.createOperationBoundaryColumnConfig('causes')
            },
            {
                headerName: "Current Process",
                children: [
                    {
                        field: "preventionControl",
                        headerName: (() => {
                            const fmeType = this.domain.getFmeType();
                            return (fmeType && (fmeType.preventionControlVal === 'V' || fmeType.preventionControlVal === 'L'))
                                ? "Prevention Control *"
                                : "Prevention Control";
                        })(),
                        headerClass: (params: any) => {
                            const fmeType = this.domain.getFmeType();
                            return (fmeType && (fmeType.preventionControlVal === 'V' || fmeType.preventionControlVal === 'L')) ? 'required' : '';
                        },
                        width: 250,
                        columnGroupShow: "open",
                        singleClickEdit: true,
                        editable: (params: any) => {
                            const fmeType = this.domain.getFmeType();
                            return !(fmeType && fmeType.preventionControlVal === 'V');
                        },
                        valueGetter: (params: any) => {
                            // Create spanning value: cause + prevention control
                            if (params.data) {
                                const preventionControl = params.data.preventionControl ?? '';
                                return `${params.data.causes}###${preventionControl}`;
                            }
                            return '';
                        },
                        filterParams: {
                            keyCreator: (params: any) => {
                                if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                                    const parts = params.value.split('###');
                                    return parts.length > 1 ? parts[1] : '';
                                }
                                return params.value ? params.value.toString() : '';
                            },
                            valueFormatter: (params: any) => {
                                if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                                    const parts = params.value.split('###');
                                    return parts.length > 1 ? parts[1] : params.value;
                                }
                                return params.value ? params.value.toString() : '';
                            }
                        },
                        valueFormatter: (params: any) => {
                            if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                                const parts = params.value.split('###');
                                return parts.length > 1 ? parts[1] : '';
                            }
                            return params.value || '';
                        },
                        cellRenderer: (params: any) => {
                            if (!params.data) return '';

                            let actualValue = params.value || '';
                            if (typeof actualValue === 'string' && actualValue.includes('###')) {
                                actualValue = actualValue.split('###')[1] || '';
                            }

                            const rowData = params.data;

                            // Create container with find form icon
                            const container = document.createElement('div');
                            container.className = 'cell-findform-editbox';
                            container.style.cssText = 'position: relative; min-height: 15px; width: 100%; display: flex; align-items: center;';

                            // Text span (takes remaining space)
                            const textSpan = document.createElement('span');
                            textSpan.textContent = actualValue;
                            textSpan.style.cssText = 'flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding-right: 30px;';
                            container.appendChild(textSpan);

                            // Find form icon button (3 vertical dots) - positioned absolutely on the right
                            const icon = document.createElement('span');
                            icon.className = 'cell-findform glyphicon glyphicon-option-vertical';
                            icon.title = 'Find Prevention Control';
                            icon.style.cssText = 'position: absolute; right: 5px; top: 85%; transform: translateY(-50%); cursor: pointer; color: #3a3b3bff; font-size: 12px;';

                            icon.addEventListener('click', (e) => {
                                e.stopPropagation();
                                // Find the row index dynamically from the data array
                                const rowIndex = this.fmeTaskPlanGridData.findIndex(row => row === rowData);
                                this.openPreventionControlFindForm(rowIndex);
                            });

                            container.appendChild(icon);
                            return container;
                        },
                        cellEditor: 'agTextCellEditor',
                        cellEditorParams: {
                            useFormatter: true,
                        },
                        valueSetter: (params: any) => {
                            return true;
                        },
                    },
                    {
                        field: "occurrence",
                        headerName: "Occurrence",
                        width: 70,
                        cellClass: "text-center",
                        headerClass: "vertical-header",
                        cellClassRules: {
                            'rpn-contributing-value': (params: any) => {
                                return this.isMaxOccurrenceForCause(params.data);
                            },
                        },
                        columnGroupShow: "open",
                        // singleClickEdit: true,
                        cellEditor: "agSelectCellEditor",
                        cellEditorParams: (params: any) => {
                            // Return the actual occurrence value to the editor, not the composite value
                            return {
                                values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                                value: params.data.occurrence
                            };
                        },
                        valueGetter: (params: any) => {
                            if (params.data) {
                                return `${params.data.causes}###${params.data.occurrence ?? ''}`;
                            }
                            return '';
                        },
                        // filter: 'agSetColumnFilter',
                        filterParams: {
                            keyCreator: (params: any) => {
                                if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                                    const parts = params.value.split('###');
                                    return parts.length > 1 ? parts[1] : '';
                                }
                                return params.value ? params.value.toString() : '';
                            },
                            valueFormatter: (params: any) => {
                                if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                                    const parts = params.value.split('###');
                                    return parts.length > 1 ? parts[1] : params.value;
                                }
                                return params.value ? params.value.toString() : '';
                            }
                        },
                        valueFormatter: (params: any) => {
                            if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                                const parts = params.value.split('###');
                                return parts.length > 1 ? parts[1] : '';
                            }
                            return params.value ? params.value.toString() : '';
                        }
                    },
                    {
                        field: "detectionControl",
                        headerName: (() => {
                            const fmeType = this.domain.getFmeType();
                            return (fmeType && (fmeType.detectionControlVal === 'V' || fmeType.detectionControlVal === 'L'))
                                ? "Detection Control *"
                                : "Detection Control";
                        })(),
                        headerClass: (params: any) => {
                            const fmeType = this.domain.getFmeType();
                            return (fmeType && (fmeType.detectionControlVal === 'V' || fmeType.detectionControlVal === 'L')) ? 'required' : '';
                        },
                        spanRows: false,
                        width: 250,
                        columnGroupShow: "open",
                        editable: (params: any) => {
                            const fmeType = this.domain.getFmeType();
                            return !(fmeType && fmeType.detectionControlVal === 'V');
                        },
                        cellRenderer: (params: any) => {
                            if (!params.data) return '';

                            const value = params.value || '';
                            const rowData = params.data;

                            // Create container with find form icon
                            const container = document.createElement('div');
                            container.className = 'cell-findform-editbox';
                            container.style.cssText = 'position: relative; min-height: 15px; width: 100%; display: flex; align-items: center;';

                            // Text span (takes remaining space)
                            const textSpan = document.createElement('span');
                            textSpan.textContent = value;
                            textSpan.style.cssText = 'flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding-right: 30px;';
                            container.appendChild(textSpan);

                            const icon = document.createElement('span');
                            icon.className = 'cell-findform glyphicon glyphicon-option-vertical';
                            icon.title = 'Find Detection Control';
                            icon.style.cssText = 'position: absolute; right: 5px; top: 85%; transform: translateY(-50%); cursor: pointer; color: #3a3b3bff; font-size: 12px;';

                            icon.addEventListener('click', (e) => {
                                e.stopPropagation();
                                const rowIndex = this.fmeTaskPlanGridData.findIndex(row => row === rowData);
                                this.openDetectionControlFindForm(rowIndex);
                            });

                            container.appendChild(icon);
                            return container;
                        },
                    },
                    {
                        field: "detection",
                        headerName: "Detection",
                        spanRows: false,
                        width: 70,
                        cellClass: "text-center",
                        headerClass: "vertical-header",
                        cellClassRules: {
                            'rpn-contributing-value': (params: any) => {
                                return this.isMinDetectionForCause(params.data);
                            },
                        },
                        columnGroupShow: "open",
                        editable: true,
                        singleClickEdit: true,
                        cellEditor: "agSelectCellEditor",
                        cellEditorParams: (params: any) => {
                            return {
                                values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                                value: params.data.detection
                            };
                        },
                        valueFormatter: (params: any) => {
                            return params.value ? params.value.toString() : '';
                        }
                    },
                    {
                        field: "caRequired",
                        headerName: "CA Required",
                        spanRows: false,
                        width: 70,
                        singleClickEdit: true,
                        filter: false,
                        columnGroupShow: "open",
                        cellClass: "ag-cell-center-checkbox",
                        headerClass: "vertical-header",
                        cellRenderer: 'agCheckboxCellRenderer',
                        cellEditor: 'agCheckboxCellEditor',
                        editable: (params: any) => {
                            return this.isEditCaRequiredAllowed();
                        },
                        suppressKeyboardEvent: (params: any) => {
                            return params.editing;
                        },
                        valueGetter: (params: any) => {
                            if (params.data) {
                                return params.data.caRequired === 'T';
                            }
                            return false;
                        },
                        valueSetter: (params: any) => {
                            if (params.data) {
                                const oldValue = params.data.caRequired;
                                const newValue = params.newValue ? 'T' : 'F';

                                if (oldValue !== newValue) {
                                    params.data.caRequired = newValue;
                                    this.isModified = true;
                                    this.dataModified();

                                    if (newValue === 'T') {
                                        const rowNode = params.node;
                                        rowNode.setSelected(true);
                                    } else {
                                        const rowNode = params.node;
                                        rowNode.setSelected(false);
                                    }

                                    return true;
                                }
                            }
                            return false;
                        },
                    },
                    {
                        field: "canumber",
                        headerName: "CA Number",
                        spanRows: false,
                        width: 120,
                        columnGroupShow: "open",
                        editable: false,
                    },
                    {
                        field: "caStatus",
                        headerName: "CA Status",
                        spanRows: false,
                        width: 120,
                        columnGroupShow: "open",
                        editable: false,
                    },
                ]
            },
            {
                field: "rpn",
                headerName: "RPN",
                width: 80,
                editable: false,
                cellClass: "text-center",
                valueGetter: (params: any) => {
                    return this.calculateGroupRPN(params.data);
                },
                cellStyle: (params: any) => {
                    if (!params.data) {
                        return {};
                    }
                    const calculatedRpn = this.calculateGroupRPN(params.data);
                    if (!isFinite(calculatedRpn) || isNaN(calculatedRpn) || calculatedRpn === null || calculatedRpn === undefined) {
                        return {};
                    }
                    const backgroundColor = this.getRpnColor(calculatedRpn);
                    return {
                        backgroundColor: backgroundColor,
                    };
                },
                cellRenderer: (params: any) => {
                    if (!params.data) {
                        return '';
                    }
                    const calculatedRpn = this.calculateGroupRPN(params.data);
                    if (!isFinite(calculatedRpn) || isNaN(calculatedRpn) || calculatedRpn === null || calculatedRpn === undefined) {
                        return '';
                    }
                    const currentRow = params.data;
                    return `<span title="RPN for '${currentRow.causes}': Max Severity (from '${currentRow.failureMode}') × Max Occurrence × Min Detection = ${calculatedRpn}">${calculatedRpn}</span>`;
                },
            },

            {
                headerName: "Recommended Action",
                children: [
                    {
                        field: "action",
                        headerName: "Action",
                        width: 150,
                        spanRows: false,
                        columnGroupShow: "open",
                    },
                    {
                        field: "assignTo",
                        headerName: "Assign To",
                        width: 120,
                        spanRows: false,
                        columnGroupShow: "open",
                        editable: (params: any) => {
                            return this.isAssignToEditable(params.data);
                        },
                        cellRenderer: (params: any) => {
                            if (!params.data) return '';

                            const value = params.value || '';
                            const rowData = params.data; // Capture the row data object

                            // Create container with find form icon
                            const container = document.createElement('div');
                            container.className = 'cell-findform-editbox';
                            container.style.cssText = 'position: relative; min-height: 15px; width: 100%; display: flex; align-items: center;';

                            // Text span (takes remaining space)
                            const textSpan = document.createElement('span');
                            textSpan.textContent = value;
                            textSpan.style.cssText = 'flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding-right: 30px;';
                            container.appendChild(textSpan);
                            
                            // Show Info Icon when there's an assignee
                            if (value) {
                                const infoLink = document.createElement('a');
                                infoLink.className = 'open-assignTo';
                                infoLink.style.cssText = 'position: absolute; right: 22px; top: 50%; transform: translateY(-50%); cursor: pointer;';

                                const infoIcon = document.createElement('i');
                                infoIcon.className = 'glyphicon glyphicon-info-sign';
                                infoIcon.style.cssText = 'font-size: 12px;';

                                infoLink.appendChild(infoIcon);

                                infoLink.addEventListener('click', (e) => {
                                    e.stopPropagation();
                                    this.taskPlanDrilldownAssignedTo(value);
                                 });

                                container.appendChild(infoLink);

                            }

                            // Only show find form icon if assignTo is editable
                            if (this.isAssignToEditable(rowData)) {
                                // Find form icon button (3 vertical dots) - positioned absolutely on the right
                                const icon = document.createElement('span');
                                icon.className = 'cell-findform glyphicon glyphicon-option-vertical';
                                icon.title = 'Find Person/Approval Group';
                                icon.style.cssText = 'position: absolute; right: 5px; top: 85%; transform: translateY(-50%); cursor: pointer; color: #3a3b3bff; font-size: 12px;';

                                icon.addEventListener('click', (e) => {
                                    e.stopPropagation();
                                    // Find the row index dynamically from the data array
                                    const rowIndex = this.fmeTaskPlanGridData.findIndex(row => row === rowData);
                                    this.openPersonApprovalGroupModal(rowIndex);
                                });

                                container.appendChild(icon);
                            }

                            return container;
                        }
                    },
                    {
                        field: "dateActionDue",
                        headerName: "Date Action Due",
                        width: 120,
                        spanRows: false,
                        columnGroupShow: "open",
                        cellEditor: 'agDateCellEditor',
                        cellEditorParams: {
                            min: '1900-01-01',
                            max: '2099-12-31',
                        },
                        filter: 'agDateColumnFilter',
                        valueFormatter: (params: any) => {
                            if (params.value) {
                                const date = new Date(params.value);
                                if (!isNaN(date.getTime())) {
                                    return date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' });
                                }
                            }
                            return params.value;
                        }
                    },
                    {
                        field: "dateExtended",
                        headerName: "Date Extended",
                        width: 120,
                        spanRows: false,
                        columnGroupShow: "open",
                        editable: (params: any) => {
                            return !!params.data.dateActionDue;
                        },
                        cellEditor: 'agDateCellEditor',
                        cellEditorParams: {
                            min: '1900-01-01',
                            max: '2099-12-31',
                        },
                        filter: 'agDateColumnFilter',
                        valueFormatter: (params: any) => {
                            if (params.value) {
                                const date = new Date(params.value);
                                if (!isNaN(date.getTime())) {
                                    return date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' });
                                }
                            }
                            return params.value;
                        }
                    },
                    {
                        field: "reasonDateExtended",
                        headerName: "Reason Date Extended",
                        width: 150,
                        spanRows: false,
                        editable: false,
                        columnGroupShow: "open"
                    },
                ]
            },
            {
                headerName: "Re-Evaluation",
                children: [
                    {
                        field: "reEvalSeverity",
                        headerName: "Severity",
                        width: 70,
                        cellClass: "text-center",
                        headerClass: "vertical-header",
                        columnGroupShow: "open",
                        cellClassRules: {
                            'rpn-contributing-value': (params: any) => {
                                return this.isMaxSeverityForFailureModeGeneric(params.data, 'reEvalSeverity');
                            },
                        },
                        cellEditor: "agSelectCellEditor",
                        cellEditorParams: (params: any) => {
                            return {
                                values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                                value: params.data.reEvalSeverity
                            };
                        },
                        valueGetter: (params: any) => {
                            if (params.data) {
                                return `${params.data.effects}###${params.data.reEvalSeverity ?? ''}`;
                            }
                            return '';
                        },
                        // filter: 'agSetColumnFilter',
                        filterParams: {
                            keyCreator: (params: any) => {
                                if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                                    const parts = params.value.split('###');
                                    return parts.length > 1 ? parts[1] : '';
                                }
                                return params.value ? params.value.toString() : '';
                            },
                            valueFormatter: (params: any) => {
                                if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                                    const parts = params.value.split('###');
                                    return parts.length > 1 ? parts[1] : params.value;
                                }
                                return params.value ? params.value.toString() : '';
                            }
                        },
                        valueFormatter: (params: any) => {
                            if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                                const parts = params.value.split('###');
                                return parts.length > 1 ? parts[1] : '';
                            }
                            return params.value ? params.value.toString() : '';
                        }
                    },
                    {
                        field: "reEvalOccurrence",
                        headerName: "Occurrence",
                        width: 70,
                        cellClass: "text-center",
                        headerClass: "vertical-header",
                        columnGroupShow: "open",
                        cellClassRules: {
                            'rpn-contributing-value': (params: any) => {
                                return this.isMaxOccurrenceForCauseGeneric(params.data, 'reEvalOccurrence');
                            },
                        },
                        editable: true,
                        cellEditor: "agSelectCellEditor",
                        cellEditorParams: (params: any) => {
                            return {
                                values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                                value: params.data.reEvalOccurrence
                            };
                        },
                        valueGetter: (params: any) => {
                            if (params.data) {
                                return `${params.data.causes}###${params.data.reEvalOccurrence ?? ''}`;
                            }
                            return '';
                        },
                        // filter: 'agSetColumnFilter',
                        filterParams: {
                            keyCreator: (params: any) => {
                                if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                                    const parts = params.value.split('###');
                                    return parts.length > 1 ? parts[1] : '';
                                }
                                return params.value ? params.value.toString() : '';
                            },
                            valueFormatter: (params: any) => {
                                if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                                    const parts = params.value.split('###');
                                    return parts.length > 1 ? parts[1] : params.value;
                                }
                                return params.value ? params.value.toString() : '';
                            }
                        },
                        valueFormatter: (params: any) => {
                            if (params.value && typeof params.value === 'string' && params.value.includes('###')) {
                                const parts = params.value.split('###');
                                return parts.length > 1 ? parts[1] : '';
                            }
                            return params.value ? params.value.toString() : '';
                        }
                    },
                    {
                        field: "reEvalDetection",
                        headerName: "Detection",
                        spanRows: false,
                        width: 70,
                        cellClass: "text-center",
                        headerClass: "vertical-header",
                        columnGroupShow: "open",
                        cellClassRules: {
                            'rpn-contributing-value': (params: any) => {
                                return this.isMinDetectionForCauseGeneric(params.data, 'reEvalDetection', 'reEvalOccurrence');
                            },
                        },
                        editable: true,
                        singleClickEdit: true,
                        cellEditor: "agSelectCellEditor",
                        cellEditorParams: (params: any) => {
                            return {
                                values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                                value: params.data.reEvalDetection
                            };
                        },
                        valueFormatter: (params: any) => {
                            return params.value ? params.value.toString() : '';
                        }
                    },
                    {
                        field: "reEvalRpn",
                        headerName: "RPN",
                        width: 80,
                        cellClass: "text-center",
                        columnGroupShow: "open",
                        editable: false,
                        valueGetter: (params: any) => {
                            return this.calculateGroupReEvalRPN(params.data);
                        },
                        cellStyle: (params: any) => {
                            if (!params.data) {
                                return {};
                            }
                            const calculatedReEvalRpn = this.calculateGroupReEvalRPN(params.data);
                            if (!isFinite(calculatedReEvalRpn) || isNaN(calculatedReEvalRpn) || calculatedReEvalRpn === null || calculatedReEvalRpn === undefined) {
                                return {};
                            }
                            const backgroundColor = this.getRpnColor(calculatedReEvalRpn);
                            return {
                                backgroundColor: backgroundColor,
                                color: '#000000'
                            };
                        },
                        valueFormatter: (params: any) => {
                            if (!isFinite(params.value) || isNaN(params.value) || params.value === null || params.value === undefined) {
                                return '';
                            }
                            return params.value.toString();
                        }
                    },
                ]
            },
            {
                field: "nextEscDate",
                headerName: "Date Next Escalation Due",
                width: 120,
                spanRows: false,
                editable: false,
                columnGroupShow: "open",
                cellClass: "ag-cell-center",
                filter: 'agDateColumnFilter',
                    valueFormatter: (params: any) => {
                        if (params.value) {
                            const date = new Date(params.value);
                            if (!isNaN(date.getTime())) {
                                return date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' });
                            }
                        }
                        return params.value;
                    },
                    valueSetter: (params: any) => {
                        return true;
                    },
            },
            {
                field: "lastEscLoginid",
                headerName: "Last Esc Login ID",
                width: 100,
                spanRows: false,
                editable: false,
                columnGroupShow: "open",
                cellClass: "ag-cell-center",
                valueSetter: (params: any) => {
                    return true;
                },
            },
            {
                field: "taskComplete",
                headerName: "Complete",
                width: 50,
                singleClickEdit: true,
                headerClass: "vertical-header-centered",
                filter: false,
                cellClass: "ag-cell-center-checkbox",
                cellRenderer: 'agCheckboxCellRenderer',
                cellEditor: 'agCheckboxCellEditor',
                spanRows: false,
                suppressKeyboardEvent: (params: any) => {
                    return params.editing;
                },
                valueGetter: (params: any) => {
                    return params.data?.taskComplete === 'T';
                },
                valueSetter: (params: any) => {
                    const newValue = params.newValue ? 'T' : 'F';
                    const oldValue = params.data.taskComplete;

                    if (oldValue !== newValue) {
                        if (newValue === 'T' && !params.data.dateCompleted) {
                            this.validateTaskPlan(params.data).then(success => {
                                if (success) {
                                    this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
                                        if (result.currentDate) {
                                            params.data.taskComplete = 'T';
                                            params.data.completedBy = this.userData.loginId;
                                            params.data.dateCompleted = new Date(result.currentDate).toISOString();
                                            params.data.taskCompleting = 'T';
                                            params.data.taskReopening = oldValue;
                                            this.isModified = true;
                                            this.dataModified();
                                            this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];
                                        }
                                    });
                                } else {
                                    params.data.taskComplete = oldValue;
                                    this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];
                                }
                            });
                            return false;
                        } else {
                            params.data.taskComplete = newValue;
                            params.data.taskReopening = oldValue;
                            params.data.taskCompleting = newValue;

                            if (newValue === 'F') {
                                params.data.completedBy = null;
                                params.data.dateCompleted = null;
                            }

                            this.isModified = true;
                            this.dataModified();
                        }
                    }
                    return true;
                },
            },
            {
                field: "dateCompleted",
                headerName: "Date Completed",
                width: 120,
                spanRows: false,
                editable: (params: any) => {
                    const fmeType = this.domain.getFmeType();
                    if (!fmeType || fmeType.editTaskPlanDateComplete !== 'T') {
                        return false;
                    }
                    return true;
                },
                cellEditor: 'agDateCellEditor',
                cellEditorParams: {
                    min: '1900-01-01',
                    max: '2099-12-31',
                },
                filter: 'agDateColumnFilter',
                // filterParams: {
                //             filters: [
                //             {
                //                 filter: 'agDateColumnFilter',
                //             },
                //             {
                //                 filter: 'agSetColumnFilter',
                //             },
                //             ],
                // },
                valueFormatter: (params: any) => {
                    if (params.value) {
                        const date = new Date(params.value);
                        if (!isNaN(date.getTime())) {
                            return date.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' });
                        }
                    }
                    return params.value;
                },
                valueSetter: (params: any) => {
                    if (params.data) {
                        const oldValue = params.data.dateCompleted;
                        const newValue = params.newValue;

                        if (oldValue !== newValue) {
                            params.data.dateCompleted = newValue;
                            this.isModified = true;
                            this.dataModified();

                            this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];

                            return true;
                        }
                    }
                    return false;
                },
            },
            {
                field: "completedBy",
                headerName: "Completed By",
                width: 150,
                editable: false,
                spanRows: false,
                valueSetter: (params: any) => {
                    return true;
                },
            },
        ];

        // Apply editable logic to all columns to prevent editing completed rows
        this.applyEditableLogicToColumns(this.fmeTaskPlanGridConfig.columns);

        // Configure grid settings
        this.fmeTaskPlanGridConfig.height = 620;
        this.fmeTaskPlanGridConfig.allowColumnReordering = false;
        this.fmeTaskPlanGridConfig.columnAutoWidth = false;

        // Configure selection
        this.fmeTaskPlanGridConfig.selection = {
            mode: 'multiple',
            enableClickSelection: false,  // Prevent row click from selecting (same as suppressRowClickSelection in POC)
            checkboxes: true,
            headerCheckbox: true
        };

        // Configure filtering with clear button
        this.fmeTaskPlanGridConfig.filtering = {
            enableFloatingFilter: true,
            enableHeaderFilter: true,
            showClearFilterButton: true
        };

        // Configure export to Excel
        this.fmeTaskPlanGridConfig.export = {
            enabled: true,
            fileName: `FME${this.fmeRecord.fmenumber || this.fmeRecord.fmesn || ''}`,
            showExportButton: true
        };

        // Enable auto-edit on tab navigation (Excel-like behavior)
        this.fmeTaskPlanGridConfig.enableAutoEditOnTab = true;

        // Configure row dragging
        this.fmeTaskPlanGridConfig.rowDragging = {
            enabled: true,
        };

        // Key expression for row identification
        this.fmeTaskPlanGridConfig.keyExpr = 'fmeTaskPlanPk';

        this.fmeTaskPlanGridConfig.onCellEditingStarted = (event: any) => {
            this.onCellEditingStarted(event);
        };

        this.fmeTaskPlanGridConfig.onCellValueChanged = (event: any) => {
            this.onCellValueChanged(event);
        };

        this.fmeTaskPlanGridConfig.onRowDragEnd = (event: any) => {
            this.onRowDragEnd(event);
        };



        // Initial auto-sizing when data is first loaded
        // this.fmeTaskPlanGridConfig.onFirstDataRendered = (params: any) => {
        //     // Exclude rowDrag and checkbox columns from auto-sizing
        //         const allColumnIds = params.api.getAllGridColumns()
        //             .map((col: any) => col.getColId())
        //             .filter((colId: string) => colId !== 'rowDrag' && colId !== 'checkbox' && colId !== 'taskSequence');
        //         params.api.autoSizeColumns(allColumnIds, false);
        // };
    }

    /**
     * Apply editable logic to all columns to prevent editing completed rows
     * Recursively processes column groups and their children
     */
    applyEditableLogicToColumns(columns: any[]): void {
        if (!columns) return;

        columns.forEach((col: any) => {
            // Handle column groups (with children)
            if (col.children && Array.isArray(col.children)) {
                this.applyEditableLogicToColumns(col.children);
            } else {
                // For regular columns, wrap existing editable setting
                const originalEditable = col.editable;

                // Skip columns that are explicitly non-editable
                if (originalEditable === false) {
                    return;
                }

                // Skip dateCompleted column - it has its own editable logic based on FME type setting
                if (col.field === 'dateCompleted') {
                    return;
                }

                // Set editable as a function that checks task completion
                col.editable = (params: any) => {
                    // If entire grid is marked as complete, make all columns read-only
                    if (this.completeAllCheckbox) {
                        return false;
                    }
                    if (typeof originalEditable === 'function') {
                        return originalEditable(params);
                    }

                    return originalEditable !== false;
                };
            }
        });
    }

    private extractValueFromCompositeKey(value: any): string {
        if (value && typeof value === 'string' && value.includes('###')) {
            return value.split('###')[1] || '';
        }
        return value || '';
    }

    private createOperationBoundaryColumnConfig(fieldName: string) {
        return {
            colId: fieldName,
            valueGetter: (params: any) => {
                if (params.data) {
                    const isPFMEA = this.domain.getFmeType()?.fmeStyle === 'PFMEA';
                    const boundary = isPFMEA ? params.data.operation : params.data.item;
                    return `${boundary}###${params.data[fieldName] || ''}`;
                }
                return '';
            },
            valueFormatter: (params: any) => this.extractValueFromCompositeKey(params.value),
            filter: 'agTextColumnFilter',
            filterParams: {
                textMatcher: ({ filterOption, value, filterText }: any) => {
                    const actualValue = this.extractValueFromCompositeKey(value).toLowerCase();
                    const filter = (filterText || '').toLowerCase();

                    if (!filter || actualValue == null) return false;

                    switch (filterOption) {
                        case 'contains': return actualValue.includes(filter);
                        case 'notContains': return !actualValue.includes(filter);
                        case 'equals': return actualValue === filter;
                        case 'notEqual': return actualValue !== filter;
                        case 'startsWith': return actualValue.startsWith(filter);
                        case 'endsWith': return actualValue.endsWith(filter);
                        default: return actualValue.includes(filter);
                    }
                },
                defaultOption: 'contains',
                trimInput: true
            },
            cellEditor: 'agTextCellEditor',
            cellEditorParams: { useFormatter: true },
            valueSetter: () => true
        };
    }

    activate(isLockingFmeRecord?: boolean) {
        const selectedRowKeys: number[] = [];
        if (this.fmeTaskPlanGrid && this.fmeTaskPlanGrid.agGrid && this.fmeTaskPlanGrid.agGrid.api) {
            const selectedNodes = this.fmeTaskPlanGrid.agGrid.api.getSelectedNodes();
            selectedNodes.forEach(node => {
                if (node.data && node.data.fmeTaskPlanPk) {
                    selectedRowKeys.push(node.data.fmeTaskPlanPk);
                }
            });
        }
        this.fmeRecord = this.domain.getFmeRecord();

        // Check if FME style has changed - if so, reinitialize the grid to update column structure
        const newFmeStyle = this.domain.getFmeType()?.fmeStyle;
        if (this.currentFmeStyle !== newFmeStyle) {
            this.currentFmeStyle = newFmeStyle;
            this.initializeGrid();
        }
        if (this.fmeRecord.fmeTaskPlanList && this.fmeRecord.fmeTaskPlanList.length > 0) {
            const recordsWithCA = this.fmeRecord.fmeTaskPlanList.filter(tp => tp.canumber);
        }
        this.detectionControlList = [];
        this.preventionControlList = [];
        this.failureModeList = [];
        this.fmeTaskPlanRecordsForCaList = [];
        this.fmeTaskPlanGridData = [];
        this.originalFmeTaskPlanGridData = [];
        this.gridCanEdit = !this.isScreenReadOnly() && this.fmeRecord.fmeStatus === "WP";
        this.isScreenViewOnly = !this.gridCanEdit;
        this.isTaskPlanRestrictToClose = false;
        this.enableFmeTaskPlanRecordsForCaOk = false;
        this.isSaving = false;

        if (!this.isScreenViewOnly && this.domain.lockedSnInCurrentSession != this.fmeRecord.fmesn) {
            if(isLockingFmeRecord) {
                this.lockFme(this.fmeRecord.fmesn);
            }
            this.subscribeFmeRecord();
        }

        if (this.domain.fmeData.fmeType.restrictTaskCompletion === 'T' && (this.userData.loginId !== this.fmeRecord.fmeWhoResp)) {
            this.isTaskPlanRestrictToClose = true;
        }

        this.selectedFmeTaskPlanRowIndex = -1;

        let promises = [
            this.getDetectionControlList(),
            this.getPreventionControlList(),
            this.getFailureModeList(),
            this.loadFmeTaskPlanGrid()
        ];

        Promise.all([promises]).then(() => {
            if (!this.fmeTaskPlanRecordsForCaGridConfig) {
                this.fmeTaskPlanRecordsForCaGridConfig = this.getFmeTaskPlanRecordsForCaGridConfig();
            }

            if (selectedRowKeys.length > 0 && !this.domain.isFmeUpdating && this.fmeTaskPlanGrid && this.fmeTaskPlanGrid.agGrid && this.fmeTaskPlanGrid.agGrid.api) {
                setTimeout(() => {
                    // Ensure grid has data before restoring selection
                    if (this.fmeTaskPlanGridData && this.fmeTaskPlanGridData.length > 0) {
                        let restoredCount = 0;
                        this.fmeTaskPlanGrid.agGrid.api.forEachNode((node) => {
                            if (node.data && selectedRowKeys.includes(node.data.fmeTaskPlanPk)) {
                                node.setSelected(true);
                                restoredCount++;
                            }
                        });
                    }
                }, 300);
            }
        });
    }

    getFmeTaskPlanGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.fmeTaskPlanGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.fmeTaskPlanService.getFmeTaskPlanGridColumns( this.lang(), this );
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
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
            if (this.fmeTaskPlanGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && this.selectedFmeTaskPlanRowIndex < 1) {
                    this.selectedFmeTaskPlanRowIndex = 0;
                    e.component.selectRowsByIndexes([this.selectedFmeTaskPlanRowIndex]);
                }
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            if (e.parentType == "dataRow") {
                let limitLengthFields = [
                    'item', 'functions', 'requirements', 'effects', 'action', 'causes'
                ];
                if (limitLengthFields.indexOf(e.dataField) != -1) {
                    e.editorOptions.maxLength = 255;
                }
                let findFormAndSelectDataFields = [
                    "severity", "occurrence", "detection"
                ];
                let reEvalFields = ["reEvalSeverity", "reEvalOccurrence", "reEvalDetection"];
                let textBoxAndDateDataFields = [
                    "item", "functions", "requirements", "effects", "causes", "action",
                    "dateActionDue", "dateExtended", "klass"
                ];
                if([...findFormAndSelectDataFields, ...reEvalFields, ...textBoxAndDateDataFields].indexOf(e.dataField) != -1) {
                    e.editorOptions.onValueChanged = (args) => {
                        e.row.data[e.dataField] = args.value;
                        this.lockFmeRecord(this.fmeRecord.fmesn);
                        this.isModified = true;
                        e.row.data.isDateExtendedUpdated = e.dataField === "dateExtended" ? true : e.row.data.isDateExtendedUpdated;
                        e.setValue(args.value);
                        if(findFormAndSelectDataFields.indexOf(e.dataField) != -1) {
                            this.updateRpn(e.row.data);
                            e.component.cellValue(e.row.rowIndex, 'rpn', e.row.data.rpn);
                            e.component.cellValue(e.row.rowIndex, 'caRequired', e.row.data.caRequired);
                        }
                        if (reEvalFields.indexOf(e.dataField) != -1) {
                            this.updateReEvalRpn(e.row.data);
                            e.component.cellValue(e.row.rowIndex, 'reEvalRpn', e.row.data.reEvalRpn);
                        }

                        if (e.dataField == "dateActionDue" && !this.isScreenReadOnly() &&
                            e.row.data.dateActionDue && this.domain.getFmeType() &&
                            this.domain.getFmeType().reqTaskActionDueDate == 'T' && !args.value) {
                            e.row.data.assignTo = null;
                            this.clearEscalation(e.row.data);
                        }
                    }
                }
            }

            e.editorOptions.onFocusIn = () => {
                if (e.editorName === 'dxTextBox' && this.isModified) {
                    this.lockFmeRecord(this.fmeRecord.fmesn);
                }
            };
        };
        gridConfig.onEditingStart = ( e ) => {
            if (e.data && this.isTaskCompleted(e.data)) {
                e.cancel = true;
                return;
            }
            if ( e.data ) {
                let fmeType = this.domain.getFmeType();
                if (this.isTaskPlanningGridCellViewOnly(e.column.dataField, e.data, fmeType)) {
                    e.cancel = true;
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            //On grid data update this event is getting fired with null selected data
            if ( e.selectedRowKeys.length > 0 ) {
                let currentRow = e.component.getRowIndexByKey(e.selectedRowKeys[0]);
                if (( this.selectedFmeTaskPlanRowIndex !== currentRow ) && ( currentRow != -1 )) {
                    this.selectedFmeTaskPlanRowIndex = currentRow;
                    if (this.isModified) {
                        this.isModified = false;
                        e.component.saveEditData().then( () => {
                            this.saveTaskPlans().then( () => {
                                e.component.selectRowsByIndexes([currentRow]);
                            });
                        } );
                    }
                }
            }
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoved', e );
            gridSaveEditData( this.fmeTaskPlanGridContainer );
            this.isModified = true;
            this.saveTaskPlans();
        };

        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'rowPrepared', e );
            if ( e.rowType != 'data' ) {
                return;
            }

        };

        gridConfig.onCellClick = (e) => {
            e.component.selectRowsByIndexes([e.rowIndex]);
        };

        gridConfig.onCellPrepared = (e) => {
        };

        gridConfig.customizeColumns = (columns) => {
            // Do nothing on purpose; this is to override the default grid behavior which breaks bands.
        };

        gridConfig.onFocusedCellChanged = (e) => {
            if ( this.isModified && !this.isSaving && (e.column.dataField === 'assignTo' || e.column.dataField === 'preventionControl'
                || e.column.dataField === 'failureMode' || e.column.dataField === 'detectionControl') ) {
                 this.autoSave(); // Auto-save without sending emails
            }
        };

        gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.event.key);
            if (e.event.key == 'Enter' || e.event.key == 'Tab') {
                e.handled = true;
                if (!this.isSaving) {
                    this.saveButtonClick();
                }
            }
        };
        gridConfig.toolbar = this.fmeTaskPlanRecordsForCaGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    isTaskPlanningGridCellViewOnly(dataField: string, data: FmeTaskPlanDTO, fmeType: FmeTypeHist) {
        let dateExtendedViewOnly = dataField == 'dateExtended' && !data.dateActionDue;
        let dateCompletedViewOnly = dataField == 'dateCompleted' && fmeType && fmeType.editTaskPlanDateComplete != 'T';
        let assignToViewOnly = dataField == 'assignTo' && !data.dateActionDue && fmeType && fmeType.reqTaskActionDueDate == 'T';
        return dateExtendedViewOnly || dateCompletedViewOnly || assignToViewOnly;
    }

    getFmeTaskPlanRecordsForCaGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.fmeTaskPlanRecordsForCaGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.fmeTaskPlanService.getTaskPlanRecordsForCaColumns(this.lang());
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
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
        };

        gridConfig.onSelectionChanged = (e) => {
            this.enableFmeTaskPlanRecordsForCaOk = e.selectedRowsData.length > 0;
        };

        gridConfig.stateStoring = this.fmeTaskPlanRecordsForCaGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.fmeTaskPlanRecordsForCaGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    // Open FME Task Plan records for CA selection modal
    openFmeTaskPlanRecordsForCaModal () {
        let dataGrid = this.fmeTaskPlanGridComponent.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans().then(() => {
                this.fmeTaskPlanRecordsForCaList = this.fmeTaskPlanGridData.filter(record => !record.dateCompleted && record.caRequired == 'T' && !record.canumber);
                if (this.fmeTaskPlanRecordsForCaList.length > 1) {
                    this.enableFmeTaskPlanRecordsForCaOk = true;
                    showModal('#fmeTaskPlanRecordsForCa');
                    this.fmeTaskPlanRecordsForCaGridComponent.getGridInstance().selectRows(this.fmeTaskPlanRecordsForCaList, false);
                } else if (this.fmeTaskPlanRecordsForCaList.length) {
                    this.createCa();
                } else {
                    this.showMessageBox('THERE_ARE_NO_TASK_PLAN_RECORDS_WHERE_CA_REQUIRED_IS_CHECKED_BUT_NO_CA_IS_REFERENCED', this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        });
    }

    selectTaskPlanRecordsForCa () {
        this.createCa();
    }

    createCa() {
        let propertyMap = {
            "caPn":          "fmePn",
            "caPnRev":       "fmePnRev",
            "caSupplier":    "fmeSupplier",
            "siteCode":      "siteCode",
            "caContract":    "fmeContract",
            "caProject":     "fmeProject",
            "modLinkSn":     "fmesn",
            "caProgramCode": "fmeProgramcode",
            "caSummary":     "fmeSummary",
            "caSupPn":       "fmeSupPn",
            "mfgPartNumber": "mfgPartNumber",
        };
        let list = this.fmeTaskPlanRecordsForCaList.map(row => this.convertRowIntoLetter(row));
        let copiedRecord = lodash.cloneDeep(this.fmeRecord);
        copiedRecord.fmeTaskPlanGridData = this.fmeTaskPlanGridData;
        const selectedFmeTaskPlanForCa = this.fmeTaskPlanRecordsForCaGridComponent.getGridInstance().getSelectedRowsData();
        // Use CA Required filtered list as fallback instead of main grid selection
        copiedRecord.fmeTaskPlanRecordsForCaList = selectedFmeTaskPlanForCa.length > 0
                                                    ? selectedFmeTaskPlanForCa
                                                    : this.fmeTaskPlanRecordsForCaList;
        Promise.all(list).then(lines => {
            let params: LinkedCaCreationParams = {
                "parentRecord":        copiedRecord,     //Object from where you want to copy data to CA identification
                "parentLines":         lines,       //Object(s) from where you want to copy data to CA Discrepancy
                "propertyMap":         new Map<string, string>(Object.entries(propertyMap)),      //Map which map properties of two module
                "currentModule":       'FME',           //Module in which you are currently in
                "letterFieldName":     'taskSequence',    //Filed name of letter eg: ncLetter, chLetter
                "allowLetterSelect":   true,     //If you want to create CA using multiple letter then true, else false
                "defaultLine":         null,     //allowLetterSelect is false than set the current line as default line
                "caDataField":         'fmenumber',       //casn or canumber in defaultLine/parentLines
                "moduleFk":            this.domain.getFmeType().fmeTypePk,
                "moduleRev":           this.domain.getFmeType().typeRev,
                "moduleName":          "FME",
                "moduleSn":            this.fmeRecord.fmesn,
                "screenName":          "fmeProcessing",
                "skipLetterSelection": true,
                "stateToReturnFromParent": 'app.failuremodeeffects.fmeprocessing',  // Navigate back to FME Processing after CA creation
            };

            if (lines.length == 1) {
                params.allowLetterSelect = false;
                params.defaultLine = lines[0];
            }
            this.lockFme(this.fmeRecord.fmesn).then( data => {
                setTimeout(() => {
                    if (this.domain.lockedSnInCurrentSession == this.fmeRecord.fmesn && !this.domain.currentRecordLockedByOther) {
                        this.linkedCaCreationPrompt.loadComponent().then(component => {
                            component.openLinkedCaCreationPrompt(params);
                        });
                    } else if (this.objectIsEmpty(data) || (data.isLocked && data.lockedBy != this.userData.loginId)) {
                        this.showMessageBox("UNABLE_TO_GET_LOCK", this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }, 0);
            });
        });
    }

    convertRowIntoLetter(row: FmeTaskPlanDTO) {
        let lines = [
            `<b>${this.getVariMessage('ITEM')}</b>`,
            row.item && row.item.trim() ? row.item : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('FUNCTIONS')}</b>`,
            row.functions && row.functions.trim() ? row.functions : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('REQUIREMENTS')}</b>`,
            row.requirements && row.requirements.trim() ? row.requirements : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('FAILURE_MODE')}</b>`,
            row.failureMode && row.failureMode.trim() ? row.failureMode : this.getVariMessage('NO_DATA'),
            `<b>${this.getVariMessage('EFFECTS')}</b>`,
            row.effects && row.effects.trim() ? row.effects : this.getVariMessage('NO_DATA')
    ];
        let text = lines.join(`<br>${this.getVariMessage('DIVIDER')}<br>`);
        let params: FmeSaveMemoRequestDTO = {
            "module":       'FME',
            "businessUnit": row.businessUnit,
            "memoText":     text
        };
        return firstValueFrom(this.fmeTaskPlanService.fmeSaveMemo(params)).then(data => {
            return {
                "taskSequence":         row.taskSequence,
                "nclineMtsn":           data.mtsn,
                "businessUnit":         row.businessUnit,
                "defaultAttachmentGrp": 0
            };
        });
    }

    canCreateCa () {
        return !(this.isScreenViewOnly ||
                (this.domain.getFmeType() && this.domain.getFmeType().usingCaTrace != 'T') ||
                (this.domain.fmePwadmin && this.domain.fmePwadmin.allowCaDocumentCreation != 'T') ||
                (this.fmeRecord && this.fmeRecord.fmeStatus != 'WP'));
    }

    // FME Task Plan Grid Section
    updateRpn(row: FmeTaskPlanDTO) {
        let oldRpn = row.rpn;
        if (row.severity && row.occurrence && row.detection) {
            row.rpn = row.severity * row.occurrence * row.detection;
        } else {
            row.rpn = 0;
        }
        if (oldRpn != row.rpn && row.rpn > 0) {
            let fmeType = this.domain.getFmeType();
            if (fmeType && fmeType.usingCaTrace == 'T') {
                if (row.rpn >= fmeType.riskPriorityExtrThres) {
                    row.caRequired = fmeType.riskPriorityExtrCaReq;
                } else if (row.rpn >= fmeType.riskPriorityHighThres && row.rpn < fmeType.riskPriorityExtrThres) {
                    row.caRequired = fmeType.riskPriorityHighCaReq;
                } else if (row.rpn >= fmeType.riskPriorityMedThres && row.rpn < fmeType.riskPriorityHighThres) {
                    row.caRequired = fmeType.riskPriorityMedCaReq;
                } else {
                    row.caRequired = fmeType.riskPriorityLowCaReq;
                }
            }
        }
    }
    
    updateCaRequiredBasedOnGroupRpn(row: FmeTaskPlanDTO) {
        const currentRpn = this.calculateGroupRPN(row);

        let fmeType = this.domain.getFmeType();
        if (fmeType && fmeType.usingCaTrace == 'T' && currentRpn > 0) {
            if (currentRpn >= fmeType.riskPriorityExtrThres) {
                row.caRequired = fmeType.riskPriorityExtrCaReq;
            } else if (currentRpn >= fmeType.riskPriorityHighThres && currentRpn < fmeType.riskPriorityExtrThres) {
                row.caRequired = fmeType.riskPriorityHighCaReq;
            } else if (currentRpn >= fmeType.riskPriorityMedThres && currentRpn < fmeType.riskPriorityHighThres) {
                row.caRequired = fmeType.riskPriorityMedCaReq;
            } else {
                row.caRequired = fmeType.riskPriorityLowCaReq;
            }
        }
    }

    updateReEvalRpn(row: FmeTaskPlanDTO) {
        if (row.reEvalSeverity && row.reEvalOccurrence && row.reEvalDetection) {
            row.reEvalRpn = row.reEvalSeverity * row.reEvalOccurrence * row.reEvalDetection;
        } else {
            row.reEvalRpn = 0;
        }
    }

    clickDelete() {
        this.showMessageBox('DO_YOU_WISH_TO_DELETE_THIS_TASK_PLAN', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                // Trigger dirty state and record locking
                this.dataModified();
                this.deleteTask();
            }
        });
    }

    deleteTask() {
        let dataGrid = this.fmeTaskPlanGridComponent.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();

        const newData = this.fmeTaskPlanGridData.filter(row => !selectedRows.includes(row));

        this.fmeTaskPlanGridData = [...newData];
        this.resequence();
        this.isModified = true;
        // this.updateGridHeight();
    }

    resequence() {
        if (this.domain.getFmeType()?.fmeStyle === 'PFMEA') {
            return;
        }

        this.fmeTaskPlanGridData.sort((first, second) => {
            if (first.taskSequence < second.taskSequence) {
                return -1;
            } else if (first.taskSequence > second.taskSequence) {
                return 1;
            } else {
                return 0;
            }
        });

        this.fmeTaskPlanGridData.forEach((task, index) => {
            task.taskSequence = index + 1;
        });

        this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];
        this.assignSpanGroupIds();
    }

    clickComplete() {
        if (this.completeAllCheckbox) {
            // Reopen the grid - unlock for editing without clearing task data
            this.isReopening = true;  
            this.completeAllCheckbox = false;
            this.headerCompletedBy = null;
            this.headerDateCompleted = null;

            this.fmeRecord.taskPlanComplete = 'F';
            this.fmeRecord.taskPlanCompletedBy = null;
            this.fmeRecord.taskPlanDateCompleted = null;

            this.dataModified();
            this.isModified = true;
            this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];

            // Refresh grid to re-enable row dragging after reopen
            const gridApi = this.fmeTaskPlanGridComponent?.getGridInstance()?.api;
            if (gridApi) {
                gridApi.refreshCells({ force: true });
                gridApi.redrawRows();
            }

            this.saveTaskPlans({ taskPlanReopening: 'T' }).then(() => {
                this.isModified = false;
                this.isReopening = false;  
            }).catch(() => {
                this.isReopening = false; 
            });
            return;
        }

        const incompleteRows = this.fmeTaskPlanGridData.filter(row =>
            !row.dateCompleted || row.taskComplete !== 'T'
        );

        if (incompleteRows.length > 0) {
            this.showMessageBox(this.lang().RECORD_CANNOT_BE_PROCESSED_AS_ONE_OR_MORE_RECORDS_HAVE_NOT_BEEN_COMPLETED, this.enums.MESSAGE_DIALOG_BOX.OK)
            return;
        }
        this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(result => {
            if (result.currentDate) {
                this.completeAllCheckbox = true;
                this.headerCompletedBy = this.userData.loginId.toLowerCase();
                this.headerDateCompleted = dateToFrmtDateDetailed(result.currentDate);

                this.fmeRecord.taskPlanComplete = 'T';
                this.fmeRecord.taskPlanCompletedBy = this.userData.loginId.toLowerCase();
                this.fmeRecord.taskPlanDateCompleted = new Date(result.currentDate);
                this.dataModified();
                this.isModified = true;
                this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];

                const gridApi = this.fmeTaskPlanGridComponent?.getGridInstance()?.api;
                if (gridApi) {
                    gridApi.refreshCells({ force: true });
                    gridApi.redrawRows();
                }
            }
        });
    }

    findFailureMode(failureMode: string) {
        return this.failureModeList.find(item => item.failureMode == failureMode);
    }

    findDetectionControl(detectionControl: string) {
        return this.detectionControlList.find(item => item.detectionControl == detectionControl);
    }

    findPreventionControl(preventionControl: string) {
        return this.preventionControlList.find(item => item.preventionControl == preventionControl);
    }

    focusCellByTaskPlan(field: string, taskPlan: FmeTaskPlanDTO) {
        let dataGrid = this.fmeTaskPlanGridComponent.getGridInstance();
        let rowIndex = dataGrid.getRowIndexByKey(taskPlan);
        if (rowIndex >= 0) {
            this.isRowFocusedAfterWarning = true;
            //After executing next two lines, the onSelectionChanged event triggers. To prevent re-calling saveTasPlans from onSelectionChanged, we use the isRowFocusedAfterWarning flag.
            dataGrid.clearSelection();
            dataGrid.selectRows([taskPlan], false);
            this.isRowFocusedAfterWarning = false;
            dataGrid.focus(dataGrid.getCellElement(rowIndex, field));
            dataGrid.editCell(rowIndex, field);
        }
    }

    validateFailureMode(taskPlan: FmeTaskPlanDTO) {
        return new Promise((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (fmeType.failureModeVal == 'V') {
                    let failureMode = this.findFailureMode(taskPlan.failureMode);
                    if (failureMode && failureMode.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('PLEASE_ENTER_A_VALID_FAILURE_MODE_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                this.focusCellByTaskPlan("failureMode", taskPlan);
                                resolve(false);
                            }, 100);
                        });
                    }
                } else if (fmeType.failureModeVal == 'L') {
                    let failureMode = this.findFailureMode(taskPlan.failureMode);
                    if (failureMode && failureMode.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('THE_FAILURE_MODE_ENTRY_IS_NOT_ON_FILE_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                resolve(true);
                            } else {
                                setTimeout(() => {
                                    this.focusCellByTaskPlan("failureMode", taskPlan);
                                    resolve(false);
                                }, 100);
                            }
                        });
                    }
                } else if (fmeType.failureModeVal == 'N') {
                    if (taskPlan.failureMode && taskPlan.failureMode != '') {
                        let failureMode = this.findFailureMode(taskPlan.failureMode);
                        if (failureMode && failureMode.RStatus == 'A') {
                            resolve(true);
                        } else {
                            this.showMessageBox('PLEASE_ENTER_A_VALID_FAILURE_MODE_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                setTimeout(() => {
                                    this.focusCellByTaskPlan("failureMode", taskPlan);
                                    resolve(false);
                                }, 100);
                            });
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            }
        });
    }

    validateDetectionControl(taskPlan: FmeTaskPlanDTO) {
        return new Promise((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (fmeType.detectionControlVal == 'V') {
                    let detectionControl = this.findDetectionControl(taskPlan.detectionControl);
                    if (detectionControl && detectionControl.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('PLEASE_ENTER_A_VALID_DETECTION_CONTROL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                this.focusCellByTaskPlan("detectionControl", taskPlan);
                                resolve(false);
                            }, 100);
                        });
                    }
                } else if (fmeType.detectionControlVal == 'L') {
                    let detectionControl = this.findDetectionControl(taskPlan.detectionControl);
                    if (detectionControl && detectionControl.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('THE_DETECTION_CONTROL_ENTRY_IS_NOT_ON_FILE_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                resolve(true);
                            } else {
                                setTimeout(() => {
                                    this.focusCellByTaskPlan("detectionControl", taskPlan);
                                    resolve(false);
                                }, 100);
                            }
                        });
                    }
                } else if (fmeType.detectionControlVal == 'N') {
                    if (taskPlan.detectionControl && taskPlan.detectionControl != '') {
                        let detectionControl = this.findDetectionControl(taskPlan.detectionControl);
                        if (detectionControl && detectionControl.RStatus == 'A') {
                            resolve(true);
                        } else {
                            this.showMessageBox('PLEASE_ENTER_A_VALID_DETECTION_CONTROL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                setTimeout(() => {
                                    this.focusCellByTaskPlan("detectionControl", taskPlan);
                                    resolve(false);
                                }, 100);
                            });
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            }
        });
    }

    validatePreventionControl(taskPlan: FmeTaskPlanDTO) {
        return new Promise((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (fmeType.preventionControlVal == 'V') {
                    let preventionControl = this.findPreventionControl(taskPlan.preventionControl);
                    if (preventionControl && preventionControl.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('PLEASE_ENTER_A_VALID_PREVENTION_CONTROL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                this.focusCellByTaskPlan("preventionControl", taskPlan);
                                resolve(false);
                            }, 100);
                        });
                    }
                } else if (fmeType.preventionControlVal == 'L') {
                    let preventionControl = this.findPreventionControl(taskPlan.preventionControl);
                    if (preventionControl && preventionControl.RStatus == 'A') {
                        resolve(true);
                    } else {
                        this.showMessageBox('THE_PREVENTION_CONTROL_ENTRY_IS_NOT_ON_FILE_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                resolve(true);
                            } else {
                                setTimeout(() => {
                                    this.focusCellByTaskPlan("preventionControl", taskPlan);
                                    resolve(false);
                                }, 100);
                            }
                        });
                    }
                } else if (fmeType.preventionControlVal == 'N') {
                    if (taskPlan.preventionControl && taskPlan.preventionControl != '') {
                        let preventionControl = this.findPreventionControl(taskPlan.preventionControl);
                        if (preventionControl && preventionControl.RStatus == 'A') {
                            resolve(true);
                        } else {
                            this.showMessageBox('PLEASE_ENTER_A_VALID_PREVENTION_CONTROL_BEFORE_CONTINUING', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                setTimeout(() => {
                                    this.focusCellByTaskPlan("preventionControl", taskPlan);
                                    resolve(false);
                                }, 100);
                            });
                        }
                    } else {
                        resolve(true);
                    }
                } else {
                    resolve(true);
                }
            }
        });
    }

    validateCaRequired(taskPlan: FmeTaskPlanDTO) {
        return new Promise((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (taskPlan.caRequired == 'T' && fmeType.usingCaTrace == 'T') {
                    if (!taskPlan.canumber) {
                        if (fmeType.alwTaskPlanCompleteWoCa == 'P') {
                            this.showMessageBox('A_CA_IS_REQUIRED_FOR_THIS_TASK_PLAN_ROW_AND_NO_CA_HAS_BEEN_CREATED', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                resolve(false);
                            });
                        } else if (fmeType.alwTaskPlanCompleteWoCa == 'M') {
                            this.showMessageBox('A_CA_IS_REQUIRED_FOR_THIS_TASK_PLAN_ROW_AND_NO_CA_HAS_BEEN_CREATED_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                resolve(choice == this.enums.MESSAGE_DIALOG_BOX.YES);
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

    validateCaClosed(taskPlan: FmeTaskPlanDTO) {
        return new Promise((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (taskPlan.canumber) {
                    if (taskPlan.caStatus != 'CLS') {
                        if (fmeType.reqClsCaForTaskPlanComp == 'P') {
                            this.showMessageBox('CA_LINKED_TO_THIS_TASK_PLAN_ROW_IS_NOT_CLOSED', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                resolve(false);
                            });
                        } else if (fmeType.reqClsCaForTaskPlanComp == 'M') {
                            this.showMessageBox('A_CA_LINKED_TO_THIS_TASK_PLAN_ROW_IS_NOT_CLOSED_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                resolve(choice == this.enums.MESSAGE_DIALOG_BOX.YES);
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

    validateReEvalRpn(taskPlan: FmeTaskPlanDTO) {
        return new Promise<boolean>((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                const calculatedReEvalRpn = this.calculateGroupReEvalRPN(taskPlan);
                if (calculatedReEvalRpn && calculatedReEvalRpn > fmeType.specifiedRpn && fmeType.specifiedRpn > 0) {
                    if (fmeType.limitTaskPlanComplete == 'P') {
                        this.showMessageBox('THE_RE_EVALUATION_RPN_VALUE_IS_GREATER_THAN_SPECIFIED_AND_THE_TASK_ROW_CANNOT_BE_COMPLETED', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            resolve(false);
                        });
                    } else if (fmeType.limitTaskPlanComplete == 'M') {
                        this.showMessageBox('THE_TASK_PLAN_ROW_RE_EVALUATION_RPN_IS_GREATER_THAN_SPECIFIED_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                            resolve(choice == this.enums.MESSAGE_DIALOG_BOX.YES);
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

    validateRestrictTaskComplete(taskPlan: FmeTaskPlanDTO) {
        return new Promise((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType) {
                if (fmeType.restrictTaskCompletion == 'T' && !this.isSameLoginIdOrValidApprGrpMember(this.userData.loginId, taskPlan.assignTo, this.enums.MODULE_NAME.FME)) {
                    this.showMessageBox('RESTRICT_TASK_PLAN_TO_ASSIGN_TO_LOGIN_ID', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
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

    validateOperation(taskPlan: FmeTaskPlanDTO) {
        return new Promise<boolean>((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType && fmeType.fmeStyle === 'PFMEA') {
                // For PFMEA, Operation must be populated
                if (!taskPlan.operation || taskPlan.operation.trim() === '') {
                    this.showMessageBox(this.lang().OPERATION_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            this.focusCellByTaskPlan("operation", taskPlan);
                            resolve(false);
                        }, 100);
                    });
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateStep(taskPlan: FmeTaskPlanDTO) {
        return new Promise<boolean>((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType && fmeType.fmeStyle === 'PFMEA') {
                if (!taskPlan.step || taskPlan.step.trim() === '') {
                    this.showMessageBox(this.lang().STEP_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            this.focusCellByTaskPlan("step", taskPlan);
                            resolve(false);
                        }, 100);
                    });
                } else {
                    resolve(true);
                }
            } else {
                resolve(true);
            }
        });
    }

    validateTaskPlan(taskPlan: FmeTaskPlanDTO) {
        return new Promise<boolean>((resolve, reject) => {
            this.validateRestrictTaskComplete(taskPlan).then(success => {
                if (success) {
                    this.validateFailureMode(taskPlan).then(success => {
                        if (success) {
                            this.validateDetectionControl(taskPlan).then(success => {
                                if (success) {
                                    this.validatePreventionControl(taskPlan).then(success => {
                                        if (success) {
                                            this.validateCaRequired(taskPlan).then(success => {
                                                if (success) {
                                                    this.validateCaClosed(taskPlan).then(success => {
                                                        if (success) {
                                                            this.validateReEvalRpn(taskPlan).then(success => {
                                                                if (success) {
                                                                    this.validateOperation(taskPlan).then(success => {
                                                                        if (success) {
                                                                            this.validateStep(taskPlan).then(success => {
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

    getAllDateFieldsOfFmeTaskPlan() {
        return [ 'dateCompleted', 'dateModified', 'dateActionDue', 'dateExtended', 'nextEscDate', 'lastEscDate' ];
    }

    // Format date fields in task plans for saving
    formatTaskPlanDatesToString(taskPlan: FmeTaskPlanDTO) {
        if (taskPlan) {
            this.getAllDateFieldsOfFmeTaskPlan().forEach(dateField => {
                taskPlan[dateField] = taskPlan[dateField] ? dateToFrmtDateDetailedCorrectHours(taskPlan[dateField]) : null;
            });
        }
    }

    // Format date fields in task plans for UI
    formatTaskPlanStringToDate(taskPlan: FmeTaskPlanDTO) {
        if (taskPlan) {
            this.getAllDateFieldsOfFmeTaskPlan().forEach(dateField => {
                taskPlan[dateField] = taskPlan[dateField] ? frmtDateToDate(taskPlan[dateField]) : null;
            });
        }
    }

    /**
     * Normalizes date fields in task plan rows so rows with the same date value share the same Date instance.
     * This is required for AG Grid's spanRows feature to work correctly with date columns.
     * AG Grid uses reference equality (===) to determine which rows should span together.
     * @param rows The array of task plan rows to normalize
     * @param specificField Optional - if provided, only normalize this specific date field
     */
    
    private normalizeDateFields(rows: FmeTaskPlanDTO[], specificField?: 'dateActionDue' | 'dateExtended'): void {
        const dateMap: Map<string, any> = new Map();

        rows.forEach(row => {
            if ((!specificField || specificField === 'dateActionDue') && row.dateActionDue) {
                const dateValue = (row.dateActionDue as any) instanceof Date ? (row.dateActionDue as any) : new Date(row.dateActionDue as any);
                const dateKey = dateValue.toDateString();
                if (!dateMap.has(dateKey)) {
                    dateMap.set(dateKey, dateValue);
                }
                (row as any).dateActionDue = dateMap.get(dateKey);
            }

            if ((!specificField || specificField === 'dateExtended') && row.dateExtended) {
                const dateValue = (row.dateExtended as any) instanceof Date ? (row.dateExtended as any) : new Date(row.dateExtended as any);
                const dateKey = dateValue.toDateString();
                if (!dateMap.has(dateKey)) {
                    dateMap.set(dateKey, dateValue);
                }
                (row as any).dateExtended = dateMap.get(dateKey);
            }
        });
    }

    dateExtendedValidation(): boolean {
        let isDateExtendedUpdated = false;
        let index = -1;
        for (let i = 0;i < this.fmeTaskPlanGridData.length;i++) {
            if (this.fmeTaskPlanGridData[i].dateExtended && this.fmeTaskPlanGridData[i].dateActionDue) {
                let dateExtended = frmtDateToDate(lodash.clone(this.fmeTaskPlanGridData[i].dateExtended));
                let dateActionDue = frmtDateToDate(lodash.clone(this.fmeTaskPlanGridData[i].dateActionDue));
                if (dateExtended < dateActionDue) {
                    this.warningMessage = this.getVariMessage("DATE_EXTENDED_LOWER_THAN_DATE_ACTION_DUE_FOR_LINE") + " " + this.fmeTaskPlanGridData[i].taskSequence;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    setTimeout( ()=> {
                        this.focusCellByTaskPlan("dateExtended", this.fmeTaskPlanGridData[i]);
                    })
                    return false;
                }
            }
            if (isNullOrUndefined(this.fmeTaskPlanGridData[i].fmeTaskPlanPk)) {
                if (this.fmeTaskPlanGridData[i].dateExtended && this.fmeTaskPlanGridData[i].isDateExtendedUpdated) {
                    isDateExtendedUpdated = true;
                    index = i;
                }
            } else {
                let fmeTaskPlanPk = this.fmeTaskPlanGridData[i].fmeTaskPlanPk;
                index = this.originalFmeTaskPlanGridData.findIndex(taskPlan => taskPlan.fmeTaskPlanPk == fmeTaskPlanPk);
                if (index == -1 || !this.fmeTaskPlanGridData[i].isDateExtendedUpdated) {
                    continue;
                }
                let dateExtendedValue = this.originalFmeTaskPlanGridData[index].dateExtended ? dateToFrmtDate(new Date(this.originalFmeTaskPlanGridData[index].dateExtended)) : null;
                let updatedDateExtendedValue = this.fmeTaskPlanGridData[i].dateExtended ? dateToFrmtDate(new Date(this.fmeTaskPlanGridData[i].dateExtended)) : null;
                if (updatedDateExtendedValue && (dateExtendedValue != updatedDateExtendedValue)) {
                    isDateExtendedUpdated = true;
                    break;
                }
            }
        }
        if (this.domain.fmeData.fmeType.requireCommentOnDateExtended == 'T' && isDateExtendedUpdated) {
            this.dateExtendedRecordIndex = index;
            this.reasonDateExtended = '';
            this.taskPlanCommon.loadComponent().then((element) => {
                element.showReasonDateExtendedCommentModal();
            });
            return false;
        }

        // Additional validation: Check if any row with Date Extended is missing Reason Date Extended
        if (this.domain.fmeData.fmeType.requireCommentOnDateExtended == 'T') {
            for (let i = 0; i < this.fmeTaskPlanGridData.length; i++) {
                const row = this.fmeTaskPlanGridData[i];
                if (row.dateExtended) {
                    const reason = row.reasonDateExtended;
                    // If this row has dateExtended but no reason, prompt for it
                    if (!reason || reason.trim() === '') {
                        this.dateExtendedRecordIndex = i;
                        this.reasonDateExtended = '';
                        this.taskPlanCommon.loadComponent().then((element) => {
                            element.showReasonDateExtendedCommentModal();
                        });
                        return false;
                    }
                }
            }
        }

        return true;
    }

    reasonDateExtendedModalClosed(reasonDateExtendedModalEvent: ReasonDateExtendedModalClosedEvent): void {
        if (reasonDateExtendedModalEvent.okClicked) {
            const editedRow = this.fmeTaskPlanGridData[this.dateExtendedRecordIndex];
            const newReason = reasonDateExtendedModalEvent.reason;

            editedRow.reasonDateExtended = newReason;
            editedRow.isDateExtendedUpdated = false;
            this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];
            this.assignSpanGroupIds();

            this.saveTaskPlans();
        } else {
            this.focusCellByTaskPlan("dateExtended", this.fmeTaskPlanGridData[this.dateExtendedRecordIndex]);
            this.selectedFmeTaskPlanRowIndex = this.dateExtendedRecordIndex;
        }
    }

    saveTaskPlans(options?: { taskPlanReopening?: string }, isSaveButtonClicked?: boolean): Promise<boolean> {
        if(!this.dateExtendedValidation()) {
            return Promise.resolve(false);
        }

        const fmeType = this.domain.getFmeType();
        if (fmeType && fmeType.fmeStyle === 'PFMEA') {
            // Find first task plan with missing operation
            const taskPlanMissingOperation = this.fmeTaskPlanGridData.find(tp =>
                !tp.operation || tp.operation.trim() === ''
            );

            if (taskPlanMissingOperation) {
                this.showMessageBox(this.lang().OPERATION_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    setTimeout(() => {
                        this.focusCellByTaskPlan("operation", taskPlanMissingOperation);
                    }, 100);
                });
                return Promise.resolve(false);
            }

            // Find first task plan with missing step
            const taskPlanMissingStep = this.fmeTaskPlanGridData.find(tp =>
                !tp.step || tp.step.trim() === ''
            );

            if (taskPlanMissingStep) {
                this.showMessageBox(this.lang().STEP_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    setTimeout(() => {
                        this.focusCellByTaskPlan("step", taskPlanMissingStep);
                    }, 100);
                });
                return Promise.resolve(false);
            }
        }

        if (this.isSaving) {
            // Prevent concurrent saveTaskPlans calls
            return Promise.resolve(false);
        }

        this.isSaving = true;

        // Capture changed task plans BEFORE saving (for email notification)
        let tasksToEmail: FmeTaskPlanDTO[] = [];
        if (isSaveButtonClicked) {
            tasksToEmail = this.fmeTaskPlanGridData.filter(item1 => {
                const sameTaskCodes = this.fmeTaskPlanListBeforeSendingEmail.find(item2 => item1.fmeTaskPlanPk === item2.fmeTaskPlanPk);
                const hasAssignee = !isNullOrEmpty(item1.assignTo);
                const assigneeChanged = !sameTaskCodes || (sameTaskCodes && item1.assignTo !== sameTaskCodes.assignTo);
                return hasAssignee && assigneeChanged;
            });
        }

        let request: FmeTaskPlanSaveRequestDTO = {
            "fmesn":              this.fmeRecord.fmesn,
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "recordBusinessUnit": this.fmeRecord.businessUnit,
            "fmeTaskPlans":       lodash.cloneDeep(this.fmeTaskPlanGridData),
            "taskPlanComplete":   this.completeAllCheckbox ? 'T' : 'F',
            "taskPlanCompletedBy": this.headerCompletedBy,
            "taskPlanDateCompleted": this.headerDateCompleted ? new Date(this.headerDateCompleted) : null,
            "taskPlanReopening":  options?.taskPlanReopening || 'F'
        };

        request.fmeTaskPlans.forEach(taskPlan => {
      this.formatTaskPlanDatesToString(taskPlan);

      // Calculate and set RPN values before saving (since they use valueGetter)
      taskPlan.rpn = this.calculateGroupRPN(taskPlan);
      taskPlan.reEvalRpn = this.calculateGroupReEvalRPN(taskPlan);
     });
        return firstValueFrom(this.fmeTaskPlanService.saveFmeTaskPlans(request)).then(data => {
            this.isSaving = false;
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                this.isModified = false;

                let savedData = data.fmeTaskPlanList ? data.fmeTaskPlanList : [];


                // Save current selection before updating data
                const selectedRowKeys: number[] = [];
                if (this.fmeTaskPlanGrid && this.fmeTaskPlanGrid.agGrid && this.fmeTaskPlanGrid.agGrid.api) {
                    const selectedNodes = this.fmeTaskPlanGrid.agGrid.api.getSelectedNodes();
                    selectedNodes.forEach(node => {
                        if (node.data && node.data.fmeTaskPlanPk) {
                            selectedRowKeys.push(node.data.fmeTaskPlanPk);
                        }
                    });
                }

                // PFMEA: Sort by Operation (asc), Step (asc), taskSequence (asc)
                // Non-PFMEA: Sort by Item (asc), taskSequence (asc)
                const isPFMEA = this.domain.getFmeType()?.fmeStyle === 'PFMEA';
                if (isPFMEA) {
                    savedData = lodash.orderBy(savedData, [
                        (row) => {
                            const val = row.operation || '';
                            const num = Number(val);
                            return isNaN(num) ? val : num;
                        },
                        (row) => {
                            const val = row.step || '';
                            const num = Number(val);
                            return isNaN(num) ? val : num;
                        },
                        'taskSequence'
                    ], ['asc', 'asc', 'asc']);
                } else {
                    savedData = lodash.orderBy(savedData, [
                        (row) => {
                            const val = row.item || '';
                            const num = Number(val);
                            return isNaN(num) ? val : num;
                        },
                        'taskSequence'
                    ], ['asc', 'asc']);
                }

                // Format dates from server for display
                savedData.forEach(taskPlan => this.formatTaskPlanStringToDate(taskPlan));
                this.normalizeDateFields(savedData);

                // Ensure operation and step fields exist for all rows
                savedData.forEach(row => {
                    if (row.operation === undefined) {
                        row.operation = null;
                    }
                    if (row.step === undefined) {
                        row.step = null;
                    }
                });
                this.fmeTaskPlanGridData = [...savedData];
                this.resequence();
                this.assignSpanGroupIds();
                this.originalFmeTaskPlanGridData = lodash.cloneDeep(this.fmeTaskPlanGridData);


                // Restore selection after data update
                if (selectedRowKeys.length > 0 && this.fmeTaskPlanGrid && this.fmeTaskPlanGrid.agGrid && this.fmeTaskPlanGrid.agGrid.api) {
                    setTimeout(() => {
                        this.fmeTaskPlanGrid.agGrid.api.forEachNode((node) => {
                            if (node.data && selectedRowKeys.includes(node.data.fmeTaskPlanPk)) {
                                node.setSelected(true);
                            }
                        });
                    }, 100);
                }

                if (!this.isReopening) {
                    this.unlockFme(this.fmeRecord.fmesn);

                // Send task assignment emails if button was clicked and tasks changed
                if (isSaveButtonClicked && !isNullOrEmpty(tasksToEmail)) {
                    this.sendTaskAssignmentEmails(tasksToEmail);
                }

                // Update baseline for next comparison
                this.fmeTaskPlanListBeforeSendingEmail = lodash.cloneDeep(this.fmeTaskPlanGridData);

                }
                this.evaluateCompleteReopenButtonState();
                return true;
            }
        }).catch(error => {
            this.isSaving = false;
            throw error;
        });
    }

    // Auto-save without sending emails
    autoSave(): void {
        let dataGrid: dxDataGrid = this.fmeTaskPlanGridComponent.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.saveTaskPlans({},false);
        });
    }

    // Get Detection Control list
    getDetectionControlList() {
        let params: DetectionControlListRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.tipSharedService.angularDataService.getDetectionControlList(params)).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.detectionControlList = data.detectionControlList ? data.detectionControlList : [];
            }
        });
    }

    // Get Prevention Control list
    getPreventionControlList() {
        let params: PreventionControlListRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.tipSharedService.angularDataService.getPreventionControlList(params)).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.preventionControlList = data.preventionControlList ? data.preventionControlList : [];
            }
        });
    }

    // Get Failure Mode list
    getFailureModeList() {
        let params: FailureModeListRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.tipSharedService.angularDataService.getFailureModeList(params)).then(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.failureModeList = data.failureModeList ? data.failureModeList : [];
            }
        });
    }

    sendTaskAssignmentEmails(tasksToEmail: FmeTaskPlanDTO[]): void {
        // Map to updated records from server response (ensures email has latest data)
        // For new tasks (without PK), match by taskSequence and assignTo
        const updatedTasksToEmail = tasksToEmail
            .map(task => {
                // Try to match by PK first (for existing tasks)
                if (task.fmeTaskPlanPk) {
                    return this.fmeTaskPlanGridData.find(t => t.fmeTaskPlanPk === task.fmeTaskPlanPk);
                }
                // For new tasks (no PK), match by taskSequence and assignTo
                return this.fmeTaskPlanGridData.find(t =>
                    t.taskSequence === task.taskSequence &&
                    t.assignTo === task.assignTo &&
                    t.item === task.item
                );
            })
            .filter(t => t);  // Remove any nulls

        if (isNullOrEmpty(updatedTasksToEmail)) {
            return;
        }

        // Format dates to string format before sending email (MM/DD/YYYY HH:MM:SS)
        const formattedTasksForEmail = lodash.cloneDeep(updatedTasksToEmail);
        formattedTasksForEmail.forEach(taskPlan => {
            this.formatTaskPlanDatesToString(taskPlan);
        });

        this.assignToChangedTaskPlanList.fmeTaskPlans = formattedTasksForEmail;

        this.fmeTaskPlanService.sendTaskPlanAssignEmails(this.assignToChangedTaskPlanList).subscribe((data) => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }, (error) => {
        });
    }

    // Explicit save button click - sends emails
    saveButtonClick() {
        if (this.isSaving) {
            return;
        }

        let dataGrid = this.fmeTaskPlanGridComponent.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.validateDateActionDue().then(success => {
                if (success) {
                    this.saveTaskPlans({}, true); // {} = no reopening, true = send emails
                }
            });
        });
    }

    cancelAndNavBack() {
        this.isModified = false;
        this.fmeTaskPlanGridData.forEach(item => {
            let foundItem = this.originalFmeTaskPlanGridData.find(item1 => item1.fmeTaskPlanPk == item.fmeTaskPlanPk);
            if (foundItem) {
                foundItem.revision = item.revision;
            }
        });
        // CRITICAL: Create NEW array reference to trigger Angular change detection
        this.fmeTaskPlanGridData = [...lodash.cloneDeep(this.originalFmeTaskPlanGridData)];
        this.saveTaskPlans().then(() => {
            this.navBackToFmeProcessing();
        });
    }

    closeAndNavBack() {
		if (this.isModified) {
			this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
		} else {
			this.navBackToFmeProcessing();
		}
	}

    getLastSequence() {
        let lastSequence = 0;
        this.fmeTaskPlanGridData.forEach(task => lastSequence = Math.max(task.taskSequence, lastSequence));
        return lastSequence;
    }

    insertTask() {
        let nullFields = [
            "dateCompleted", "completedBy", "dateModified",
            "assignTo", "dateActionDue", "dateExtended", "extendedBy", "nextEscDate", "lastEscLoginid",
            "item", "functions", "requirements", "failureMode", "severity", "causes", "preventionControl",
            "occurrence", "detectionControl", "detection", "canumber", "action", "reEvalSeverity",
            "reEvalOccurrence", "reEvalDetection", "klass"
        ];

        let taskObject: any = {
            "fmesn":        this.fmeRecord.fmesn,
            "businessUnit": this.userData.businessUnit,
            "rpn":          0,
            "reEvalRpn":    0,
            "whoModified":  this.userData.loginId,
            "taskSequence": this.getLastSequence() + 1,
            "taskComplete": "F",
            "existInDb":    "F",
            "occurrence":   1,
            "daysRequired": 0,
            "caRequired":   "F",
            "tpsn":         0,
            "revision":     0,
            "escsn":        1,
            "reasonDateExtended": '',
            "operation":    null,
            "step":         null
        };

        nullFields.forEach(field => {
            taskObject[field] = null;
        });

        this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData, taskObject];
        this.assignSpanGroupIds();
        this.selectedFmeTaskPlanRowIndex = this.fmeTaskPlanGridData.length - 1;

        this.dataModified();
        this.isModified = true;
        // this.updateGridHeight();

        setTimeout(() => {
            this.fmeTaskPlanGridComponent.getGridInstance().selectRowsByIndexes([this.selectedFmeTaskPlanRowIndex]);
        }, 100);
    }

    /**
     * Insert a new row above the currently selected row
     */
    insertRowAbove() {
        const selectedRows = this.fmeTaskPlanGridComponent.getGridInstance().getSelectedRowsData();
        if (selectedRows.length === 0) {
            this.showMessageBox("Please select a row first", this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        const selectedRow = selectedRows[0];
        const selectedIndex = this.fmeTaskPlanGridData.findIndex(row => row === selectedRow);

        if (selectedIndex === -1) return;

        const newRow = this.createNewTaskObject();
        newRow.taskSequence = selectedRow.taskSequence;

        const newData = [...this.fmeTaskPlanGridData];
        newData.splice(selectedIndex, 0, newRow);
        this.fmeTaskPlanGridData = newData;
        this.resequence();
        this.dataModified();
        this.isModified = true;
        setTimeout(() => {
            this.fmeTaskPlanGridComponent.getGridInstance().selectRowsByIndexes([selectedIndex]);
        }, 100);
    }

    /**
     * Insert a new row below the currently selected row
     */
    insertRowBelow() {
        const selectedRows = this.fmeTaskPlanGridComponent.getGridInstance().getSelectedRowsData();
        if (selectedRows.length === 0) {
            this.showMessageBox("Please select a row first", this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        const selectedRow = selectedRows[0];
        const selectedIndex = this.fmeTaskPlanGridData.findIndex(row => row === selectedRow);

        if (selectedIndex === -1) return;

        const newRow = this.createNewTaskObject();

        // Set taskSequence to be slightly higher than selected row so it inserts below
        newRow.taskSequence = selectedRow.taskSequence + 0.5;

        const newData = [...this.fmeTaskPlanGridData];
        newData.splice(selectedIndex + 1, 0, newRow);
        this.fmeTaskPlanGridData = newData;
        this.resequence();
        this.dataModified();
        this.isModified = true;
        setTimeout(() => {
            this.fmeTaskPlanGridComponent.getGridInstance().selectRowsByIndexes([selectedIndex + 1]);
        }, 100);
    }

    /**
     * Helper method to create a new task object with default values
     */
    private createNewTaskObject(): any {
        const nullFields = [
            "dateCompleted", "completedBy", "dateModified",
            "assignTo", "dateActionDue", "dateExtended", "extendedBy", "nextEscDate", "lastEscLoginid",
            "item", "functions", "requirements", "failureMode", "severity", "causes", "preventionControl",
            "occurrence", "detectionControl", "detection", "canumber", "action", "reEvalSeverity",
            "reEvalOccurrence", "reEvalDetection", "klass"
        ];

        const taskObject: any = {
            "fmesn":        this.fmeRecord.fmesn,
            "businessUnit": this.userData.businessUnit,
            "rpn":          0,
            "reEvalRpn":    0,
            "whoModified":  this.userData.loginId,
            "taskSequence": this.getLastSequence() + 1,
            "taskComplete": "F",
            "existInDb":    "F",
            "occurrence":   1,
            "daysRequired": 0,
            "caRequired":   "F",
            "tpsn":         0,
            "revision":     0,
            "escsn":        1,
            "reasonDateExtended": '',
            "operation":    null,
            "step":         null
        };

        nullFields.forEach(field => {
            taskObject[field] = null;
        });

        return taskObject;
    }

    isEditCaRequiredAllowed () {
        return this.domain.fmePwadmin && this.domain.fmePwadmin.alwOverrideCaReq == 'T' && this.domain.fmePwadmin.allowCaDocumentCreation == 'T' &&
                (this.domain.getFmeType() && this.domain.getFmeType().usingCaTrace == 'T');
    }

    getRpnColor(rpn: number) {
        let fmeType = this.domain.getFmeType();
        if (fmeType && fmeType.riskPriorityExtrThres && fmeType.riskPriorityHighThres && fmeType.riskPriorityMedThres
                && fmeType.riskPriorityExtrColor && fmeType.riskPriorityHighColor
                && fmeType.riskPriorityMedColor && fmeType.riskPriorityLowColor) {
            if (rpn >= fmeType.riskPriorityExtrThres) {
                return fmeType.riskPriorityExtrColor;
            } else if (rpn >= fmeType.riskPriorityHighThres && rpn < fmeType.riskPriorityExtrThres) {
                return fmeType.riskPriorityHighColor;
            } else if (rpn >= fmeType.riskPriorityMedThres && rpn < fmeType.riskPriorityHighThres) {
                return fmeType.riskPriorityMedColor;
            } else if (rpn < fmeType.riskPriorityMedThres) {
                return fmeType.riskPriorityLowColor;
            } else {
                return '#00ff00';
            }
        } else {
            return '#00ff00';
        }
    }

    findLastSequenceNumber() {
        let sequences = [];
        this.fmeTaskPlanGridData.forEach(element => {
            sequences.push(element.taskSequence);
        });
        return sequences.length > 0 ? Math.max.apply(null, sequences) : 0;
    }

    getSelectedRow(): FmeTaskPlanDTO {
        let row: FmeTaskPlanDTO = this.fmeTaskPlanGridComponent.getGridInstance().getSelectedRowsData()[0];
        return row;
    }

    navBackToFmeProcessing() {
        this.navigate(['/app/failuremodeeffects/fmeprocessing']);
    }

    loadFmeTaskPlanGrid() {
        let params: FmeTaskPlanListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "fmesn":        this.fmeRecord.fmesn
        };
        return firstValueFrom(this.fmeTaskPlanService.getFmeTaskPlanList(params)).then(data => {
            $log.info( 'Received: ', data );
            if (data.fmeTaskPlanList && data.fmeTaskPlanList.length > 0) {
                const recordsWithCA = data.fmeTaskPlanList.filter(tp => tp.canumber);
            }

            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // PFMEA: Sort by Operation (asc), Step (asc), taskSequence (asc)
                // Non-PFMEA: Sort by Item (asc), taskSequence (asc)
                const isPFMEA = this.domain.getFmeType()?.fmeStyle === 'PFMEA';
                let newFmeTaskPlanGridData;
                if (isPFMEA) {
                    newFmeTaskPlanGridData = lodash.orderBy(data.fmeTaskPlanList, [
                        (row) => {
                            const val = row.operation || '';
                            const num = Number(val);
                            return isNaN(num) ? val : num;
                        },
                        (row) => {
                            const val = row.step || '';
                            const num = Number(val);
                            return isNaN(num) ? val : num;
                        },
                        'taskSequence'
                    ], ['asc', 'asc', 'asc']);
                } else {
                    newFmeTaskPlanGridData = lodash.orderBy(data.fmeTaskPlanList, [
                        (row) => {
                            const val = row.item || '';
                            const num = Number(val);
                            return isNaN(num) ? val : num;
                        },
                        'taskSequence'
                    ], ['asc', 'asc']);
                }

                newFmeTaskPlanGridData.forEach(taskPlan => this.formatTaskPlanStringToDate(taskPlan));
                newFmeTaskPlanGridData.forEach(row => this.updateRpn(row));
                newFmeTaskPlanGridData.forEach(row => this.updateReEvalRpn(row));

                this.normalizeDateFields(newFmeTaskPlanGridData);

                // Ensure operation and step fields exist for all rows
                newFmeTaskPlanGridData.forEach(row => {
                    if (row.operation === undefined) {
                        row.operation = null;
                    }
                    if (row.step === undefined) {
                        row.step = null;
                    }
                });

                this.fmeTaskPlanGridData = [...newFmeTaskPlanGridData];
                this.assignSpanGroupIds(); // Assign group IDs for efficient propagation
                this.originalFmeTaskPlanGridData = lodash.cloneDeep(newFmeTaskPlanGridData);

                if (this.fmeRecord.taskPlanComplete === 'T') {
                    this.completeAllCheckbox = true;
                    this.headerCompletedBy = this.fmeRecord.taskPlanCompletedBy || null;
                    this.headerDateCompleted = this.fmeRecord.taskPlanDateCompleted
                        ? dateToFrmtDateDetailed(new Date(this.fmeRecord.taskPlanDateCompleted))
                        : null;
                    this.applyEditableLogicToColumns(this.fmeTaskPlanGridConfig.columns);
                } else {
                    this.completeAllCheckbox = false;
                    this.headerCompletedBy = null;
                    this.headerDateCompleted = null;
                }

                // Refresh grid to apply rowDrag state based on completion status
                setTimeout(() => {
                    const gridApi = this.fmeTaskPlanGridComponent?.getGridInstance()?.api;
                    if (gridApi) {
                        gridApi.redrawRows();  // Re-evaluate rowDrag function
                    }
                }, 100);

                const gridRecordsWithCA = this.fmeTaskPlanGridData.filter(tp => tp.canumber);
                // this.updateGridHeight();

                this.fmeTaskPlanListBeforeSendingEmail = lodash.cloneDeep(this.fmeTaskPlanGridData);

                this.evaluateCompleteReopenButtonState();

                // Update export filename to match current FME record
                if (this.fmeTaskPlanGridConfig.export) {
                    this.fmeTaskPlanGridConfig.export.fileName = `FME${this.fmeRecord.fmenumber || this.fmeRecord.fmesn || ''}`;
                }
            }
        });
    }

    // updateGridHeight() {
    //     const rowCount = this.fmeTaskPlanGridData.length;
    //     const rowHeight = 30;
    //     const headerHeight = 150;
    //     const footerHeight = 100;

    //     const calculatedHeight = headerHeight + (rowCount * rowHeight) + footerHeight;
         
    //     const minHeight = 400;
    //     const maxHeight = 2000;
    //     this.fmeTaskPlanGridConfig.height = Math.min(Math.max(calculatedHeight, minHeight), maxHeight);
    // }

    openPersonApprovalGroupModal(index: number) {
        if (this.completeAllCheckbox) {
            return;
        }

        this.loginIdFindFormClickIndex = index;

        // Capture selected row indices (same logic as other find forms)
        const gridApi = this.fmeTaskPlanGridComponent?.getGridInstance()?.api;
        if (gridApi) {
            const selectedNodes = gridApi.getSelectedNodes();
            this.selectedRowIndicesBeforeEdit = new Set(
                selectedNodes
                    .map((node) => node.rowIndex)
                    .filter((idx): idx is number => idx !== null && idx !== undefined)
            );
        }

        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.domain.getFmeRecord().fmeSupplier, this.domain.getFmeRecord().siteCode, true, true, true);
        this.reassignFindForm.loadComponent().then((element) => {
            element.showPersonApprovalFindForm(false, supplierRestObj);
        });
    }

    approvalGroupFindFormGridClickOK(rows: AssigneeRecordDataDTO[]) {
        if (rows && rows[0] && this.loginIdFindFormClickIndex >= 0) {
            const newValue = rows[0].apprGrp || rows[0].description || rows[0].loginId;
            this.fmeTaskPlanGridData[this.loginIdFindFormClickIndex] = {
                ...this.fmeTaskPlanGridData[this.loginIdFindFormClickIndex],
                assignTo: newValue
            };

            // Clear the selection state after use
            this.selectedRowIndicesBeforeEdit = new Set();

            // Create NEW array reference to trigger Angular change detection
            this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];

            this.isModified = true;
            this.dataModified();
        }
    }

    openDetectionControlFindForm(rowIndex: number) {
        if (this.completeAllCheckbox) {
            return;
        }

        this.rowIndexForFindForm = rowIndex;
        this.detectionControlFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    detectionControlFindFormGridClickOK(data: FmeDetectionControl[]) {
        if (data && data.length > 0 && this.rowIndexForFindForm >= 0) {
            const newValue = data[0].detectionControl;

            // Detection Control has NO spanning - only update the single cell
            this.fmeTaskPlanGridData[this.rowIndexForFindForm] = {
                ...this.fmeTaskPlanGridData[this.rowIndexForFindForm],
                detectionControl: newValue
            };

            // Create NEW array reference to trigger Angular change detection
            this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];

            this.isModified = true;
            // Enable Save/Cancel buttons and acquire lock
            this.dataModified();
        }
    }

    openPreventionControlFindForm(rowIndex: number) {
        if (this.completeAllCheckbox) {
            return;
        }

        this.rowIndexForFindForm = rowIndex;

        // Capture selected row indices (same logic as onCellEditingStarted)
        const gridApi = this.fmeTaskPlanGridComponent?.getGridInstance()?.api;
        if (gridApi) {
            const selectedNodes = gridApi.getSelectedNodes();
            this.selectedRowIndicesBeforeEdit = new Set(
                selectedNodes
                    .map((node) => node.rowIndex)
                    .filter((idx): idx is number => idx !== null && idx !== undefined)
            );
        }

        this.preventionControlFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    preventionControlFindFormGridClickOK(data: FmePreventionControl[]) {
        if (data && data.length > 0 && this.rowIndexForFindForm >= 0) {
            const newValue = data[0].preventionControl;
            const editedRow = this.fmeTaskPlanGridData[this.rowIndexForFindForm];
            const oldValue = editedRow.preventionControl;

            // Apply selection-aware spanning logic
            const updatedIndices: number[] = [];
            this.fmeTaskPlanGridData = this.fmeTaskPlanGridData.map((row, index) => {
                // Check if there are selected rows
                if (this.selectedRowIndicesBeforeEdit && this.selectedRowIndicesBeforeEdit.size > 0) {
                    // If selected rows exist, ONLY update selected rows that match causes and old value
                    if (
                        row.causes === editedRow.causes &&
                        row.preventionControl === oldValue &&
                        this.selectedRowIndicesBeforeEdit.has(index)
                    ) {
                        updatedIndices.push(index);
                        return { ...row, preventionControl: newValue };
                    }
                } else {
                    if (
                        row.causes === editedRow.causes &&
                        row.preventionControl === oldValue
                    ) {
                        updatedIndices.push(index);
                        return { ...row, preventionControl: newValue };
                    }
                }
                return row;
            });

            // Clear the selection state after use
            this.selectedRowIndicesBeforeEdit = new Set();

            // Create NEW array reference to trigger Angular change detection
            this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];
            this.isModified = true;
            // Enable Save/Cancel buttons and acquire lock
            this.dataModified();
        }
    }

    openFailureModeFindForm(rowIndex: number) {
        if (this.completeAllCheckbox) {
            return;
        }

        this.rowIndexForFindForm = rowIndex;

        // Capture selected row indices (same logic as onCellEditingStarted)
        const gridApi = this.fmeTaskPlanGridComponent?.getGridInstance()?.api;
        if (gridApi) {
            const selectedNodes = gridApi.getSelectedNodes();
            this.selectedRowIndicesBeforeEdit = new Set(
                selectedNodes
                    .map((node) => node.rowIndex)
                    .filter((idx): idx is number => idx !== null && idx !== undefined)
            );
        }

        this.failureModeFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    failureModeFindFormGridClickOK(data: FailureModeFindFormEvent) {
        if (data && data.length > 0 && this.rowIndexForFindForm >= 0) {
            const newValue = data[0].failureMode;
            const editedRow = this.fmeTaskPlanGridData[this.rowIndexForFindForm];
            const oldValue = editedRow.failureMode;

            const updatedIndices: number[] = [];
            this.fmeTaskPlanGridData = this.fmeTaskPlanGridData.map((row, index) => {
                // Check if there are selected rows
                if (this.selectedRowIndicesBeforeEdit && this.selectedRowIndicesBeforeEdit.size > 0) {
                    // If selected rows exist, ONLY update selected rows
                    if (this.selectedRowIndicesBeforeEdit.has(index)) {
                        updatedIndices.push(index);
                        return { ...row, failureMode: newValue };
                    }
                } else {
                    // If no selection, update all rows in the same operation group with the same old value (merged span)
                    if (
                        row.operationGroupId === editedRow.operationGroupId &&
                        row.failureMode === oldValue
                    ) {
                        updatedIndices.push(index);
                        return { ...row, failureMode: newValue };
                    }
                }
                return row;
            });

            // Clear the selection state after use
            this.selectedRowIndicesBeforeEdit = new Set();

            // Create NEW array reference to trigger Angular change detection
            this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];

            this.isModified = true;
            // Enable Save/Cancel buttons and acquire lock
            this.dataModified();
        }
    }

    validateDateActionDue () {
        return new Promise((resolve, reject) => {
            let fmeType = this.domain.getFmeType();
            if (fmeType && fmeType.reqTaskActionDueDate == 'T') {
                let taskPlans = this.fmeTaskPlanGridData.filter(item => item.assignTo && !item.dateActionDue);
                if (taskPlans.length > 0) {
                    let itemString = taskPlans.map(item => item.item || `${item.taskSequence}`).join(', ');
                    this.messageDialogBoxService.show(this.getVariMessage('AN_ACTION_DUE_DATE_IS_REQUIRED_FOR_ITEM').replace('%1%', itemString), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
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

    clearEscalation(taskPlan: FmeTaskPlanDTO) {
        taskPlan.nextEscDate = null;
        taskPlan.lastEscLoginid = null;
        taskPlan.escsn = null;
        this.isModified = true;
    }

    taskPlanDrilldownAssignedTo(drilldownValue: string): void {
        this.viewInfoDrilldown(drilldownValue, this.lang().ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
    }

    onKeyPressValueChanged(options, event): void {
        this.lockFmeRecord(this.fmeRecord.fmesn);
        options.setValue(event.value);
        this.isModified = true;
    }

    deleteDisable(): boolean {
        return TaskPlanUtil.isDeleteDisabledForSingle(this.fmeTaskPlanGridComponent, this.isScreenViewOnly || this.fmeRecord?.fmeStatus != 'WP', (row) => this.isTaskCompleted(row));
    }

    isTaskEditable(row: FmeTaskPlanDTO): boolean {
        return TaskPlanUtil.isTaskEditable(row, !this.isScreenReadOnly(), (row) => this.isTaskCompleted(row));
    }

    isAssignToEditable(row: FmeTaskPlanDTO): boolean {
        if (this.completeAllCheckbox) {
            return false;
        }
        const fmeType = this.domain.getFmeType();
        if (fmeType && fmeType.reqTaskActionDueDate === 'T' && !row.dateActionDue) {
            return false;
        }
        return true;
    }

    isTaskCompleted(row: FmeTaskPlanDTO): boolean {
        return row?.taskComplete === 'T';
    }

    evaluateCompleteReopenButtonState(): void {
        let shouldRestrict = false;

        // Check if user has permission
        if (this.domain.fmeData.fmeType.restrictTaskCompletion === 'T' &&
            (this.userData.loginId !== this.fmeRecord.fmeWhoResp)) {
            shouldRestrict = true;
        }

        // Check if there are no grid records OR if any task is incomplete
        if (!this.fmeTaskPlanGridData || this.fmeTaskPlanGridData.length === 0) {
            // No grid records exist - disable button
            shouldRestrict = true;
        } else {
            // Check if ALL tasks are complete
            const hasIncompleteTask = this.fmeTaskPlanGridData.some(
                row => row.taskComplete !== 'T'
            );

            if (hasIncompleteTask) {
                // One or more tasks are incomplete - disable button
                shouldRestrict = true;
            }
        }

        this.isTaskPlanRestrictToClose = shouldRestrict;
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.isModified) {
                    this.showWarningMessage("PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING");
                    return false;
                }
                if (this.fmeRecord && this.fmeRecord.fmesn > 0) {
                    this.unlockFme(this.fmeRecord.fmesn);
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
    override unlockFme(lockSn: number, cleanup?: boolean) {
        if (this.isReopening) {
            return;
        }
        super.unlockFme(lockSn, cleanup);
    }

    onCellEditingStarted(event: any) {
        // Get the grid API to access selected nodes
        const gridApi = event.api || this.fmeTaskPlanGridComponent?.getGridInstance()?._gridApi;
        if (!gridApi) {
            return;
        }
        const selectedNodes = gridApi.getSelectedNodes();

        // Capture the field being edited
        this.editedField = event.colDef.field;
        const actualEditedRowIndex = selectedNodes.length > 0
            ? selectedNodes[0].rowIndex ?? event.node.rowIndex
            : event.node.rowIndex;

        // Validate Operation and Step before allowing editing of other fields (PFMEA only)
        const fmeType = this.domain.getFmeType();
        if (fmeType && fmeType.fmeStyle === 'PFMEA' && event.data && !this.isShowingValidationMessage) {
            // Skip validation for operation and step fields themselves
            if (this.editedField !== 'operation' && this.editedField !== 'step') {
                const currentRowData = actualEditedRowIndex >= 0 && actualEditedRowIndex < this.fmeTaskPlanGridData.length
                    ? this.fmeTaskPlanGridData[actualEditedRowIndex]
                    : event.data;

                // Check if Operation is missing
                if (!currentRowData.operation || currentRowData.operation.trim() === '') {
                    this.isShowingValidationMessage = true;
                    this.showMessageBox(this.lang().OPERATION_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            this.focusCellByTaskPlan("operation", currentRowData);
                            setTimeout(() => {
                                this.isShowingValidationMessage = false;
                            }, 200);
                        }, 100);
                    });
                    gridApi.stopEditing(true);
                    return;
                }

                // Check if Step is missing
                if (!currentRowData.step || currentRowData.step.trim() === '') {
                    this.isShowingValidationMessage = true;
                    this.showMessageBox(this.lang().STEP_REQUIRED, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            this.focusCellByTaskPlan("step", currentRowData);
                            setTimeout(() => {
                                this.isShowingValidationMessage = false;
                            }, 200);
                        }, 100);
                    });
                    gridApi.stopEditing(true);
                    return;
                }
            }
        }

        // Capture the OLD value from the actual edited row BEFORE any modification
        if (actualEditedRowIndex >= 0 && actualEditedRowIndex < this.fmeTaskPlanGridData.length) {
            this.oldValueBeforeEdit = (this.fmeTaskPlanGridData[actualEditedRowIndex] as any)[this.editedField];
        }

        this.selectedRowIndicesBeforeEdit = new Set(
            selectedNodes
                .map((node) => node.rowIndex)
                .filter((idx): idx is number => idx !== null && idx !== undefined)
        );

        this.lastEditedRowIndex = event.node.rowIndex ?? -1;
        this.dataModified();
        this.isModified = true;
    }

    /**
     * Validate the Assign To cell
     *   - Date Action Due must be set first when FME Type requires it
     *   - The Login ID / Approval Group must exist and be active per the server
     * On any failure, the cell is reverted to its previous value and re-focused.
     */
    handleAssignToCellValueChanged(event: any) {
        const rowData = event.data;
        const rowNode = event.node;
        const rowIndex = rowNode?.rowIndex ?? this.fmeTaskPlanGridData.indexOf(rowData);
        const oldValue = event.oldValue;
        const newValue = event.newValue;
        const gridApi = event.api || this.fmeTaskPlanGridComponent?.getGridInstance()?.api;

        const revert = () => {
            rowData.assignTo = oldValue ?? null;
            gridApi?.refreshCells({ rowNodes: [rowNode], columns: ['assignTo'], force: true });
        };

        const refocus = (field: string) => {
            setTimeout(() => {
                if (gridApi && rowIndex >= 0) {
                    gridApi.setFocusedCell(rowIndex, field);
                    gridApi.startEditingCell({ rowIndex, colKey: field });
                }
            }, 100);
        };

        const commit = () => {
            if (!isNullOrEmpty(oldValue)) {
                this.clearEscalation(rowData);
            }
            this.isModified = true;
            this.lockFmeRecord(this.fmeRecord.fmesn);
        };

        if (newValue === oldValue) {
            return;
        }

        // Date Action Due is required first when FME Type opts into it
        const fmeType = this.domain.getFmeType();
        if (fmeType?.reqTaskActionDueDate === 'T'
            && isNullOrEmpty(rowData.dateActionDue) && !isNullOrEmpty(newValue)) {
            revert();
            this.showMessageBox('INVALID_DATE_ACTION_DUE', this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => refocus('dateActionDue'));
            return;
        }

        if (isNullOrEmpty(newValue)) {
            commit();
            return;
        }

        const params: NcBaseDTO = {
            loginId: newValue,
            businessUnit: this.userData.businessUnit
        };
        this.tipSharedService.angularDataService.validateAssignToData(params).subscribe({
            next: (data) => {
                if (data?.message) {
                    revert();
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(() => refocus('assignTo'));
                } else {
                    commit();
                }
            },
            error: () => revert()
        });
    }

    onCellValueChanged(event: any) {
        const changedField = event.colDef.field;
        const newValue = event.newValue;
        const oldValue = event.oldValue;

        if (changedField === 'assignTo') {
            this.handleAssignToCellValueChanged(event);
            return;
        }

        // Handle Date Extended changes - mark for validation
        if (changedField === 'dateExtended') {
            // If Date Extended is being cleared, also clear Reason Date Extended
            if (newValue === null || newValue === undefined || newValue === '') {
                event.data.reasonDateExtended = '';
                event.data.isDateExtendedUpdated = false;
            } else {
                event.data.isDateExtendedUpdated = true;
            }
            this.isModified = true;
            this.lockFmeRecord(this.fmeRecord.fmesn);
        }

        // Handle Date Action Due changes - clear assignTo if required
        if (changedField === 'dateActionDue') {
            const fmeType = this.domain.getFmeType();
            // If dateActionDue is being cleared and reqTaskActionDueDate is enabled, clear assignTo and escalation
            if (fmeType && fmeType.reqTaskActionDueDate === 'T' &&
                (newValue === null || newValue === undefined || newValue === '')) {
                event.data.assignTo = null;
                this.clearEscalation(event.data);
                // Refresh the assignTo cell to reflect the cleared value
                setTimeout(() => {
                    this.fmeTaskPlanGridComponent.getGridInstance().api.refreshCells({
                        rowNodes: [event.node],
                        columns: ['assignTo'],
                        force: true
                    });
                }, 0);
            }
        }

        const getActualValue = (value: any) => {
            if (typeof value === 'string' && value.includes('###')) {
                const parts = value.split('###');
                return parts.length > 1 ? parts[1] : value;
            }
            return value;
        };

        let actualNewValue = getActualValue(newValue);
        let actualOldValue = getActualValue(oldValue);

        // Use the captured old value if available (more reliable than event.oldValue)
        if (changedField === this.editedField && this.oldValueBeforeEdit !== null) {
            actualOldValue = this.oldValueBeforeEdit;
        }

        // Define propagation rules for different field types
        const propagationRules: { [key: string]: (row: any) => boolean } = {
            operation: this.createStepGroupPropagationRule('operation', event, actualOldValue),
            step: this.createOperationGroupPropagationRule('step', event, actualOldValue),
            preventionControl: this.createCauseBasedPropagationRule('preventionControl', event, actualOldValue),
            item: this.createOperationGroupPropagationRule('item', event, actualOldValue),
            functions: this.createOperationGroupPropagationRule('functions', event, actualOldValue),
            requirements: this.createOperationGroupPropagationRule('requirements', event, actualOldValue),
            failureMode: (row) => {
                const currentRowIndex = this.fmeTaskPlanGridData.indexOf(row);
                // If multi-row selection is active, only update selected rows
                if (this.selectedRowIndicesBeforeEdit?.size > 0) {
                    return this.selectedRowIndicesBeforeEdit.has(currentRowIndex);
                }
                // If no selection, update all rows in the same operation group with the same old value (merged span)
                const oldVal = actualOldValue ?? '';
                const rowVal = (row as any).failureMode ?? '';
                return row.operationGroupId === event.data.operationGroupId && rowVal === oldVal;
            },
            effects: this.createOperationGroupPropagationRule('effects', event, actualOldValue),
            klass: this.createOperationGroupPropagationRule('klass', event, actualOldValue),
            causes: this.createOperationGroupPropagationRule('causes', event, actualOldValue),
            severity: (row) => {
                if (this.selectedRowIndicesBeforeEdit?.size > 0) {
                    return this.selectedRowIndicesBeforeEdit.has(this.fmeTaskPlanGridData.indexOf(row));
                }
                return row.effectsGroupId === event.data.effectsGroupId &&
                       row.operationGroupId === event.data.operationGroupId;
            },
            occurrence: (row) => {
                if (this.selectedRowIndicesBeforeEdit?.size > 0) {
                    return this.selectedRowIndicesBeforeEdit.has(this.fmeTaskPlanGridData.indexOf(row));
                }
                return row.causesGroupId === event.data.causesGroupId &&
                       row.operationGroupId === event.data.operationGroupId;
            },
            reEvalSeverity: (row) => {
                if (this.selectedRowIndicesBeforeEdit?.size > 0) {
                    return this.selectedRowIndicesBeforeEdit.has(this.fmeTaskPlanGridData.indexOf(row));
                }
                return row.effectsGroupId === event.data.effectsGroupId &&
                       row.operationGroupId === event.data.operationGroupId;
            },
            reEvalOccurrence: (row) => {
                if (this.selectedRowIndicesBeforeEdit?.size > 0) {
                    return this.selectedRowIndicesBeforeEdit.has(this.fmeTaskPlanGridData.indexOf(row));
                }
                return row.causesGroupId === event.data.causesGroupId &&
                       row.operationGroupId === event.data.operationGroupId;
            },
        };

        if (changedField === 'detection' || changedField === 'reEvalDetection') {
            // Update CA Required for affected rows when detection changes
            if (changedField === 'detection') {
                this.updateCaRequiredForDetectionChange(event.data);
            }

            this.fmeTaskPlanGridComponent.getGridInstance().api.refreshCells({
                columns: ['rpn', 'detection', 'reEvalRpn', 'reEvalDetection', 'caRequired'],
                force: true,
            });
        } else if (propagationRules[changedField]) {
            // Save current scroll position
            const viewport = document.querySelector('.ag-body-viewport');
            const scrollTop = viewport?.scrollTop || 0;


            const updatedIndices: number[] = [];

            this.fmeTaskPlanGridData = this.fmeTaskPlanGridData.map((row, index) => {
                if (propagationRules[changedField](row)) {
                    updatedIndices.push(index);
                    return { ...row, [changedField]: actualNewValue };
                }
                return row;
            });

            this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];

            if (changedField === 'effects' || changedField === 'causes') {
                this.assignSpanGroupIds();
            }

            if (changedField === 'dateActionDue' || changedField === 'dateExtended') {
                this.normalizeDateFields(this.fmeTaskPlanGridData, changedField as 'dateActionDue' | 'dateExtended');
            }

            // If Date Extended was cleared, also clear Reason Date Extended for all affected rows
            if (changedField === 'dateExtended' && (actualNewValue === null || actualNewValue === undefined || actualNewValue === '')) {
                this.fmeTaskPlanGridData = this.fmeTaskPlanGridData.map((row, index) => {
                    if (updatedIndices.includes(index)) {
                        return {
                            ...row,
                            reasonDateExtended: '',
                            isDateExtendedUpdated: false
                        };
                    }
                    return row;
                });
                setTimeout(() => {
                    this.fmeTaskPlanGridComponent.getGridInstance().api.refreshCells({
                        columns: ['reasonDateExtended'],
                        force: true,
                    });
                }, 0);
            }

            // Update CA Required for affected rows when severity or occurrence changes
            if (changedField === 'severity') {
                this.updateCaRequiredForSeverityChange(event.data);
                // Refresh RPN and CA Required columns
                setTimeout(() => {
                    this.fmeTaskPlanGridComponent.getGridInstance().api.refreshCells({
                        columns: ['rpn', 'caRequired'],
                        force: true,
                    });
                }, 0);
            } else if (changedField === 'occurrence') {
                this.updateCaRequiredForOccurrenceChange(event.data);
                setTimeout(() => {
                    this.fmeTaskPlanGridComponent.getGridInstance().api.refreshCells({
                        columns: ['rpn', 'caRequired'],
                        force: true,
                    });
                }, 0);
            }

            setTimeout(() => {
                if (viewport) {
                    viewport.scrollTop = scrollTop;
                }
            }, 0);

        }

        this.isModified = true;
        this.lockFmeRecord(this.fmeRecord.fmesn);
    }

    /**
     * Helper function to create step-group selection-aware propagation rule
     * For columns that span based on item/step: item, functions, requirements, failureMode, effects, causes
     */
    private createStepGroupPropagationRule(field: string, event: any, actualOldValue: any) {
        return (row: any) => {

            const actualEditedRow = this.lastEditedRowIndex >= 0
                ? this.fmeTaskPlanGridData[this.lastEditedRowIndex]
                : event.data;

            // Check for selected rows (captured BEFORE edit started in onCellEditingStarted)
            if (this.selectedRowIndicesBeforeEdit && this.selectedRowIndicesBeforeEdit.size > 0) {
                // Get the current row's index in fmeTaskPlanGridData
                const currentRowIndex = this.fmeTaskPlanGridData.indexOf(row);

                // If there are selected rows, ONLY update those selected rows
                // that match the step, field, and old value
                if (
                    row.item === actualEditedRow.item &&
                    (row as any)[field] === actualOldValue &&
                    this.selectedRowIndicesBeforeEdit.has(currentRowIndex)
                ) {
                    return true;
                }
                return false;
            }

            // No selection: use normal contiguous propagation
            // Only propagate to rows with same step and same field value
            if (
                row.item !== actualEditedRow.item ||
                (row as any)[field] !== actualOldValue
            ) {
                return false;
            }

            const changedRowIndex = this.fmeTaskPlanGridData.indexOf(actualEditedRow);
            const currentRowIndex = this.fmeTaskPlanGridData.indexOf(row);

            return this.areRowsInSameContiguousGroup(
                changedRowIndex,
                currentRowIndex,
                field,
                actualEditedRow.item,
                actualOldValue
            );
        };
    }

    /**
     * Helper function to create operation-group-based propagation rule
     * For fields that span within the same operation/item boundary (step, functions, requirements, item)
     */
    private createOperationGroupPropagationRule(field: string, event: any, actualOldValue: any) {
        return (row: any) => {
            // If multi-row selection is active, only update selected rows
            if (this.selectedRowIndicesBeforeEdit?.size > 0) {
                return this.selectedRowIndicesBeforeEdit.has(this.fmeTaskPlanGridData.indexOf(row));
            }
            // If no selection, always update the edited row itself
            if (row === event.data) {
                return true;
            }
            // Otherwise check if row matches propagation criteria
            const oldVal = actualOldValue ?? '';
            const rowVal = (row as any)[field] ?? '';
            return row.operationGroupId === event.data.operationGroupId && rowVal === oldVal;
        };
    }

    /**
     * Helper function to create cause-based selection-aware propagation rule
     * For preventionControl which spans by causes (not by step/item)
     */
    private createCauseBasedPropagationRule(field: string, event: any, actualOldValue: any) {
        return (row: any) => {
            // Use the captured edit row index
            const actualEditedRow = this.lastEditedRowIndex >= 0
                ? this.fmeTaskPlanGridData[this.lastEditedRowIndex]
                : event.data;

            if (this.selectedRowIndicesBeforeEdit && this.selectedRowIndicesBeforeEdit.size > 0) {
                // Get the current row's index in fmeTaskPlanGridData
                const currentRowIndex = this.fmeTaskPlanGridData.indexOf(row);
                const rowValue = (row as any)[field] ?? '';
                const oldValue = actualOldValue ?? '';
                const matches = (
                    row.causes === actualEditedRow.causes &&
                    rowValue === oldValue &&
                    this.selectedRowIndicesBeforeEdit.has(currentRowIndex)
                );
                return matches;
            }

            const rowValue = (row as any)[field] ?? '';
            const oldValue = actualOldValue ?? '';
            const currentRowIndex = this.fmeTaskPlanGridData.indexOf(row);
            const matches = (
                row.causes === actualEditedRow.causes &&
                rowValue === oldValue
            );
            return matches;
        };
    }

    private assignSpanGroupIds() {
        const isPFMEA = this.domain.getFmeType()?.fmeStyle === 'PFMEA';
        let operationGroupId = 0;
        let effectsGroupId = 0;
        let causesGroupId = 0;
        let prevOperation = null;
        let prevItem = null;
        let prevEffects = null;
        let prevCauses = null;

        this.fmeTaskPlanGridData.forEach(row => {
            // Assign operation/item group ID for step spanning
            if (isPFMEA) {
                if (row.operation !== prevOperation) {
                    operationGroupId++;
                    prevOperation = row.operation;
                }
            } else {
                if (row.item !== prevItem) {
                    operationGroupId++;
                    prevItem = row.item;
                }
            }
            row.operationGroupId = operationGroupId;

            if (row.effects !== prevEffects) {
                effectsGroupId++;
                prevEffects = row.effects;
            }
            row.effectsGroupId = effectsGroupId;

            if (row.causes !== prevCauses) {
                causesGroupId++;
                prevCauses = row.causes;
            }
            row.causesGroupId = causesGroupId;
        });
    }

    /**
     * Helper function to check if two rows are in the same contiguous group
     * A contiguous group means all rows between them have the same step (item) and same field value
     */
    private areRowsInSameContiguousGroup(
        rowIndex1: number,
        rowIndex2: number,
        field: string,
        stepValue: string,
        fieldValue: any
    ): boolean {
        if (rowIndex1 === rowIndex2) return true;

        const startIndex = Math.min(rowIndex1, rowIndex2);
        const endIndex = Math.max(rowIndex1, rowIndex2);

        for (let i = startIndex; i <= endIndex; i++) {
            const row = this.fmeTaskPlanGridData[i];
            if (!row) return false;
            if (row.item !== stepValue) return false;
            if ((row as any)[field] !== fieldValue) return false;
        }

        return true;
    }

    onRowDragEnd(event: any) {

        const gridApi = this.fmeTaskPlanGridComponent?.getGridInstance()?.api;
        if (!gridApi) {
            return;
        }

        const newRowData: any[] = [];
        gridApi.forEachNodeAfterFilterAndSort((node) => {
            if (node.data) {
                newRowData.push(node.data);
            }
        });

        this.fmeTaskPlanGridData = newRowData;

        this.fmeTaskPlanGridData.forEach((task, index) => {
            task.taskSequence = index + 1;
        });

        this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];
        this.assignSpanGroupIds();

        this.dataModified();
        this.isModified = true;
    }

    calculateGroupRPN(currentRowData: any): number {
        if (!currentRowData) return 0;

        const allCurrentData = this.fmeTaskPlanGridData;
        if (!allCurrentData || allCurrentData.length === 0) return 0;

        const step = currentRowData.item;
        const processFunction = currentRowData.functions;
        const potentialFailureMode = currentRowData.failureMode;
        const potentialEffect = currentRowData.effects;
        const potentialCause = currentRowData.causes;

        // Step 1: Find highest Severity for the Potential Failure Mode group
        // Must match: same step, same process function, same failure mode
        const sameFailureModeRows = allCurrentData.filter(
            (row) =>
                row.item === step &&
                row.functions === processFunction &&
                row.failureMode === potentialFailureMode
        );
        if (sameFailureModeRows.length === 0) return 0;

        const severityValues = sameFailureModeRows.map(
            (row) => Number(row.severity) || 1
        );
        const maxSeverityFromFailureMode = Math.max(...severityValues);

        // Step 2: Find highest Occurrence for the Potential Cause group
        // Must match: same step, same process function, same failure mode, same effect, same cause
        const sameCauseRows = allCurrentData.filter(
            (row) =>
                row.item === step &&
                row.functions === processFunction &&
                row.failureMode === potentialFailureMode &&
                row.effects === potentialEffect &&
                row.causes === potentialCause
        );
        if (sameCauseRows.length === 0) return 0;

        const occurrenceValues = sameCauseRows.map(
            (row) => Number(row.occurrence) || 1
        );
        const maxOccurrenceFromCause = Math.max(...occurrenceValues);

        // Step 3: Find lowest Detection for rows with the same occurrence value
        // Must match: same step, same process function, same failure mode, same cause, same occurrence
        const currentOccurrence = Number(currentRowData.occurrence) || 1;
        const sameCauseOccurrenceRows = allCurrentData.filter(
            (row) =>
                row.item === step &&
                row.functions === processFunction &&
                row.failureMode === potentialFailureMode &&
                row.causes === potentialCause &&
                Number(row.occurrence) === currentOccurrence
        );

        const detectionValues = sameCauseOccurrenceRows.map(
            (row) => Number(row.detection) || 1
        );
        const minDetectionFromCause = Math.min(...detectionValues);

        // Step 4: Calculate RPN = Max Severity × Max Occurrence × Min Detection
        const groupRPN =
            maxSeverityFromFailureMode *
            maxOccurrenceFromCause *
            minDetectionFromCause;

        return groupRPN;
    }

    /**
     * Calculate Re-Evaluation RPN for the current row using group-based logic
     * Same logic as calculateGroupRPN but uses reEvalSeverity, reEvalOccurrence, reEvalDetection
     */
    calculateGroupReEvalRPN(currentRowData: any): number {
        if (!currentRowData) return 0;

        const allCurrentData = this.fmeTaskPlanGridData;
        if (!allCurrentData || allCurrentData.length === 0) return 0;

        const step = currentRowData.item;
        const processFunction = currentRowData.functions;
        const potentialFailureMode = currentRowData.failureMode;
        const potentialEffect = currentRowData.effects;
        const potentialCause = currentRowData.causes;

        // Step 1: Find highest Re-Eval Severity for the Potential Failure Mode group
        const sameFailureModeRows = allCurrentData.filter(
            (row) =>
                row.item === step &&
                row.functions === processFunction &&
                row.failureMode === potentialFailureMode
        );
        if (sameFailureModeRows.length === 0) return 0;

        const severityValues = sameFailureModeRows.map(
            (row) => Number(row.reEvalSeverity) || 1
        );
        const maxSeverityFromFailureMode = Math.max(...severityValues);

        // Step 2: Find highest Re-Eval Occurrence for the Potential Cause group
        const sameCauseRows = allCurrentData.filter(
            (row) =>
                row.item === step &&
                row.functions === processFunction &&
                row.failureMode === potentialFailureMode &&
                row.effects === potentialEffect &&
                row.causes === potentialCause
        );
        if (sameCauseRows.length === 0) return 0;

        const occurrenceValues = sameCauseRows.map(
            (row) => Number(row.reEvalOccurrence) || 1
        );
        const maxOccurrenceFromCause = Math.max(...occurrenceValues);

        // Step 3: Find lowest Re-Eval Detection for rows with the same occurrence value
        const currentOccurrence = Number(currentRowData.reEvalOccurrence) || 1;
        const sameCauseOccurrenceRows = allCurrentData.filter(
            (row) =>
                row.item === step &&
                row.functions === processFunction &&
                row.failureMode === potentialFailureMode &&
                row.causes === potentialCause &&
                Number(row.reEvalOccurrence) === currentOccurrence
        );

        const detectionValues = sameCauseOccurrenceRows.map(
            (row) => Number(row.reEvalDetection) || 1
        );
        const minDetectionFromCause = Math.min(...detectionValues);

        // Step 4: Calculate Re-Eval RPN = Max Re-Eval Severity × Max Re-Eval Occurrence × Min Re-Eval Detection
        const groupReEvalRPN =
            maxSeverityFromFailureMode *
            maxOccurrenceFromCause *
            minDetectionFromCause;

        return groupReEvalRPN;
    }

    /**
     * Generic helper to check if severity field is maximum for failure mode group
     * Works for both 'severity' and 'reEvalSeverity' fields
     */
    isMaxSeverityForFailureModeGeneric(data: any, severityField: string = 'severity'): boolean {
        if (!data) return false;

        const allCurrentData = this.fmeTaskPlanGridData;
        if (!allCurrentData || allCurrentData.length === 0) return false;

        const step = data.item;
        const processFunction = data.functions;
        const failureMode = data.failureMode;

        // Must match: same step, same process function, same failure mode
        const sameFailureModeRows = allCurrentData.filter(
            (row) =>
                row.item === step &&
                row.functions === processFunction &&
                row.failureMode === failureMode
        );

        if (sameFailureModeRows.length === 0) return false;

        const maxSeverity = Math.max(
            ...sameFailureModeRows.map((row) => Number(row[severityField]) || 1)
        );
        return Number(data[severityField]) === maxSeverity;
    }

    isMaxSeverityForFailureMode(data: any): boolean {
        return this.isMaxSeverityForFailureModeGeneric(data, 'severity');
    }

    /**
     * Generic helper to check if occurrence field is maximum for cause group
     * Works for both 'occurrence' and 'reEvalOccurrence' fields
     */
    isMaxOccurrenceForCauseGeneric(data: any, occurrenceField: string = 'occurrence'): boolean {
        if (!data) return false;

        const allCurrentData = this.fmeTaskPlanGridData;
        if (!allCurrentData || allCurrentData.length === 0) return false;

        const step = data.item;
        const processFunction = data.functions;
        const failureMode = data.failureMode;
        const effect = data.effects;
        const cause = data.causes;

        // Must match: same step, same process function, same failure mode, same effect, same cause
        const sameCauseRows = allCurrentData.filter(
            (row) =>
                row.item === step &&
                row.functions === processFunction &&
                row.failureMode === failureMode &&
                row.effects === effect &&
                row.causes === cause
        );

        if (sameCauseRows.length === 0) return false;

        const maxOccurrence = Math.max(
            ...sameCauseRows.map((row) => Number(row[occurrenceField]) || 1)
        );
        return Number(data[occurrenceField]) === maxOccurrence;
    }

    isMaxOccurrenceForCause(data: any): boolean {
        return this.isMaxOccurrenceForCauseGeneric(data, 'occurrence');
    }

    /**
     * Generic helper to check if detection field is minimum for cause group
     * Works for both 'detection'/'occurrence' and 'reEvalDetection'/'reEvalOccurrence' fields
     */
    isMinDetectionForCauseGeneric(data: any, detectionField: string = 'detection', occurrenceField: string = 'occurrence'): boolean {
        if (!data) return false;

        const allCurrentData = this.fmeTaskPlanGridData;
        if (!allCurrentData || allCurrentData.length === 0) return false;

        const step = data.item;
        const processFunction = data.functions;
        const failureMode = data.failureMode;
        const cause = data.causes;

        // Filter by same occurrence value within the same cause group
        const currentOccurrence = Number(data[occurrenceField]) || 1;
        const sameCauseOccurrenceRows = allCurrentData.filter(
            (row) =>
                row.item === step &&
                row.functions === processFunction &&
                row.failureMode === failureMode &&
                row.causes === cause &&
                Number(row[occurrenceField]) === currentOccurrence
        );

        if (sameCauseOccurrenceRows.length === 0) return false;

        const minDetection = Math.min(
            ...sameCauseOccurrenceRows.map((row) => Number(row[detectionField]) || 1)
        );

        return Number(data[detectionField]) === minDetection;
    }

    isMinDetectionForCause(data: any): boolean {
        return this.isMinDetectionForCauseGeneric(data, 'detection', 'occurrence');
    }

    /**
     * Updates CA Required for all rows affected by a severity change
     * Affected rows: all rows in the same failure mode group (same item, functions, failureMode)
     */
    private updateCaRequiredForSeverityChange(changedRow: any): void {
        if (!changedRow) return;

        const step = changedRow.item;
        const processFunction = changedRow.functions;
        const failureMode = changedRow.failureMode;

        // Find all rows in the same failure mode group
        const affectedRows = this.fmeTaskPlanGridData.filter(
            (row) =>
                row.item === step &&
                row.functions === processFunction &&
                row.failureMode === failureMode
        );

        // Update CA Required for each affected row
        affectedRows.forEach(row => {
            this.updateCaRequiredBasedOnGroupRpn(row);
        });
    }

    /**
     * Updates CA Required for all rows affected by an occurrence change
     * Affected rows: all rows in the same cause group (same item, functions, failureMode, effects, causes)
     */
    private updateCaRequiredForOccurrenceChange(changedRow: any): void {
        if (!changedRow) return;

        const step = changedRow.item;
        const processFunction = changedRow.functions;
        const failureMode = changedRow.failureMode;
        const effect = changedRow.effects;
        const cause = changedRow.causes;

        // Find all rows in the same cause group
        const affectedRows = this.fmeTaskPlanGridData.filter(
            (row) =>
                row.item === step &&
                row.functions === processFunction &&
                row.failureMode === failureMode &&
                row.effects === effect &&
                row.causes === cause
        );

        // Update CA Required for each affected row
        affectedRows.forEach(row => {
            this.updateCaRequiredBasedOnGroupRpn(row);
        });
    }

    /**
     * Updates CA Required for all rows affected by a detection change
     * Affected rows: all rows in the same cause with same occurrence
     */
    private updateCaRequiredForDetectionChange(changedRow: any): void {
        if (!changedRow) return;

        const step = changedRow.item;
        const processFunction = changedRow.functions;
        const failureMode = changedRow.failureMode;
        const cause = changedRow.causes;
        const occurrence = Number(changedRow.occurrence) || 1;

        // Find all rows in the same cause with same occurrence value
        const affectedRows = this.fmeTaskPlanGridData.filter(
            (row) =>
                row.item === step &&
                row.functions === processFunction &&
                row.failureMode === failureMode &&
                row.causes === cause &&
                Number(row.occurrence) === occurrence
        );

        // Update CA Required for each affected row
        affectedRows.forEach(row => {
            this.updateCaRequiredBasedOnGroupRpn(row);
        });
    }
}
