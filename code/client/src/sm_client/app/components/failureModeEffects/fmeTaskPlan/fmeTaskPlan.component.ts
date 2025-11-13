'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { FailureModeEffectsCommonController } from "../failureModeEffectsCommon.controller";
import { FmeTaskPlanService } from "./fmeTaskPlan.service";
import { ExtendedFmeRecord, FailureModeEffectsDomain } from "../failureModeEffects.domain";
import { FailureModeEffectsService } from "../failureModeEffects.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { FmeTypeDomain } from "../fmeAdministration/moduleSetup/fmeType/fmeType.domain";
import { GridComponent, gridSaveEditData } from "../../tipBasicComponents/grid/grid.component";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../common/enums-angular";
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LinkedCaCreationParams, TipLinkedCaCreationPromptComponent } from '../../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { DetectionControlFindFormComponent } from '../../common/findFormAngular/detectionControlFindForm/detectionControlFindForm.component';
import { PreventionControlFindFormComponent } from '../../common/findFormAngular/preventionControlFindForm/preventionControlFindForm.component';
import { FailureModeFindFormComponent, FailureModeFindFormEvent } from '../../common/findFormAngular/failureModeFindForm/failureModeFindForm.component';
import { dateToFrmtDate, dateToFrmtDateDetailedCorrectHours, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { DetectionControlListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/detectionControlListRequestDTO.model';
import { PreventionControlListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/preventionControlListRequestDTO.model';
import { FailureModeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/failureModeListRequestDTO.model';
import { ReassigneeFindFormComponent } from '../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { FmeDetectionControl } from 'src/sm_client/app/common/dataservice/domain/fmeDetectionControl.model';
import { FmePreventionControl } from 'src/sm_client/app/common/dataservice/domain/fmePreventionControl.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { FmeTaskPlanListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTaskPlanListRequestDTO.model';
import { FmeFailureMode } from 'src/sm_client/app/common/dataservice/domain/fmeFailureMode.model';
import { FmeTaskPlanSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTaskPlanSaveRequestDTO.model';
import { FmeTaskPlanDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTaskPlanDTO.model';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { FmeTypeHist } from 'src/sm_client/app/common/dataservice/domain/fmeTypeHist.model';
import { FmeSaveMemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeSaveMemoRequestDTO.model';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { ReasonDateExtendedModalClosedEvent, TipTaskPlanCommonComponent } from '../../tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.component';
import TaskPlanUtil from 'src/sm_client/app/utils/taskPlan.util';
import { TipAgGridComponent } from '../../tipBasicComponents/ag-grid/tip-ag-grid.component';
import { TipAgGridConfig } from '../../tipBasicComponents/ag-grid/tip-ag-grid.types';
import { TipAgGridHelper } from '../../tipBasicComponents/ag-grid/tip-ag-grid-helper.util';

@Component({
    selector: 'fme-task-plan',
    templateUrl: './fmeTaskPlan.html',
    styleUrls: ['./fmeTaskPlan.css']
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

    fmeTaskPlanGridConfig: TipAgGridConfig<FmeTaskPlanDTO>;
    fmeTaskPlanGridData:  FmeTaskPlanDTO[];
    fmeTaskPlanGridHelper: TipAgGridHelper;

    // Selection-aware editing state tracking
    private lastEditedRowIndex: number = -1;
    private selectedRowIndicesBeforeEdit: Set<number> = new Set();
    private oldValueBeforeEdit: any = null;
    private editedField: string = '';

    // @ViewChild('fmeTaskPlanGrid') fmeTaskPlanGridComponent: GridComponent;  // Commented out - migrating to AG Grid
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

    constructor(public fmeTaskPlanService: FmeTaskPlanService,
        public domain: FailureModeEffectsDomain,
        public failureModeEffectsService: FailureModeEffectsService,
        public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public fmeTypeDomain: FmeTypeDomain) {
        super('fmeTaskPlan', failureModeEffectsService, domain, tipSharedService, notificationService);
    }

    ngOnInit(): void {
        super.onInit();
        this.fmeTaskPlanGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FME_TASK_PLAN_GRID_CONTAINER;
        this.fmeTaskPlanGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FME_TASK_PLAN_GRID_GENERIC_NAME;
        this.fmeTaskPlanRecordsForCaGridContainer = GRID_CONTAINERS_GENERIC_NAMES.FME_TASK_PLAN_RECORDS_FOR_CA_GRID_CONTAINER;
        this.fmeTaskPlanRecordsForCaGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.FME_TASK_PLAN_RECORDS_FOR_CA_GRID_GENERIC_NAME;
        // CRITICAL: Initialize grid config and data BEFORE ngAfterViewInit
        this.initializeGrid();
        // Initialize empty data array
        if (!this.fmeTaskPlanGridData) {
            this.fmeTaskPlanGridData = [];
        }

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.SAVE_FME, () => {
            if (this.isModified) {
                this.saveTaskPlans().then(() => {
                    this.isModified = false;
                });
            }
        });

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            // If isFmeUpdating is false, it means Cancel was clicked (not navigation)
            // In that case, just reset and reload without saving
            if (!this.domain.isFmeUpdating) {
                this.isModified = false;
                this.activate(true);
            } else if (this.isModified) {
                // Save before navigating to new record
                this.saveTaskPlans().then( () => {
                    this.isModified = false;
                    this.activate(true);
                });
            } else {
                this.activate(true);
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
            'taskSequence': 'Line #',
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
            return 'red-header';
        }

        return '';
    }

    initializeGrid() {
        // Create grid configuration
        this.fmeTaskPlanGridConfig = TipAgGridComponent.getGridDefaultConfig(
            this.fmeTaskPlanGridContainer
        );

        console.log('Grid config created:', this.fmeTaskPlanGridConfig);

        // Define all columns based on DevExtreme config
        this.fmeTaskPlanGridConfig.columns = [
            {
                field: "rowDrag",
                headerName: "",
                width: 40,
                pinned: "left",
                rowDrag: true,
                sortable: false,
                filter: false,
                editable: false,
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
            },
            {
                field: this.domain.getFmeType()?.fmeStyle === 'PFMEA' ? "operation" : "taskSequence",
                headerName: this.getColumnHeaderByFmeStyle('taskSequence'),
                headerClass: this.getColumnHeaderClass('taskSequence'),
                cellClass: "text-center",
                width: 80,
                sortable: this.domain.getFmeType()?.fmeStyle != 'PFMEA',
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
                width: 150,
                spanRows: true,
                sortable: true,
                valueSetter: (params: any) => {
                    return true;
                }
            },
            {
                field: "functions",
                headerName: this.getColumnHeaderByFmeStyle('functions'),
                width: 150,
                spanRows: true,
                valueSetter: (params: any) => {
                    return true;
                }
            },
            {
                field: "requirements",
                headerName: "Requirements",
                width: 150,
                spanRows: true,
                valueSetter: (params: any) => {
                    return true;
                },
            },
            {
                field: "failureMode",
                headerName: "Potential Failure Mode",
                width: 150,
                spanRows: true,
                valueSetter: (params: any) => {
                    return true;
                },
            },
             {
                field: "effects",
                headerName: "Potential Effect(s) of Failure",
                width: 150,
                spanRows: true,
                valueSetter: (params: any) => {
                    return true;
                },
            },
            {
                field: "severity",
                headerName: "Severity",
                width: 100,
                spanRows: true,
                cellClass: "text-center",
                cellClassRules: {
                    'rpn-contributing-value': (params: any) => {
                        return this.isMaxSeverityForFailureMode(params.data);
                    },
                },
                // singleClickEdit: true,
                cellEditor: "agSelectCellEditor",
                cellEditorParams: (params: any) => {
                    // Return the actual severity value to the editor, not the composite value
                    return {
                        values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                        value: params.data.severity
                    };
                },
                valueGetter: (params: any) => {
                    if (params.data) {
                        return `${params.data.effects}__SPAN__${params.data.severity ?? ''}`;
                    }
                    return '';
                },
                valueFormatter: (params: any) => {
                    if (params.value && typeof params.value === 'string' && params.value.includes('__SPAN__')) {
                        const parts = params.value.split('__SPAN__');
                        // Return the part after __SPAN__, even if it's an empty string
                        return parts.length > 1 ? parts[1] : '';
                    }
                    return params.value ? params.value.toString() : '';
                },
                valueSetter: (params: any) => {
                    return true;
                },
            },
            {
                //classification
                field: "klass",
                headerName: "Class",
                headerClass: "vertical-header",
                spanRows: true,
                valueSetter: (params: any) => {
                    return true;
                },
            },
            {
                field: "causes",
                headerName: "Potential Cause(s) of Failure",
                width: 150,
                spanRows: true,
                valueSetter: (params: any) => {
                    return true;
                },
            },
            {
                headerName: "Current Process",
                headerClass: "text-center",
                children: [
                    {
                        field: "preventionControl",
                        headerName: "Prevention Control",
                        width: 150,
                        spanRows: true,
                        columnGroupShow: "open",
                        singleClickEdit: true,
                        // Use valueGetter to create composite value for AG Grid's automatic spanning
                        // This matches the POC approach and enables proper cell spanning based on causes
                        valueGetter: (params: any) => {
                            // Create spanning value: cause + prevention control
                            if (params.data) {
                                // Handle null/undefined by using empty string to avoid "null"/"undefined" strings
                                const preventionControl = params.data.preventionControl ?? '';
                                return `${params.data.causes}__SPAN__${preventionControl}`;
                            }
                            return '';
                        },
                        valueFormatter: (params: any) => {
                            // Display only the prevention control value for editing
                            if (params.value && typeof params.value === 'string' && params.value.includes('__SPAN__')) {
                                const parts = params.value.split('__SPAN__');
                                // Return the part after __SPAN__, even if it's an empty string
                                return parts.length > 1 ? parts[1] : '';
                            }
                            return params.value || '';
                        },
                        cellRenderer: (params: any) => {
                            if (!params.data) return '';

                            // Extract the actual prevention control value (after __SPAN__)
                            let actualValue = params.value || '';
                            if (typeof actualValue === 'string' && actualValue.includes('__SPAN__')) {
                                actualValue = actualValue.split('__SPAN__')[1] || '';
                            }

                            const rowData = params.data; // Capture the row data object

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
                                console.log('Icon clicked, found rowIndex:', rowIndex);
                                this.openPreventionControlFindForm(rowIndex);
                            });

                            container.appendChild(icon);
                            return container;
                        },
                        // Use text editor and tell it to use the formatter
                        // This ensures the editor shows only the prevention control value, not the composite with __SPAN__
                        cellEditor: 'agTextCellEditor',
                        cellEditorParams: {
                            useFormatter: true,
                        },
                        valueSetter: (params: any) => {
                            // DON'T update params.data here!
                            // The propagation logic in onCellValueChanged will handle ALL updates
                            // Just return true to indicate the edit was accepted
                            return true;
                        },
                    },
                    {
                        field: "occurrence",
                        headerName: "Occurrence",
                        width: 100,
                        spanRows: true,
                        cellClass: "text-center",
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
                                return `${params.data.causes}__SPAN__${params.data.occurrence ?? ''}`;
                            }
                            return '';
                        },
                        valueFormatter: (params: any) => {
                            if (params.value && typeof params.value === 'string' && params.value.includes('__SPAN__')) {
                                const parts = params.value.split('__SPAN__');
                                // Return the part after __SPAN__, even if it's an empty string
                                return parts.length > 1 ? parts[1] : '';
                            }
                            return params.value ? params.value.toString() : '';
                        },
                        valueSetter: (params: any) => {
                            return true;
                        },
                    },
                    {
                        field: "detectionControl",
                        headerName: "Detection Control",
                        width: 150,
                        columnGroupShow: "open",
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

                            // Find form icon button (3 vertical dots) - positioned absolutely on the right
                            const icon = document.createElement('span');
                            icon.className = 'cell-findform glyphicon glyphicon-option-vertical';
                            icon.title = 'Find Detection Control';
                            icon.style.cssText = 'position: absolute; right: 5px; top: 85%; transform: translateY(-50%); cursor: pointer; color: #3a3b3bff; font-size: 12px;';

                            icon.addEventListener('click', (e) => {
                                e.stopPropagation();
                                // Find the row index dynamically from the data array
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
                        width: 100,
                        cellClass: "text-center",
                        cellClassRules: {
                            'rpn-contributing-value': (params: any) => {
                                return this.isMinDetectionForCause(params.data);
                            },
                        },
                        columnGroupShow: "open",
                        editable: true,
                        singleClickEdit: true,
                        cellEditor: "agSelectCellEditor",
                        cellEditorParams: {
                            values: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
                        },
                        valueFormatter: (params: any) => {
                            return params.value ? params.value.toString() : '';
                        },
                        valueParser: (params: any) => {
                            return params.newValue ? parseInt(params.newValue, 10) : null;
                        }
                    },
                ]
            },
            {
                field: "rpn",
                headerName: "RPN",
                width: 80,
                editable: false,
                spanRows: true,
                cellClass: "text-center",
                valueGetter: (params: any) => {
                    return this.calculateGroupRPN(params.data);
                },
                cellClassRules: {
                    'rpn-critical': (params: any) => {
                        const calculatedRpn = this.calculateGroupRPN(params.data);
                        return calculatedRpn >= 200;
                    },
                    'rpn-high': (params: any) => {
                        const calculatedRpn = this.calculateGroupRPN(params.data);
                        return calculatedRpn >= 120 && calculatedRpn < 200;
                    },
                    'rpn-medium': (params: any) => {
                        const calculatedRpn = this.calculateGroupRPN(params.data);
                        return calculatedRpn >= 80 && calculatedRpn < 120;
                    },
                    'rpn-low': (params: any) => {
                        const calculatedRpn = this.calculateGroupRPN(params.data);
                        return calculatedRpn < 80;
                    },
                },
                cellRenderer: (params: any) => {
                    if (!params.data) {
                        return '';
                    }
                    const calculatedRpn = this.calculateGroupRPN(params.data);
                    const currentRow = params.data;
                    return `<span title="RPN for '${currentRow.causes}': Max Severity (from '${currentRow.failureMode}') × Max Occurrence × Min Detection = ${calculatedRpn}">${calculatedRpn}</span>`;
                },
            },
            {
                field: "caRequired",
                headerName: "CA Required",
                width: 100,
                valueSetter: (params: any) => {
                    return true;
                },
            },
            {
                field: "canumber",
                headerName: "CA Number",
                width: 120,
                editable: false,
                valueSetter: (params: any) => {
                    return true;
                },
            },
            {
                field: "action",
                headerName: "Action",
                width: 150,
                valueSetter: (params: any) => {
                    return true;
                },
            },
            {
                field: "assignTo",
                headerName: "Assign To",
                width: 120,
                valueSetter: (params: any) => {
                    return true;
                },
            },
            {
                field: "dateActionDue",
                headerName: "Date Action Due",
                width: 120,
                cellEditor: 'agDateCellEditor',
                cellEditorParams: {
                    min: '1900-01-01',
                    max: '2099-12-31',
                },
                filter: 'agMultiColumnFilter',
                filterParams: {
                    filters: [
                    {
                        filter: 'agDateColumnFilter',
                    },
                    {
                        filter: 'agSetColumnFilter',
                    },
                    ],
                },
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
                    params.data.dateActionDue = params.newValue;
                    return true;
                },
            },
            {
                field: "dateExtended",
                headerName: "Date Extended",
                width: 120,
                cellEditor: 'agDateCellEditor',
                cellEditorParams: {
                    min: '1900-01-01',
                    max: '2099-12-31',
                },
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
                    params.data.dateExtended = params.newValue;
                    return true;
                },
            },
            {
                field: "dateCompleted",
                headerName: "Date Completed",
                width: 120,
                editable: false,
                cellEditor: 'agDateCellEditor',
                cellEditorParams: {
                    min: '1900-01-01',
                    max: '2099-12-31',
                },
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
                    params.data.dateCompleted = params.newValue;
                    return true;
                },
            },
            {
                field: "reEvalSeverity",
                headerName: "Re-Eval Severity",
                width: 120,
                valueSetter: (params: any) => {
                    return true;
                },
            },
            {
                field: "reEvalOccurrence",
                headerName: "Re-Eval Occurrence",
                width: 120,
                editable: true,
                valueSetter: (params: any) => {
                    return true;
                },
            },
            {
                field: "reEvalDetection",
                headerName: "Re-Eval Detection",
                width: 120,
                valueSetter: (params: any) => {
                    return true;
                },
            },
            {
                field: "reEvalRpn",
                headerName: "Re-Eval RPN",
                width: 100,
                editable: false,
                valueSetter: (params: any) => {
                    return true;
                },
            },
            {
                field: "klass",
                headerName: "Class",
                width: 100,
                valueSetter: (params: any) => {
                    return true;
                },
            },
        ];

        // Configure grid settings
        this.fmeTaskPlanGridConfig.height = 580;
        this.fmeTaskPlanGridConfig.allowColumnReordering = false;
        this.fmeTaskPlanGridConfig.columnAutoWidth = false;

        // Configure selection
        this.fmeTaskPlanGridConfig.selection = {
            mode: 'multiple',
            enableClickSelection: false,  // Prevent row click from selecting (same as suppressRowClickSelection in POC)
            checkboxes: true,
            headerCheckbox: true
        };

        // Configure row dragging
        this.fmeTaskPlanGridConfig.rowDragging = {
            enabled: true,
        };

        // Key expression for row identification
        this.fmeTaskPlanGridConfig.keyExpr = 'fmeTaskPlanPk';

        // Wire up selection-aware editing event handlers
        this.fmeTaskPlanGridConfig.onCellEditingStarted = (event: any) => {
            this.onCellEditingStarted(event);
        };

        this.fmeTaskPlanGridConfig.onCellValueChanged = (event: any) => {
            this.onCellValueChanged(event);
        };

        this.fmeTaskPlanGridConfig.onRowDragEnd = (event: any) => {
            this.onRowDragEnd(event);
        };

        // Row click handler to display metadata in console
        this.fmeTaskPlanGridConfig.onRowClick = (event: any) => {
            console.log('=== Row Click Event ===');
            console.log('Row Data:', event.data);
            console.log('Row Node:', event.node);
            console.log('Row Index:', event.rowIndex);
            console.log('=======================');
        };

        // Grid ready handler - set up auto-sizing listener
        this.fmeTaskPlanGridConfig.onGridReady = (params: any) => {
            // Listen to modelUpdated event which fires after any data change
            // This is cleaner than calling autoSizeColumns in multiple event handlers
            params.api.addEventListener('modelUpdated', () => {
                // Exclude rowDrag and checkbox columns from auto-sizing
                const allColumnIds = params.api.getAllGridColumns()
                    .map((col: any) => col.getColId())
                    .filter((colId: string) => colId !== 'rowDrag' && colId !== 'checkbox');
                params.api.autoSizeColumns(allColumnIds, false);
            });
        };

        // Initial auto-sizing when data is first loaded
        this.fmeTaskPlanGridConfig.onFirstDataRendered = (params: any) => {
            // Exclude rowDrag and checkbox columns from auto-sizing
                const allColumnIds = params.api.getAllGridColumns()
                    .map((col: any) => col.getColId())
                    .filter((colId: string) => colId !== 'rowDrag' && colId !== 'checkbox');
                params.api.autoSizeColumns(allColumnIds, false);
        };
    }


    activate(isLockingFmeRecord?: boolean) {
        this.fmeRecord = this.domain.getFmeRecord();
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
            // TODO: AG Grid migration - getFmeTaskPlanGridConfig() returns TipGridConfig, needs conversion to TipAgGridConfig
            // if (!this.fmeTaskPlanGridConfig) {
            //     this.fmeTaskPlanGridConfig = this.getFmeTaskPlanGridConfig();
            // }
            if (!this.fmeTaskPlanRecordsForCaGridConfig) {
                this.fmeTaskPlanRecordsForCaGridConfig = this.getFmeTaskPlanRecordsForCaGridConfig();
            }
        });
    }

    getFmeTaskPlanGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.fmeTaskPlanGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.fmeTaskPlanService.getFmeTaskPlanGridColumns( this.vari[0], this );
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
            GridHelper.addRemoveReadOnly(e, this.editableColumns, (data) => this.isTaskCompleted(data));
            e.component.selectRowsByIndexes([e.rowIndex]);
        };

        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
            if (e.newData.assignTo && (e.oldData.assignTo != e.newData.assignTo)) {
                let params: NcBaseDTO = {
                    "loginId": e.newData.assignTo,
                    "businessUnit": this.userData.businessUnit
                };
                e.cancel = firstValueFrom(this.tipSharedService.angularDataService.validateAssignToData(params))
                    .then(data => {
                        if (data.message) {
                            if (data.message.includes("INVALID")) {
                                e.component.cancelEditData();
                                this.showMessageBox(data.message ? data.message : 'ENTER_VALID_LOGINID', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                    this.focusCellByTaskPlan("assignTo", e.key);
                                });
                                return Promise.resolve(true);
                            } else {
                                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                                return  Promise.resolve(true);
                            }
                        } else {
                            e.key.assignTo = e.newData.assignTo;
                            this.isModified = true;
                            this.lockFmeRecord(this.fmeRecord.fmesn);
                            return Promise.resolve(false);
                        }
                    }).catch(() => {
                        return Promise.resolve(true);
                    })
            } else {
                this.isModified = true;
                this.lockFmeRecord(this.fmeRecord.fmesn);
            }
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.data) {
                GridHelper.addRemoveReadOnly(e, this.editableColumns, (data) => this.isTaskCompleted(data));
            }
        };

        gridConfig.customizeColumns = (columns) => {
            // Do nothing on purpose; this is to override the default grid behavior which breaks bands.
        };

        gridConfig.onFocusedCellChanged = (e) => {
            if ( this.isModified && !this.isSaving && (e.column.dataField === 'assignTo' || e.column.dataField === 'preventionControl'
                || e.column.dataField === 'failureMode' || e.column.dataField === 'detectionControl') ) {
                 this.saveButtonClick();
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

        // TODO: AG Grid migration - TipAgGridHelper doesn't have initGridStateStoring, use initGridStateStoringForPagination
        // gridConfig.stateStoring = this.fmeTaskPlanGridHelper.initGridStateStoring();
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
        gridConfig.columns = this.fmeTaskPlanService.getTaskPlanRecordsForCaColumns(this.vari[0]);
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
        copiedRecord.fmeTaskPlanRecordsForCaList = selectedFmeTaskPlanForCa.length > 0
                                                    ? selectedFmeTaskPlanForCa
                                                    : this.fmeTaskPlanGridComponent.getGridInstance().getSelectedRowsData();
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
            row.effects && row.effects.trim() ? row.effects : this.getVariMessage('NO_DATA'),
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

        // Filter out selected rows to create new array
        const newData = this.fmeTaskPlanGridData.filter(row => !selectedRows.includes(row));

        // CRITICAL: Create NEW array reference to trigger Angular change detection
        this.fmeTaskPlanGridData = [...newData];
        this.resequence();
        this.isModified = true;
        // Don't save immediately - let user click Save or Cancel
    }

    resequence() {
        // Skip resequencing for PFMEA - Operation values should be manually entered
        if (this.domain.getFmeType()?.fmeStyle === 'PFMEA') {
            return;
        }

        // Sort by current taskSequence
        this.fmeTaskPlanGridData.sort((first, second) => {
            if (first.taskSequence < second.taskSequence) {
                return -1;
            } else if (first.taskSequence > second.taskSequence) {
                return 1;
            } else {
                return 0;
            }
        });

        // Renumber taskSequence sequentially starting from 1
        this.fmeTaskPlanGridData.forEach((task, index) => {
            task.taskSequence = index + 1;
        });

        // Create new array reference to trigger Angular change detection
        this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];
    }

    clickComplete() {
        let row: FmeTaskPlanDTO = this.getSelectedRow();
        if (row) {
            let promise = Promise.resolve(true);
            if (!row.dateCompleted) {
                promise = this.validateTaskPlan(row);
            }
            promise.then(success => {
                if (success) {
                    // Trigger dirty state and record locking
                    this.dataModified();
                    this.isModified = true;
                    row.taskReopening = row.taskComplete;
                    row.taskCompleting = row.taskComplete == 'F' ? 'T' : 'F';
                    // Don't save immediately - let user click Save or Cancel
                }
            });
        }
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
                if (taskPlan.reEvalRpn && taskPlan.reEvalRpn > fmeType.specifiedRpn && fmeType.specifiedRpn > 0) {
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
        return true;
    }

    reasonDateExtendedModalClosed(reasonDateExtendedModalEvent: ReasonDateExtendedModalClosedEvent): void {
        if (reasonDateExtendedModalEvent.okClicked) {
            this.fmeTaskPlanGridData[this.dateExtendedRecordIndex].reasonDateExtended = reasonDateExtendedModalEvent.reason;
            this.fmeTaskPlanGridData[this.dateExtendedRecordIndex].isDateExtendedUpdated = false;
            this.saveTaskPlans();
        } else {
            this.focusCellByTaskPlan("dateExtended", this.fmeTaskPlanGridData[this.dateExtendedRecordIndex]);
            this.selectedFmeTaskPlanRowIndex = this.dateExtendedRecordIndex;
        }
    }

    saveTaskPlans() {
        if(!this.dateExtendedValidation()) {
            return Promise.resolve(false);
        }

        if (this.isSaving) {
            return Promise.resolve(false);
        }

        this.isSaving = true;
        let request: FmeTaskPlanSaveRequestDTO = {
            "fmesn":              this.fmeRecord.fmesn,
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "recordBusinessUnit": this.fmeRecord.businessUnit,
            "fmeTaskPlans":       lodash.cloneDeep(this.fmeTaskPlanGridData)
        };

        request.fmeTaskPlans.forEach(taskPlan => this.formatTaskPlanDatesToString(taskPlan));

        console.log('=== SAVE REQUEST - Sending to server ===');
        console.log('PFMEA operation/step data:', request.fmeTaskPlans.map(tp => ({
            pk: tp.fmeTaskPlanPk,
            operation: tp.operation,
            step: tp.step,
            taskSequence: tp.taskSequence,
            item: tp.item
        })));

        return firstValueFrom(this.fmeTaskPlanService.saveFmeTaskPlans(request)).then(data => {
            this.isSaving = false;
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return false;
            } else {
                this.isModified = false;

                let savedData = data.fmeTaskPlanList ? data.fmeTaskPlanList : [];

                console.log('=== SAVE RESPONSE - Received from server ===');
                console.log('PFMEA operation/step data:', savedData.map(tp => ({
                    pk: tp.fmeTaskPlanPk,
                    operation: tp.operation,
                    step: tp.step,
                    taskSequence: tp.taskSequence,
                    item: tp.item
                })));

                // Sort by taskSequence to preserve user's drag-and-drop order
                savedData = lodash.sortBy(savedData, 'taskSequence');

                // Ensure operation and step fields exist for all rows
                savedData.forEach(row => {
                    if (row.operation === undefined) {
                        row.operation = null;
                    }
                    if (row.step === undefined) {
                        row.step = null;
                    }
                });

                // CRITICAL: Create NEW array reference to trigger Angular change detection
                this.fmeTaskPlanGridData = [...savedData];
                this.resequence();
                this.originalFmeTaskPlanGridData = lodash.cloneDeep(this.fmeTaskPlanGridData);
                this.unlockFme(this.fmeRecord.fmesn);
                return true;
            }
        }).catch(error => {
            this.isSaving = false;
            throw error;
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

    saveButtonClick() {
        if (this.isSaving) {
            return;
        }

        let dataGrid = this.fmeTaskPlanGridComponent.getGridInstance();
        dataGrid.saveEditData().then(() => {
            this.validateDateActionDue().then(success => {
                if (success) {
                    this.saveTaskPlans();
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

        // CRITICAL: Create NEW array reference to trigger Angular change detection
        this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData, taskObject];
        this.selectedFmeTaskPlanRowIndex = this.fmeTaskPlanGridData.length - 1;

        // Trigger dirty state and record locking
        this.dataModified();
        this.isModified = true;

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

        // Insert above the selected row
        const newData = [...this.fmeTaskPlanGridData];
        newData.splice(selectedIndex, 0, newRow);
        this.fmeTaskPlanGridData = newData;

        // Resequence taskSequence values after insertion
        this.resequence();

        // Trigger dirty state and record locking
        this.dataModified();
        this.isModified = true;

        // Select the newly inserted row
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

        // Insert below the selected row
        const newData = [...this.fmeTaskPlanGridData];
        newData.splice(selectedIndex + 1, 0, newRow);
        this.fmeTaskPlanGridData = newData;

        // Resequence taskSequence values after insertion
        this.resequence();

        // Trigger dirty state and record locking
        this.dataModified();
        this.isModified = true;

        // Select the newly inserted row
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
        this.tipSharedService.uiRouter.stateService.go('app.failuremodeeffects.fmeprocessing');
    }

    loadFmeTaskPlanGrid() {
        let params: FmeTaskPlanListRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "fmesn":        this.fmeRecord.fmesn
        };
        return firstValueFrom(this.fmeTaskPlanService.getFmeTaskPlanList(params)).then(data => {
            $log.info( 'Received: ', data );
            console.log('=== loadFmeTaskPlanGrid - data received ===', data);

            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // Sort by taskSequence to preserve user's drag-and-drop order
                let newFmeTaskPlanGridData = lodash.sortBy(data.fmeTaskPlanList, 'taskSequence');

                newFmeTaskPlanGridData.forEach(taskPlan => this.formatTaskPlanStringToDate(taskPlan));
                newFmeTaskPlanGridData.forEach(row => this.updateRpn(row));
                newFmeTaskPlanGridData.forEach(row => this.updateReEvalRpn(row));

                // Ensure operation and step fields exist for all rows
                newFmeTaskPlanGridData.forEach(row => {
                    if (row.operation === undefined) {
                        row.operation = null;
                    }
                    if (row.step === undefined) {
                        row.step = null;
                    }
                });

                // CRITICAL: Create NEW array reference to trigger Angular change detection
                this.fmeTaskPlanGridData = [...newFmeTaskPlanGridData];
                this.originalFmeTaskPlanGridData = lodash.cloneDeep(newFmeTaskPlanGridData);

                console.log('=== Grid data loaded - rows:', this.fmeTaskPlanGridData.length);
                console.log('Grid data:', this.fmeTaskPlanGridData);
            }
        });
    }

    openPersonApprovalGroupModal(index: number) {
        this.loginIdFindFormClickIndex = index;
        let supplierRestObj = this.getRestrictSupplierParamInfoObj(this.domain.getFmeRecord().fmeSupplier, this.domain.getFmeRecord().siteCode, true, true, true);
        this.reassignFindForm.loadComponent().then((element) => {
            element.showPersonApprovalFindForm(false, supplierRestObj);
        });
    }

    approvalGroupFindFormGridClickOK(rows: AssigneeRecordDataDTO[]) {
        this.isModified = true;
        this.lockFmeRecord(this.fmeRecord.fmesn);
        let datagrid = this.fmeTaskPlanGridComponent.getGridInstance();
        let key = datagrid.getKeyByRowIndex(this.loginIdFindFormClickIndex);
        if (rows && rows[0]) {
            let index = this.fmeTaskPlanGridData.findIndex(row => row.fmeTaskPlanPk === key.fmeTaskPlanPk);
            if (index > -1) {
                if (rows[0].apprGrp || rows[0].description) {
                    this.fmeTaskPlanGridData[index].assignTo = rows[0].apprGrp;
                } else if (rows[0].loginId) {
                    this.fmeTaskPlanGridData[index].assignTo = rows[0].loginId;
                }
            }
        }
    }

    openDetectionControlFindForm(rowIndex: number) {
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

            console.log('Updated Detection Control (single cell):', {
                rowIndex: this.rowIndexForFindForm,
                newValue: newValue
            });

            this.isModified = true;
            // Enable Save/Cancel buttons and acquire lock
            this.dataModified();
        }
    }

    openPreventionControlFindForm(rowIndex: number) {
        this.rowIndexForFindForm = rowIndex;
        this.preventionControlFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    preventionControlFindFormGridClickOK(data: FmePreventionControl[]) {
        if (data && data.length > 0 && this.rowIndexForFindForm >= 0) {
            const newValue = data[0].preventionControl;
            const editedRow = this.fmeTaskPlanGridData[this.rowIndexForFindForm];
            const oldValue = editedRow.preventionControl;
            // Apply cell spanning logic: update all rows with same causes and same old preventionControl value
            const updatedIndices: number[] = [];
            this.fmeTaskPlanGridData = this.fmeTaskPlanGridData.map((row, index) => {
                // Prevention Control spans by causes - update all rows with same causes and same old value
                if (row.causes === editedRow.causes && row.preventionControl === oldValue) {
                    updatedIndices.push(index);
                    return { ...row, preventionControl: newValue };
                }
                return row;
            });
            // Create NEW array reference to trigger Angular change detection
            this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];
            this.isModified = true;
            // Enable Save/Cancel buttons and acquire lock
            this.dataModified();
        }
    }

    openFailureModeFindForm(rowIndex: number) {
        this.rowIndexForFindForm = rowIndex;
        this.failureModeFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    failureModeFindFormGridClickOK(data: FailureModeFindFormEvent) {
        if (data && data.length > 0 && this.rowIndexForFindForm >= 0) {
            const newValue = data[0].failureMode;
            const editedRow = this.fmeTaskPlanGridData[this.rowIndexForFindForm];
            const oldValue = editedRow.failureMode;

            // Apply cell spanning logic: update all rows with same item and same old failureMode value
            const updatedIndices: number[] = [];
            this.fmeTaskPlanGridData = this.fmeTaskPlanGridData.map((row, index) => {
                // Failure Mode spans by item - update all rows with same item and same old value
                if (row.item === editedRow.item && row.failureMode === oldValue) {
                    updatedIndices.push(index);
                    return { ...row, failureMode: newValue };
                }
                return row;
            });

            // Create NEW array reference to trigger Angular change detection
            this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];

            console.log('Updated Failure Mode spanning across rows:', {
                item: editedRow.item,
                oldValue: oldValue,
                newValue: newValue,
                updatedRows: updatedIndices.length
            });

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

    validateAssignTo(value: string, data: any, rowIndex: number, cellElement: HTMLElement) {
        let fmeType = this.domain.getFmeType();
        if (fmeType && fmeType.reqTaskActionDueDate == 'T' && isNullOrEmpty(data.dateActionDue) && !isNullOrEmpty(value)) {
            this.showMessageBox('INVALID_DATE_ACTION_DUE', this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    let dataGrid = this.fmeTaskPlanGridComponent.getGridInstance();
                    dataGrid.focus(cellElement);
                    dataGrid.editCell(rowIndex, "dateActionDue");
                }, 100);
            });
            return false;
        } else {
            return true;
        }
    }

    clearEscalation(taskPlan: FmeTaskPlanDTO) {
        taskPlan.nextEscDate = null;
        taskPlan.lastEscLoginid = null;
        taskPlan.escsn = null;
        this.isModified = true;
    }

    onAssignToValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData) {
        let cellElement: HTMLElement = GridComponent.getCellElement(options);
        if (this.validateAssignTo(e.value, options.data, options.rowIndex, cellElement)) {
            if (options.data.assignTo && (e.value != options.data.assignTo))  {
                this.clearEscalation(options.data);
            }
            options.setValue(e.value);
            this.isModified = true;
            this.lockFmeRecord(this.fmeRecord.fmesn);
        }

    }

    taskPlanDrilldownAssignedTo(drilldownValue: string): void {
        this.viewInfoDrilldown(drilldownValue, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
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
        let existingCondition: boolean = !this.isScreenReadOnly() && Boolean(row.dateActionDue || (this.domain.getFmeType() && this.domain.getFmeType().reqTaskActionDueDate != 'T'))
        return TaskPlanUtil.isTaskEditable(row, existingCondition, (row) => this.isTaskCompleted(row));
    }

    isTaskCompleted(row: FmeTaskPlanDTO): boolean {
        return row?.taskComplete === 'T';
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

    /**
     * Event handler called when cell editing starts
     * Captures the selected rows and old value BEFORE editing begins
     * This is critical for selection-aware editing behavior
     */
    onCellEditingStarted(event: any) {
        // Get the grid API to access selected nodes
        // Use event.api directly for more reliable access
        const gridApi = event.api || this.fmeTaskPlanGridComponent?.getGridInstance()?._gridApi;
        if (!gridApi) {
            console.error('Grid API not available in onCellEditingStarted');
            return;
        }
        const selectedNodes = gridApi.getSelectedNodes();

        // Capture the field being edited
        this.editedField = event.colDef.field;

        // Determine which row is actually being edited
        // For spanned cells with selection, use the first selected row
        // Otherwise, use the event's node
        const actualEditedRowIndex = selectedNodes.length > 0
            ? selectedNodes[0].rowIndex ?? event.node.rowIndex
            : event.node.rowIndex;

        // Capture the OLD value from the actual edited row BEFORE any modification
        if (actualEditedRowIndex >= 0 && actualEditedRowIndex < this.fmeTaskPlanGridData.length) {
            this.oldValueBeforeEdit = (this.fmeTaskPlanGridData[actualEditedRowIndex] as any)[this.editedField];
        }

        // Save the selected row INDICES (not objects) BEFORE the edit
        // We use indices because multiple rows can have the same data values
        this.selectedRowIndicesBeforeEdit = new Set(
            selectedNodes
                .map((node) => node.rowIndex)
                .filter((idx): idx is number => idx !== null && idx !== undefined)
        );

        // Store which row is being edited
        if (selectedNodes.length > 0) {
            // Use the first selected row as the edit target
            this.lastEditedRowIndex = selectedNodes[0].rowIndex ?? -1;
        } else {
            // Fallback to event node if no selection
            this.lastEditedRowIndex = event.node.rowIndex ?? -1;
        }

        console.log('onCellEditingStarted:', {
            field: this.editedField,
            oldValue: this.oldValueBeforeEdit,
            editedRowIndex: this.lastEditedRowIndex,
            selectedIndices: Array.from(this.selectedRowIndicesBeforeEdit)
        });

        // Trigger dirty state and record locking when user starts editing
        // This enables save/cancel buttons immediately when editing begins
        this.dataModified();
        this.isModified = true;
    }

    /**
     * Event handler called when cell value changes after editing completes
     * Applies propagation logic based on selection state and field type
     */
    onCellValueChanged(event: any) {
        const changedField = event.colDef.field;
        const newValue = event.newValue;
        const oldValue = event.oldValue;

        // Extract actual values from composite values (handling __SPAN__ delimiter)
        const getActualValue = (value: any) => {
            if (typeof value === 'string' && value.includes('__SPAN__')) {
                const parts = value.split('__SPAN__');
                // Return the part after __SPAN__, even if it's an empty string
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
            // PFMEA columns (span independently)
            operation: this.createStepGroupPropagationRule('operation', event, actualOldValue),
            step: this.createStepGroupPropagationRule('step', event, actualOldValue),
            preventionControl: this.createCauseBasedPropagationRule('preventionControl', event, actualOldValue),

            // Step-based columns that span based on item/step
            item: this.createStepGroupPropagationRule('item', event, actualOldValue),
            functions: this.createStepGroupPropagationRule('functions', event, actualOldValue),
            requirements: this.createStepGroupPropagationRule('requirements', event, actualOldValue),
            failureMode: this.createStepGroupPropagationRule('failureMode', event, actualOldValue),
            effects: this.createStepGroupPropagationRule('effects', event, actualOldValue),
            causes: this.createStepGroupPropagationRule('causes', event, actualOldValue),

            // Severity and Occurrence (simpler rules from POC)
            severity: (row) => row.effects === event.data.effects,
            occurrence: (row) => row.causes === event.data.causes,
        };

        // Handle special cases for fields that don't propagate
        if (changedField === 'detection') {
            // Detection has no propagation - just refresh RPN and detection columns
            this.fmeTaskPlanGridComponent.getGridInstance().api.refreshCells({
                columns: ['rpn', 'detection'],
                force: true,
            });
        } else if (propagationRules[changedField]) {
            // Save current scroll position
            const viewport = document.querySelector('.ag-body-viewport');
            const scrollTop = viewport?.scrollTop || 0;

            console.log('onCellValueChanged - before propagation:', {
                field: changedField,
                oldValue: actualOldValue,
                newValue: actualNewValue,
                lastEditedRowIndex: this.lastEditedRowIndex,
                eventData: event.data
            });

            // Apply propagation using the defined rule
            const updatedIndices: number[] = [];
            this.fmeTaskPlanGridData = this.fmeTaskPlanGridData.map((row, index) => {
                if (propagationRules[changedField](row)) {
                    updatedIndices.push(index);
                    return { ...row, [changedField]: actualNewValue };
                }
                return row;
            });

            // Create NEW array reference to trigger Angular change detection
            this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];

            // Restore scroll position after a short delay to allow grid to render
            setTimeout(() => {
                if (viewport) {
                    viewport.scrollTop = scrollTop;
                }
            }, 0);

            console.log('onCellValueChanged propagation:', {
                field: changedField,
                oldValue: actualOldValue,
                newValue: actualNewValue,
                updatedRows: updatedIndices.length,
                updatedIndices: updatedIndices
            });
        }

        // Mark as modified for save tracking
        this.isModified = true;
        this.lockFmeRecord(this.fmeRecord.fmesn);
    }

    /**
     * Helper function to create step-group selection-aware propagation rule
     * For columns that span based on item/step: item, functions, requirements, failureMode, effects, causes
     */
    private createStepGroupPropagationRule(field: string, event: any, actualOldValue: any) {
        return (row: any) => {
            // Use the captured edit row index (the row that was actually clicked/selected)
            // instead of event.data which points to the first row in the span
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
     * Helper function to create cause-based selection-aware propagation rule
     * For preventionControl which spans by causes (not by step/item)
     */
    private createCauseBasedPropagationRule(field: string, event: any, actualOldValue: any) {
        return (row: any) => {
            // Use the captured edit row index
            const actualEditedRow = this.lastEditedRowIndex >= 0
                ? this.fmeTaskPlanGridData[this.lastEditedRowIndex]
                : event.data;

            // Check for selected rows (captured BEFORE edit started in onCellEditingStarted)
            if (this.selectedRowIndicesBeforeEdit && this.selectedRowIndicesBeforeEdit.size > 0) {
                // Get the current row's index in fmeTaskPlanGridData
                const currentRowIndex = this.fmeTaskPlanGridData.indexOf(row);

                // If there are selected rows, ONLY update those selected rows
                // that match the cause, field, and old value
                // Normalize null/undefined to empty string for comparison
                const rowValue = (row as any)[field] ?? '';
                const oldValue = actualOldValue ?? '';
                const matches = (
                    row.causes === actualEditedRow.causes &&
                    rowValue === oldValue &&
                    this.selectedRowIndicesBeforeEdit.has(currentRowIndex)
                );
                if (currentRowIndex === this.lastEditedRowIndex) {
                    console.log('Prevention Control - edited row check (with selection):', {
                        rowIndex: currentRowIndex,
                        rowCauses: row.causes,
                        editedCauses: actualEditedRow.causes,
                        rowValue: rowValue,
                        oldValue: oldValue,
                        isSelected: this.selectedRowIndicesBeforeEdit.has(currentRowIndex),
                        matches: matches
                    });
                }
                return matches;
            }

            // No selection: propagate to all rows with same cause and same old field value
            // Normalize null/undefined to empty string for comparison
            const rowValue = (row as any)[field] ?? '';
            const oldValue = actualOldValue ?? '';
            const currentRowIndex = this.fmeTaskPlanGridData.indexOf(row);
            const matches = (
                row.causes === actualEditedRow.causes &&
                rowValue === oldValue
            );
            if (currentRowIndex === this.lastEditedRowIndex) {
                console.log('Prevention Control - edited row check (no selection):', {
                    rowIndex: currentRowIndex,
                    rowCauses: row.causes,
                    editedCauses: actualEditedRow.causes,
                    rowValue: rowValue,
                    oldValue: oldValue,
                    matches: matches
                });
            }
            return matches;
        };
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

        // Check if all rows between the two indices have the same step and same field value
        for (let i = startIndex; i <= endIndex; i++) {
            const row = this.fmeTaskPlanGridData[i];
            if (!row) return false;

            // Must have same step (item)
            if (row.item !== stepValue) return false;

            // Must have same field value
            if ((row as any)[field] !== fieldValue) return false;
        }

        return true;
    }

    /**
     * Handle row drag end event
     * Updates the rowData array to reflect the new order after drag-and-drop
     */
    onRowDragEnd(event: any) {
        console.log('=== Row Drag End ===');
        console.log('Event:', event);

        // Get grid API from the component
        const gridApi = this.fmeTaskPlanGridComponent?.getGridInstance()?.api;
        if (!gridApi) {
            console.error('Grid API not available');
            return;
        }

        // Update the rowData array to reflect the new order
        const newRowData: any[] = [];
        gridApi.forEachNodeAfterFilterAndSort((node) => {
            if (node.data) {
                newRowData.push(node.data);
            }
        });

        this.fmeTaskPlanGridData = newRowData;
        console.log('Updated row order:', this.fmeTaskPlanGridData.length, 'rows');

        // Resequence taskSequence values based on new order
        this.fmeTaskPlanGridData.forEach((task, index) => {
            task.taskSequence = index + 1;
        });

        // Create new array reference to trigger Angular change detection
        this.fmeTaskPlanGridData = [...this.fmeTaskPlanGridData];

        // Trigger dirty state and record locking when rows are reordered
        // This enables save/cancel buttons
        this.dataModified();
        this.isModified = true;
    }

    /**
     * Calculate Group RPN following the POC logic:
     * RPN = Max Severity (from Failure Mode) × Max Occurrence (from Cause) × Min Detection (from Cause+Occurrence)
     */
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
        // Note: We don't filter by effect here - detection is grouped by cause + occurrence only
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

    isMaxSeverityForFailureMode(data: any): boolean {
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
            ...sameFailureModeRows.map((row) => Number(row.severity) || 1)
        );
        return Number(data.severity) === maxSeverity;
    }

    isMaxOccurrenceForCause(data: any): boolean {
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
            ...sameCauseRows.map((row) => Number(row.occurrence) || 1)
        );
        return Number(data.occurrence) === maxOccurrence;
    }

    isMinDetectionForCause(data: any): boolean {
        if (!data) return false;

        const allCurrentData = this.fmeTaskPlanGridData;
        if (!allCurrentData || allCurrentData.length === 0) return false;

        const step = data.item;
        const processFunction = data.functions;
        const failureMode = data.failureMode;
        const cause = data.causes;

        // Filter by same occurrence value within the same cause group
        const currentOccurrence = Number(data.occurrence) || 1;
        const sameCauseOccurrenceRows = allCurrentData.filter(
            (row) =>
                row.item === step &&
                row.functions === processFunction &&
                row.failureMode === failureMode &&
                row.causes === cause &&
                Number(row.occurrence) === currentOccurrence
        );

        if (sameCauseOccurrenceRows.length === 0) return false;

        const minDetection = Math.min(
            ...sameCauseOccurrenceRows.map((row) => Number(row.detection) || 1)
        );

        return Number(data.detection) === minDetection;
    }
}
