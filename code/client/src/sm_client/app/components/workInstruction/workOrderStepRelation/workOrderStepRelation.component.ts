import $log from 'hlog';
import { WorkInstructionCommonController } from '../workInstructionCommon.controller';
import { OperationFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { DepartmentFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component";
import { RouteCodeFindFormComponent, RouteCodeFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component";
import { WorkOrderFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { WorkOrderStepRelationService } from "./workOrderStepRelation.service"
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { WorkInstructionDomain } from "../workInstruction.domain";
import { workInstructionService } from "../workInstruction.service";
import { NotificationService } from "../../../common/notification/notification.service";
import lodash from 'lodash';
// import { hideFirstPane, showFirstPane, hideSecondPane, showSecondPane } from '../../splitter/splitter';
import { getUserDecisionOnFromHostValue } from '../../masterData/mdManufacturingPlan/mdManufacturingPlanRouting/mdManufacturingPlanRouting.service';
import { Component, OnDestroy, OnInit, signal, computed, effect, viewChild, ChangeDetectionStrategy } from "@angular/core";
import { Router, ActivatedRoute, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AngularSplitModule } from 'angular-split';
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GOperation } from "src/sm_client/app/common/dataservice/domain/gOperation.model";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { WoOpStepResultTextDTO } from "src/sm_client/app/common/dataservice/dto/woOpStepResultTextDTO.model";
import { DmWhereUsedDTO } from "src/sm_client/app/common/dataservice/dto/dmWhereUsedDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { hideModal, showModal } from "../../../utils/htmlComponentUtils";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { isNullOrEmptyString, isNullOrUndefined, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { map } from 'rxjs/operators';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { AssignedSerialNumberForWorkOrderDTO } from 'src/sm_client/app/common/dataservice/dto/assignedSerialNumberForWorkOrderDTO.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { NonconformanceService } from '../../nonconformance/nonconformance.service';
import { NonconformanceGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model';
import { positiveIntegerValidation } from 'src/sm_client/app/utils/numberUtils';

@Component({
    selector: 'work-order-step-relation',
    templateUrl: './workOrderStepRelation.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        RouterOutlet,
        RouterLink,
        RouterLinkActive,
        FormsModule,
        GridComponent,
        AngularSplitModule,
        OperationFindFormComponent,
        WorkCenterFindFormComponent,
        DepartmentFindFormComponent,
        RouteCodeFindFormComponent,
        WorkOrderFindFormComponent,
        TipAttachmentBarComponent
    ]
})
export class WorkOrderStepRelationComponent extends WorkInstructionCommonController {

    // Signal properties
    deletedStepRelationList = signal<any>([]);
    allAttachmentBarSettings = signal<any>([]);
    firstPaneVisible = signal<boolean>(false);
    secondPaneVisible = signal<boolean>(false);
    selectCopyStepsGridContainer: string;  // Constant - keep as is
    initOpStepListGridData = signal<WoOpStepResultTextDTO[]>([]);
    isScreenReadOnly = signal<boolean>(false);
    isFetchByStep = signal<boolean>(false);
    viewOnly = signal<boolean>(false);
    stepOrderAttachSettings = signal<TipAttachmentSettings | null>(null);
    woOpStepRelGridCanEdit = signal<boolean>(false);
    gridCanEdit = signal<boolean>(false);
    workOrderStepGridContainer: string;  // Constant - keep as is
    workOrderStepGridGenericName: string;  // Constant - keep as is
    operationCodes = signal<GOperation[]>([]);
    gridListConfig = signal<TipGridConfig<WoOpStepResultTextDTO> | null>(null);
    allowEditRouteFromHost = signal<boolean>(false);
    opStepListGridData = signal<WoOpStepResultTextDTO[]>([]);
    opRecordedEdited = signal<boolean>(false);
    opNewRecord = signal<boolean>(false);
    newRec = signal<number>(0);
    continueModel = signal<Function | null>(null);
    updatedOpSteps = signal<WoOpStepResultTextDTO[]>([]);
    selectedStepIndex = signal<number>(-1);
    operationNotes = signal<string>("");
    selectedStep = signal<WoOpStepResultTextDTO>({});
    workOrderStepGridHelper = signal<GridHelper | null>(null);
    selectCopyStepsGridHelper = signal<GridHelper | null>(null);
    selectedStepCopy = signal<WoOpStepResultTextDTO>({});
    gridKey: any;  // Temporary variable - not a signal
    index: number;
    lookUpParams = signal<any>({});
    copyStepsOption = signal<string>("");
    warningMessage = signal<string>('');
    isAutoSaving = signal<boolean>(false);
    currentSelectedIndex = signal<any>(null);
    defaultSelectAll = signal<boolean>(false);
    originalSelectCopySteps = signal<any>(null);
    hasEditedSelectedStep = signal<boolean>(false);
    currentSelectedStep = signal<any>(null);
    enableEditOption = signal<boolean>(false);
    selectCopyStepsGridData = signal<any>(null);
    saveCopyStepsGridData = signal<any>(null);
    launchExternalTypeList = signal<any>(null);
    messageDialogBoxService: any;  // Service - keep as is
    checkIfNewRecord = signal<boolean>(false);
    selectCopyStepsGridModalHeader = signal<string>("");
    selectCopyStepsGridConfig = signal<any>(null);
    selectCopyStepsGridGenericName: string;  // Constant - keep as is

    // 4619
    serialNumbersGridData = signal<AssignedSerialNumberForWorkOrderDTO[]>([]);
    hasDestroyedSerial = signal<boolean>(false);
    serialNumbersGridConfig = signal<TipGridConfig<AssignedSerialNumberForWorkOrderDTO> | null>(null);
    canCreateConfig = signal<boolean>(false);
    serialNumbersGridContainer: string;  // Constant - keep as is
    isCopyStepOperation = signal<boolean>(false);
    assignSerialPkList = signal<any>(null);
    serialOperationStepRelationList = signal<any>(null);
    stepQuantity = signal<number>(0);
    prevStepQuantity = signal<number>(0);
    assignedSerialNumbersGridData = signal<AssignedSerialNumberForWorkOrderDTO[]>([]);
    stepsToCopy = signal<any>(null);
    // Signal wrapper for reactive computed signals
    selectedWoSignal = signal<any>({});

    workOrderStepGridComponent = viewChild<GridComponent>('workOrderStepGrid');
    selectCopyStepsGridComponent = viewChild<GridComponent>('selectCopyStepsGrid');
    stepOrderAttachComponent = viewChild<TipAttachmentBarComponent>("stepOrderAttachment");
    serialNumbersGridComponent = viewChild<GridComponent>("serialNumbersGrid");

    // Lazy-loaded find forms with effects
    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    departmentFindFormRef = viewChild<DepartmentFindFormComponent>(DepartmentFindFormComponent);

    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    workCenterFindFormRef = viewChild<WorkCenterFindFormComponent>(WorkCenterFindFormComponent);

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    operationFindFormRef = viewChild<OperationFindFormComponent>(OperationFindFormComponent);

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    routeCodeFindFormRef = viewChild<RouteCodeFindFormComponent>(RouteCodeFindFormComponent);

    workOrderFindFormComponent = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    workOrderFindFormComponentRef = viewChild<WorkOrderFindFormComponent>(WorkOrderFindFormComponent);

    constructor ( public domain: WorkInstructionDomain, tipSharedService: TipSharedService, public workInstructionService: workInstructionService, public notificationService: NotificationService, private workOrderStepRelationService: WorkOrderStepRelationService,
                  public nonconformanceService: NonconformanceService, protected router: Router, private activatedRoute: ActivatedRoute) {
        super( 'workInstructionStepRelation', domain, tipSharedService, workInstructionService, notificationService, router );
        this.userData = tipSharedService.angularDataService.getUser().getUserData();
        this.deletedStepRelationList.set([]);
        this.domain.workInstructions.update(wi => {
            wi.specificInstructionList = [];
            return wi;
        });
        this.allAttachmentBarSettings.set([]);
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;

        // Effects for lazy-loaded find forms
        effect(() => { const comp = this.departmentFindFormRef(); if (comp) this.departmentFindForm.componentSetter(comp); });
        effect(() => { const comp = this.workCenterFindFormRef(); if (comp) this.workCenterFindForm.componentSetter(comp); });
        effect(() => { const comp = this.operationFindFormRef(); if (comp) this.operationFindForm.componentSetter(comp); });
        effect(() => { const comp = this.routeCodeFindFormRef(); if (comp) this.routeCodeFindForm.componentSetter(comp); });
        effect(() => { const comp = this.workOrderFindFormComponentRef(); if (comp) this.workOrderFindFormComponent.componentSetter(comp); });

        this.subscribeToEventQueueService(this.domain, 'WO_RECORD_CHANGED', (isFromNavigation) => {
            this.activate(isFromNavigation.payload);
        } );

        this.subscribeToEventQueueService(this.domain, 'OP_STEP_LIST_CHANGED', (fromChangeEvent?) => {
            if(fromChangeEvent.payload == true){
                this.setOpStepListGridData(this.domain.workInstructions().opListGridData, true);
            }else{
                this.setOpStepListGridData(this.domain.workInstructions().opListGridData, false);
            }
        } );

        // Subscribe to work order selection changes to update the signal
        this.subscribeToEventQueueService(this.domain, 'UPDATE_WORK_ORDER_SELECTION', () => {
            const wo = this.domain.workInstructions().selectedWo;
            this.selectedWoSignal.set(wo);
            this.evaluateScreenIsViewOnly();
        });

        this.subscribeToEventQueueService(this.domain, 'RESET_ALL_DIRTY_FLAGS', () => {
            this.domain.wiLockState.isStepOrderDirty = false;
        });

        // $scope.$on('$stateChangeStart', function(event, toState, toParams, fromState, fromParams) {
        //     if (self.domain.recordEdited || self.opRecordedEdited) {
        //         event.preventDefault();
        //         self.warningMessage = self.lang().SAVE_DATA_WARNING;
        //         angular.element('#generalRoutingOpWarningModal').modal('show');
        //     }
        // });

        // $scope.$on('tip:logout', () => {
        //     $log.info("woOpStepRel tip:logout");
        //     self.removeOrAddListeners(false);
        //     var doLogout = self.cleanup("tip:logout");
        //     if (angular.isUndefined(doLogout)) {
        //         doLogout = true;
        //     }
        //     if (doLogout) {
        //         self.logout(true);
        //     } else {
        //         self.springlogout();
        //     }
        // });

        this.activate();
        this.domain.assignedSerialNumbers = [];
        this.firstPaneVisible.set(true);
        this.secondPaneVisible.set(true);
        this.selectCopyStepsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SELECT_COPY_STEPS_FOR_WO_COPY_GRID_CONTAINER;
        this.selectCopyStepsGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SELECT_COPY_STEPS_FOR_WO_COPY_GRID_GENERIC_NAME;
        this.loadAssignedSerialNumbersForOperationStep();
    }

    ngAfterViewInit(): void {
        const workOrderStepGrid = this.workOrderStepGridComponent();
        const selectCopyStepsGrid = this.selectCopyStepsGridComponent();

        if (workOrderStepGrid) {
            this.workOrderStepGridHelper.set(new GridHelper(this.tipSharedService.angularDataService, this.workOrderStepGridContainer, this.workOrderStepGridGenericName, workOrderStepGrid.getGridInstance()));
        }
        if (selectCopyStepsGrid) {
            this.selectCopyStepsGridHelper.set(new GridHelper(this.tipSharedService.angularDataService, this.selectCopyStepsGridContainer, this.selectCopyStepsGridGenericName, selectCopyStepsGrid.getGridInstance()));
        }
        this.initStepOrderAttachSettings();
    }

    getListGridColumns(lang) {
        let self = this;
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center', //can edit
                "dataField": 'stepOrder',
                "allowEditing": true,
                "caption":   lang.STEP_ORDER,
                "dataType":  'number',
                "editorOptions": positiveIntegerValidation
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'stepOrderDesc',
                "allowEditing": true,
                "caption":   lang.STEP_ORDER_DESCRIPTION,
                "editorOptions": {
                    onValueChanged: function(args) {
                        // Clone the row if we haven't already
                        if (!self.opRecordedEdited()) {
                            self.selectedStepCopy.set(lodash.cloneDeep(self.selectedStep()));
                        }
                        // Set the edited state immediately
                        self.domain.recordEdited.set(true);
                        self.opRecordedEdited.set(true);
                    }
                }
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'stepOrderSub',
                "allowEditing": true,
                "caption":   lang.SUB_STEP_ORDER,
                "dataType":  'number',
                "editorOptions": positiveIntegerValidation
            },
            {
                "alignment":    'center',
                "dataField":    'operationCode',
                "caption":      lang.OPERATION_CODE,
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": 'findFormDataViewTemplate',
            },
            {
                "alignment":    'center',
                "dataField":    'operationDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',  //can edit
                "dataField":    'operationStatus',
                "caption":      lang.OPERATION_STATUS,
                "cellTemplate": function (container, options) {
                    self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    const cellElement = $(container);
                    if (options.data.operationStatus == "W") {
                        if (options.data.launchExternalType == "P") {
                            cellElement.addClass('tip-light-gray-background');
                        } else {
                            cellElement.addClass('tip-light-blue-background');
                        }
                    } else if (options.data.operationStatus == "C") {
                        cellElement.addClass('tip-green-background');
                    } else if (options.data.operationStatus == "S") {
                        cellElement.addClass('tip-yellow-background');
                    }
                    if (options.data.operationStatus  && options.data.operationStatus == "W") {
                        if (options.data.launchExternalType == "P") {
                            cellElement[0].innerText = lang.PARENT_OPERATION;
                        } else {
                            cellElement[0].innerText = lang.WAITING;
                        }
                    } else if (options.data.operationStatus  && options.data.operationStatus == "S") {
                        cellElement[0].innerText = lang.STARTED;
                    } else if (options.data.operationStatus  && options.data.operationStatus == "C") {
                        cellElement[0].innerText = lang.COMPLETED;
                    } else if (options.data.operationStatus  && options.data.operationStatus == "A") {
                        cellElement[0].innerText = lang.ALTERNATE;
                    }
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',  //can edit
                "dataField":    'launchExternalType',
                "caption":      lang.OPERATION_METHOD,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'qtyAccepted',
                "caption":      lang.ACCEPTED_QTY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'qtyScrap',
                "caption":      lang.SCRAPPED_QTY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'qtyNcr',
                "caption":      lang.NCR_QTY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'qtyMfg',
                "caption":      lang.MFG_COMPLETION_QTY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'opControlInspection',
                "caption":      lang.INSPECTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'opControlManufacturing',
                "caption":      lang.MANUFACTURING,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',   //can edit
                "dataField":    'opControlOsp',
                "caption":      lang.OSP,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',  //can edit
                "dataField": 'deptCode',
                "caption":   lang.DEPARTMENT_CODE,
                "allowEditing": true,
                "editCellTemplate": 'findFormDataEditTemplate',
                "cellTemplate": "findFormDataViewTemplate",
            },
            {
                "alignment": 'center',  //can edit
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER,
                "allowEditing": true,
                "editCellTemplate": 'findFormDataEditTemplate',
                "cellTemplate": "findFormDataViewTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'reworkStep', //can edit
                "allowEditing": true,
                "caption":   lang.REWORK_STEP
                //dataType: 'boolean',
            },
            {
                "alignment": 'center',  //can edit
                "dataField": 'reworkType',
                "allowEditing": true,
                "caption":   lang.REWORK_TYPE
            },
            {
                "alignment": 'center',  //can edit
                "dataField": 'operationHours',
                "allowEditing": true,
                "caption":   lang.OPERATION_HOURS
            },
            {
                "alignment": 'center',  //can edit
                "dataField": 'altOperation',
                "allowEditing": true,
                "caption":   lang.ALTERNATE_OPERATION
            },
            {
                "alignment": 'center',  //can edit
                "dataField": 'priorityOverrideType',
                "allowEditing": true,
                "caption":   lang.PRIORITY_OVERRIDE_TYPE
            },
            {
                "alignment":          'center',
                "dataField":          'preventIfPriorIncomplete',
                "caption":            lang.PREVENT_PROCESSING_IF_PRIOR_OPERATIONS_ARE_INCOMPLETE,
                "dataType":           'boolean',
                "width":              190,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventIfPriorIncomplete == 'T' || data.preventIfPriorIncomplete == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'opcodeRevision',
                "caption":      lang.OPERATION_CODE_REVISION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'fromHost',
                "caption":      lang.FROM_HOST,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostMrpType',
                "caption":      lang.HOST_MRP_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostOrganization',
                "caption":      lang.HOST_ORG,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostLastImportDate',
                "caption":      lang.HOST_IMPORT_DATE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModifiedStep',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModifiedStep',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'planApprovalStatus',
                "caption":      lang.PLAN_APPROVAL_STATUS,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',  //can edit
                "dataField": 'alternateGrp',
                "allowEditing": true,
                "caption":   lang.ALTERNATE_GROUP,
                "dataType":  'number'
            },
            {
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang.OPERATOR,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'goperationHistPk',
                "caption":      lang.PRIMARY_KEY_PK,
                "allowEditing": false,
                "dataType":     'number'
            },
            {
                "alignment":     'center', //can edit
                "dataField":     'stepQty',
                "allowEditing": true,
                "caption":       lang.STEP_QUANTITY,
                "dataType":      'number',
                "editorOptions": {
                    "min":  0,
                    "max":  9999999999.9999,
                    "step": .0001
                }

            }
        ];
        return columns;
    }

    isTrueValue(value) {
        return value && (value === 'T' || value === true);
    }

    setOpStepListGridData(stepList, fromChangeEvent?: boolean) {
        this.opStepListGridData.set(stepList);
        this.initOpStepListGridData.set(lodash.cloneDeep(stepList));
        this.setWorkOrderMaxStepAndSubStep(stepList);
        if (stepList && stepList.length > 0) {
            if(fromChangeEvent == false || !this.isValidOperationStepIndex(this.domain.workInstructions().selectedOperationStepIndex, stepList.length)){
                this.domain.workInstructions.update(wi => {
                    wi.selectedOperationStepIndex = 0;
                    return wi;
                });
            }
            this.domain.workInstructions.update(wi => {
                wi.selectedOperationStep = stepList[wi.selectedOperationStepIndex];
                return wi;
            });
            this.selectedStepIndex.set(this.domain.workInstructions().selectedOperationStepIndex);
            this.newRec.set(this.domain.workInstructions().selectedOperationStepIndex);
            this.selectedStep.set(stepList[this.domain.workInstructions().selectedOperationStepIndex]);
        } else {
            this.newRec.set(0);
            this.selectedStepIndex.set(0);
            this.selectedStep.set(null);
        }
    }

    isValidOperationStepIndex(selectedOperationStepIndex, gridDataLengh): boolean {
        return !isNullOrUndefined(selectedOperationStepIndex) && selectedOperationStepIndex >= 0 && selectedOperationStepIndex < gridDataLengh;
    }

    evaluateScreenIsViewOnly(): void {
        const wo = this.domain.workInstructions().selectedWo;
        const menuAccess = this.userData.menuAccessMap.SFEfrmSfeWorkInstructions822;
        if (this.objectIsEmpty(menuAccess) || menuAccess.accessType != 'E') {
            this.domain.screenIsViewOnly.set(true);
        } else if (wo) {
            const isNotOpen = this.checkWorkOrderNotOpen(wo);
            if (isNotOpen) {
                this.domain.screenIsViewOnly.set(true);
            } else if (this.domain.moduleSetupCanEdit === true && (wo.manufacturingPlanRequired == "F" || wo.planApprovalStatus != "APPROVED")) {
                this.domain.screenIsViewOnly.set(false);
            } else {
                this.domain.screenIsViewOnly.set(true);
            }
        }
    }

    activate(isFromNavigation?: boolean) {
        // Initialize the signal with current selectedWo
        if (this.domain.workInstructions() && this.domain.workInstructions().selectedWo) {
            this.selectedWoSignal.set(this.domain.workInstructions().selectedWo);
        }

        if (this.domain.workInstructions().selectedWo) {
            this.domain.auditTrailRouteRev = this.domain.workInstructions().selectedWo.auditTrailRevision;
            this.domain.maxRouteRev = this.domain.workInstructions().selectedWo.auditTrailRevision;
        } else {
            this.domain.auditTrailRouteRev = null;
            this.domain.maxRouteRev = null;
        }
        this.woOpStepRelGridCanEdit.set(this.gridCanEdit());
        this.workOrderStepGridContainer = GRID_CONTAINERS_GENERIC_NAMES.WO_OPERATION_STEP_GRID_CONTAINER;
        this.workOrderStepGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.WO_OPERATION_STEP_GRID_GENERIC_NAME;
        this.domain.canEditCurrentOperationStep = true;
        this.operationCodes.set([]);
        this.setGridConfig();
        if (this.userData.businessUnitObj.allowEditRouteFromHost == "F") {
            this.allowEditRouteFromHost.set(false);
        } else {
            this.allowEditRouteFromHost.set(true);
        }
        this.opStepListGridData.set([]);
        this.initOpStepListGridData.set([]);
        this.loadData(isFromNavigation);

        this.opRecordedEdited.set(false);
        this.opNewRecord.set(false);
        this.newRec.set(0);
        //this.continueModel = [];

        this.updatedOpSteps.set([]);
        this.copyStepsOption.set("routing");
        this.isAutoSaving.set(false);

        // update screenIsViewOnly based on current selected work orders status
        this.evaluateScreenIsViewOnly();

        this.serialNumbersGridData.set([]);
        this.assignedSerialNumbersGridData.set([]);
        const orderQty = this.domain.workInstructions().selectedWo.orderQty;
        this.stepQuantity.set(orderQty);
        this.prevStepQuantity.set(orderQty);
        this.selectCopyStepsGridData.set([]);
        this.isFetchByStep.set(false);
        this.serialOperationStepRelationList.set([]);
        this.isCopyStepOperation.set(false);
        this.assignSerialPkList.set([]);
        this.stepsToCopy.set([]);
        this.serialNumbersGridContainer = "serialNumbersGridContainer";
        this.serialNumbersGridConfig.set(this.getSerialNumbersGridConfigs());

    }

    addStepRelation() {
        //gridAddRow(this.workOrderStepGridContainer);
        let params = {
            "stepOrderSub":           1,
            //routeNumber: self.domain.routingData.routeCode.routeNumber,
            "altOperation":           "N",
            "operationStatus":        "W",
            "launchExternalType":     !this.domain.alwEditRouteInspStepOnly() ? "N" : "I",
            //routingSequenceId: self.domain.routingData.routeCode.routingSequenceId,
            "opControlInspection":    'F',
            "opControlManufacturing": 'F',
            "opControlOsp":           'F',
            "fromHost":               'F',
            "workOrder":              this.domain.workInstructions().selectedWo.workOrder,
            "reworkStep":             'F',
            "businessUnit":           this.userData.businessUnit,
            "hostItemId":             0,
            "RStatus":                'A',
            "stepOrderAttachmentGrp": 0,
            "stepOrderMtsn":          0,
            "text":                   "",
            "textEdited":             false,
            "stepQty":                this.domain.workInstructions().selectedWo.orderQty

        };
        const currentSelectedIndex = this.selectedStepIndex();
        const currentOpStepList = this.opStepListGridData();
        const newIndex = currentSelectedIndex != null ? currentSelectedIndex + 1 : currentOpStepList.length;

        const performAdd = () => {
            this.domain.recordEdited.set(true);
            this.opRecordedEdited.set(true);
            this.opNewRecord.set(true);
            this.checkIfNewRecord.set(true);
            this.selectedStepIndex.set(newIndex > currentOpStepList.length ? currentOpStepList.length : newIndex);
            this.opStepListGridData.update(list => {
                list.splice(this.selectedStepIndex(), 0, params);
                return list;
            });
            this.selectedStep.set(params);
            this.newRec.set(this.selectedStepIndex());
            const workOrderStepGrid = this.workOrderStepGridComponent();
            if (workOrderStepGrid) {
                let dataGrid = workOrderStepGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedStepIndex()]);
            }
            this.domain.workInstructions.update(wi => {
                wi.selectedOperationStepIndex = this.selectedStepIndex();
                wi.selectedOperationStep = params;
                return wi;
            });
            if (this.stepOrderAttachSettings()) {
                this.stepOrderAttachSettings.update(s => ({ ...s, attachmentGrp: 0 }));
            }
            this.getSpecificInstructionList(params);
        };

        if (this.domain.wiLockState.pendingSaveCount > 0) {
            performAdd();
        } else {
            const workOrder = this.domain.workInstructions().selectedWo?.workOrder;
            this.lockWorkInstruction(workOrder).then(lockStatus => {
                if (lockStatus && lockStatus.lockedBy === this.userData.loginId && lockStatus.lockedInOtherSession !== 'T') {
                    if (!this.domain.wiLockState.isStepOrderDirty) {
                        this.domain.wiLockState.pendingSaveCount++;
                    }
                    this.domain.wiLockState.isStepOrderDirty = true;
                    performAdd();
                }
            });
        }
    }

    RowValidation(data, applyingStepList) {
        if (this.checkIfNewRecord()) {
            this.checkIfNewRecord.set(false);
            // When auto-saving due to a grid selection event, don't stage the incomplete new row.
            // When the user explicitly clicks Save, allow the save to proceed.
            if (this.isAutoSaving()) {
                return;
            }
            return true;
        }
        let response = true;
        if (data.stepOrder) {
            if (data.operationCode) {
                const opStepList = this.opStepListGridData();
                var duplicate = 0;
                for (var i = 0; i < opStepList.length; i++) {
                    if (
                        (opStepList[i].stepOrder == data.stepOrder) &&
                        (opStepList[i].stepOrderSub == data.stepOrderSub)) {
                        duplicate++;
                    }
                }
                if (duplicate > 1) {
                    response = false;
                    this.warningMessage.set(this.lang().DUPLICATE_ROUTING_STEP);
                    showModal('#generalRoutingOpWarningModal');
                }
                // TCS-1980 Removing step hold validation
                // if (!applyingStepList && this.isStepOnHold(data, true)) {
                //     response = false;
                //     this.warningMessage = this.getVariMessage("YOU_CANNOT_UPDATE_A_STEP_ORDER_SUB_STEP_COMBINATION_TO_LESS_THAN_THE_CURRENT_HOLD_STEP_ORDER_1_SUB_STEP_ORDER_2");
                //     this.warningMessage = this.warningMessage.replace("%1%", lodash.get(this, "domain.workInstructions.selectedWo.holdStepOrder", 0));
                //     this.warningMessage = this.warningMessage.replace("%2%", lodash.get(this, "domain.workInstructions.selectedWo.holdStepOrderSub", 0));
                //     angular.element('#generalRoutingOpWarningModal').modal('show');
                // }
            } else {
                response = false;
                this.warningMessage.set(this.lang().BLANK_OPERATION_CODE);
                showModal('#generalRoutingOpWarningModal');
            }
        } else {
            response = false;
            this.warningMessage.set(this.lang().BLANK_STEP_ORDER);
            showModal('#generalRoutingOpWarningModal');
        }

        if (data.opControlInspection == "T" && data.launchExternalType != "I" && data.launchExternalType != "S") {
            response = false;
            this.warningMessage.set(this.lang().OPERATION_CODE_INSPECTION);
            showModal('#generalRoutingOpWarningModal');
        }

        if (data.opControlInspection != "T" && data.launchExternalType != "N" && data.launchExternalType != "P") {
            response = false;
            this.warningMessage.set(this.lang().OPERATION_CODE_NOT_INSPECTION);
            showModal('#generalRoutingOpWarningModal');
        }

        if (this.domain.workInstructions().selectedWo.planNumber !== 0) {
            response = response && this.opStepListValid(data, applyingStepList);
        }

        let len = this.serialNumbersGridData()?.length;
        if (!(data.stepQty > 0 && data.stepQty <= this.domain.workInstructions().selectedWo.orderQty && ((len && Number.isInteger(data.stepQty)) || !len))) {
            // checkWordOrder will be replaced by serialize and non serialize condition
            response = false;
            this.setStepQuantityWarningMessage();

            const workOrderStepGrid = this.workOrderStepGridComponent();
            let row = workOrderStepGrid?.getGridInstance().getSelectedRowsData();
            let fieldName = "stepQty";
            this.showWarningMessage(this.warningMessage()).then(() => {
                this.focusCellByStepQuantity(fieldName, this.selectedStep());
            });
        }

        return response;
    }

    setStepQuantityWarningMessage() {
        const assignedSerialData = this.assignedSerialNumbersGridData();
        const stepQty = this.domain.workInstructions().selectedWo?.stepQty;
        if ((this.domain.workInstructions().selectedWo.traceByInventoryItemNumber === "T" || assignedSerialData === null || assignedSerialData.length === 0)
            && stepQty != null && parseInt(stepQty.toString()) !== stepQty) {
                this.warningMessage.set(this.getVariMessage('PLEASE_ENTER_A_VALID_STEP_QUANTITY_FOR_SERIALIZED_WO'));
        } else {
            this.warningMessage.set(this.getVariMessage('PLEASE_ENTER_A_VALID_STEP_QUANTITY_FOR_NON_SERIALIZED_WO'));
        }
    }

    focusCellByStepQuantity(field, taskPlan) {
        const workOrderStepGrid = this.workOrderStepGridComponent();
        let dataGrid = workOrderStepGrid?.getGridInstance();

        let rowIndex = dataGrid.getRowIndexByKey(taskPlan);
        let cellElement = dataGrid.getCellElement(rowIndex, field);

        if (rowIndex >= 0) {
            dataGrid.focus(cellElement);
            dataGrid.editCell(rowIndex, field);
            dataGrid.selectRowsByIndexes([rowIndex]);
        }
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    saveStepRelation(newSelectedRow) {
        const workOrderStepGrid = this.workOrderStepGridComponent();
        if (!workOrderStepGrid) return;

        let dataGrid = workOrderStepGrid.getGridInstance();
        dataGrid.saveEditData().then(() => {
            const currentSelectedStep = this.selectedStep();
            if (this.RowValidation(currentSelectedStep, false)) {
                TipAttachmentBarComponent.saveAttachmentBars(this.allAttachmentBarSettings()).then(() => {
                    //needed for only sending over edited records moving record edited and new rec checks to this method
                    const updatedStep = { ...currentSelectedStep };
                    updatedStep.operationStatus = updatedStep.altOperation == 'N' ? 'W' : 'A';
                    updatedStep.planApprovalStatus = "NEW";
                    this.selectedStep.set(updatedStep);

                    if (this.serialNumbersGridData().length !== 0 && updatedStep.stepQty < this.domain.workInstructions().selectedWo.orderQty) {
                        this.isCopyStepOperation.set(false);
                        this.showSerialNumberCompletionModal();
                    }
                    this.updateSaveStepsList(updatedStep);
                    if (this.isAutoSaving()) {
                        this.isAutoSaving.set(false);
                        this.updateSelectedData(newSelectedRow, this);
                    }
                    this.newRec.set(this.selectedStepIndex());
                });
            } else if (this.isAutoSaving()) {
                this.isAutoSaving.set(false);
                this.newRec.set(this.selectedStepIndex());
                dataGrid.selectRowsByIndexes([this.selectedStepIndex()]);
            }
        });
    }

    updateSaveStepsList(selectedStep) {
        if (this.opNewRecord() == true) {
            this.updatedOpSteps.update(steps => {
                steps.push(lodash.cloneDeep(selectedStep));
                return steps;
            });
        } else {
            const currentUpdatedSteps = this.updatedOpSteps();
            let recordAdded = false;
            for (var i = 0; i < currentUpdatedSteps.length; i++) {
                if (currentUpdatedSteps[i].groupId == selectedStep.groupId) {
                    currentUpdatedSteps[i] = lodash.cloneDeep(selectedStep);
                    recordAdded = true;
                    break;
                }
            }
            if (recordAdded == false) {
                currentUpdatedSteps.push(lodash.cloneDeep(selectedStep));
            }
        }
        // Enable Apply button since we now have pending work order changes.
        // Do NOT call releaseLockAndMarkClean here — that would drop pendingSaveCount
        // to 0, releasing the WI lock and disabling button9 and Apply button.
        this.domain.recordEdited.set(true);
        this.selectedStepCopy.set(null);
        this.opRecordedEdited.set(false);
        this.opNewRecord.set(false);
    }

    updateStepQuantity() {
        const currentStepQty = this.stepQuantity();
        const previousStepQty = this.prevStepQuantity();
        if (!(currentStepQty > 0 && currentStepQty <= this.domain.workInstructions().selectedWo.orderQty)) {
            this.setStepQuantityWarningMessage();
            this.showWarningMessage(this.warningMessage());
        } else {
            if (previousStepQty !== currentStepQty) {
                this.prevStepQuantity.set(currentStepQty);
                this.enableEditOption.set(true);
            } else {
                return;
            }
        }
    }

    rowCancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.allAttachmentBarSettings()).then(() => {
            if (this.opNewRecord() == true) {
                const currentStepIndex = this.selectedStepIndex();
                this.opStepListGridData.update(list => {
                    list.splice(currentStepIndex, 1);
                    return list;
                });
                const updatedList = this.opStepListGridData();
                if (updatedList.length > 0) {
                    if (currentStepIndex == 0) {
                        const firstStep = updatedList[0];
                        this.selectedStep.set(firstStep);
                        this.domain.workInstructions.update(wi => {
                            wi.selectedOperationStepIndex = 0;
                            wi.selectedOperationStep = firstStep;
                            return wi;
                        });
                    } else {
                        const newIndex = currentStepIndex - 1;
                        this.selectedStepIndex.set(newIndex);
                        this.newRec.set(newIndex);
                        const newSelectedStep = updatedList[newIndex];
                        this.selectedStep.set(newSelectedStep);
                        this.domain.workInstructions.update(wi => {
                            wi.selectedOperationStepIndex = newIndex;
                            wi.selectedOperationStep = newSelectedStep;
                            return wi;
                        });
                    }
                    const workOrderStepGrid = this.workOrderStepGridComponent();
                    if (workOrderStepGrid) {
                        let dataGrid = workOrderStepGrid.getGridInstance();
                        dataGrid.selectRows([this.selectedStep()], false);
                    }
                }
            } else {
                this.selectedStep.set(this.selectedStepCopy());
                this.opStepListGridData.update(list => {
                    const newList = [...list];
                    newList[this.selectedStepIndex()] = this.selectedStepCopy();
                    return newList;
                });
                this.domain.workInstructions.update(wi => {
                    wi.selectedOperationStepIndex = this.selectedStepIndex();
                    wi.selectedOperationStep = this.selectedStep();
                    return wi;
                });
                this.getOperationNotesData(this.selectedStep());
            }

            // Only release the WI lock if there are no staged changes waiting for Apply.
            // If updatedOpSteps has entries, keep the lock so Apply button stays enabled.
            if (this.updatedOpSteps().length > 0) {
                this.selectedStepCopy.set(null);
                this.opRecordedEdited.set(false);
                this.opNewRecord.set(false);
            } else {
                this.releaseLockAndMarkClean(
                    'Step Order',
                    () => this.domain.wiLockState.isStepOrderDirty,
                    (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
                    () => {
                        this.selectedStepCopy.set(null);
                        this.opRecordedEdited.set(false);
                        this.opNewRecord.set(false);
                    }
                );
            }
        });
    }

    deleteStepRelation() {
        const currentSelectedStep = this.selectedStep();
        let request: NonconformanceGetRequestDTO = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "workOrder":      currentSelectedStep.workOrder,
            "operationCode":  currentSelectedStep.operationCode,
            "stepOrder":      currentSelectedStep.stepOrder,
            "stepOrderSub":   currentSelectedStep.stepOrderSub
        };
        this.nonconformanceService.getNcRecordList(request)
            .subscribe(data => {
                let doesNcExist = false;
                if(!data.message) {
                    for(var i = 0;i < data.ncList.length; i++) {
                        if(data.ncList[i].ncStatus != 'VD') {
                            doesNcExist = true;
                        }
                    }
                }
                if (doesNcExist) {
                    this.tipSharedService.messageDialogBoxService.show(this.lang().NC_RECORDS_ASSOCIATED_SO_OPERATION_STEP_CANNOT_BE_DELETED, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    const performDelete = () => {
                        this.domain.recordEdited.set(true);
                        const stepToDelete = { ...currentSelectedStep };
                        stepToDelete.RStatus = 'I';
                        stepToDelete.planApprovalStatus = "NEW";
                        this.deletedStepRelationList.update(list => [...list, stepToDelete]);
                        this.updateSaveStepsList(stepToDelete);
                        this.clearUpdatedOpStepsList(stepToDelete);

                        const selectedIndex = this.selectedStepIndex();
                        this.opStepListGridData.update(list => {
                            const newList = [...list];
                            newList.splice(selectedIndex, 1);
                            return newList;
                        });

                        const opStepList = this.opStepListGridData();
                        if (opStepList.length > 0) {
                            if (selectedIndex == 0) {
                                this.selectedStep.set(opStepList[0]);
                                this.domain.workInstructions.update(wi => {
                                    wi.selectedOperationStepIndex = 0;
                                    wi.selectedOperationStep = opStepList[0];
                                    return wi;
                                });
                            } else {
                                const newIndex = selectedIndex - 1;
                                this.selectedStepIndex.set(newIndex);
                                this.newRec.set(newIndex);
                                this.selectedStep.set(opStepList[newIndex]);
                                this.domain.workInstructions.update(wi => {
                                    wi.selectedOperationStepIndex = newIndex;
                                    wi.selectedOperationStep = opStepList[newIndex];
                                    return wi;
                                });
                            }
                            const workOrderStepGrid = this.workOrderStepGridComponent();
                            let dataGrid = workOrderStepGrid?.getGridInstance();
                            dataGrid?.selectRows([this.selectedStep()], false);
                        }
                    };

                    if (this.domain.wiLockState.pendingSaveCount > 0) {
                        performDelete();
                    } else {
                        const workOrder = this.domain.workInstructions().selectedWo?.workOrder;
                        this.lockWorkInstruction(workOrder).then(lockStatus => {
                            if (lockStatus && lockStatus.lockedBy === this.userData.loginId && lockStatus.lockedInOtherSession !== 'T') {
                                if (!this.domain.wiLockState.isStepOrderDirty) {
                                    this.domain.wiLockState.pendingSaveCount++;
                                }
                                this.domain.wiLockState.isStepOrderDirty = true;
                                performDelete();
                            }
                        });
                    }
                }
            });
    }

    applyRequest() {
        this.warningMessage.set(this.lang().APPLY_SESSION_CHANGES);
        this.continueModel.set(() => this.applyStepRelation());
        showModal('#yesRoutingOpWarningModal');
    }

    applyStepRelation() {
        var allowSave = true;
        const opStepList = this.opStepListGridData();
        if (!this.validateOperationStepsList(opStepList)) {
            return;
        }
        for (var i = 0; i < opStepList.length; i++) {
            if (!this.RowValidation(opStepList[i], true)) {
                allowSave = false;
            }
        }

        if (allowSave == true) {
            let params = {
                "businessUnit":                 this.userData.businessUnit,
                "isNew":                        false,
                "workOrderRecord":              this.convertDatesForServer(this.domain.workInstructions().selectedWo),
                "woOperationStepsList":         this.updatedOpSteps(),
                "initWoOperationStepsList":     this.initOpStepListGridData(),
                //skip adding a template
                "skipSpecificRouting":          true,
                "cloneInstructions":            true,
                "fromSfeWorkInstructionScreen": true,
                "serialOperationStepRelationList": this.serialOperationStepRelationList()

            };
            params.workOrderRecord.workOrderRevision = -1;
            this.angularDataService.saveOrUpdateWorkOrderData(params).pipe(map(response => response.body))
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('operationList: ', data);
                    if (data.message) {
                        this.warningMessage.set(data.message);
                        showModal('#generalRoutingOpWarningModal');
                    } else {
                        this.updateDmWhereUsedList();
                        if (this.domain.newRecord == true) {
                            this.domain.current.gridResults.push(data.workOrder);

                            this.domain.current.recordIndex = (this.domain.current.gridResults.length - 1);
                        } else {
                            this.domain.current.gridResults[this.domain.current.recordIndex] = data.workOrder;
                        }
                        let manufacturingPlanRequired = lodash.cloneDeep(this.domain.workInstructions().selectedWo.manufacturingPlanRequired);
                        this.domain.workInstructions.update(wi => {
                            // Preserve change comments fields — server response for operation steps
                            // does not include them, but they must stay in sync with header to
                            // avoid falsely enabling the Change Comments Save button.
                            const savedChangeCommentsText = wi.header.changeCommentsText;
                            const savedChangeCommentsMtsn = wi.header.changeCommentsMtsn;
                            const savedAttachGrp = wi.header.attachGrpChangeComments;
                            wi.selectedWo = data.workOrder;
                            wi.selectedWo.manufacturingPlanRequired = manufacturingPlanRequired;
                            wi.selectedWo.changeCommentsText = savedChangeCommentsText;
                            wi.selectedWo.changeCommentsMtsn = savedChangeCommentsMtsn;
                            wi.selectedWo.attachGrpChangeComments = savedAttachGrp;
                            return wi;
                        });
                        this.convertDates(this.domain.workInstructions().selectedWo);
                        this.domain.auditTrailRouteRev = this.domain.workInstructions().selectedWo.auditTrailRevision;
                        this.domain.maxRouteRev = this.domain.workInstructions().selectedWo.auditTrailRevision;
                        this.opStepListGridData.set(data.woOperationStepsList || []);
                        this.initOpStepListGridData.set(lodash.cloneDeep(data.woOperationStepsList || []));
                        this.setWorkOrderMaxStepAndSubStep(this.opStepListGridData());
                        this.setUpdatedWoValuesInWorkOrderList(this.domain.workInstructions().selectedWo);
                        this.domain.newRecord = false;
                        this.releaseLockAndMarkClean(
                            'Step Order',
                            () => this.domain.wiLockState.isStepOrderDirty,
                            (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
                            () => {
                                this.domain.recordEdited.set(false);
                                this.opNewRecord.set(false);
                                this.opRecordedEdited.set(false);
                            }
                        );

                        const opStepList = this.opStepListGridData();
                        const currentSelectedStep = this.selectedStep();
                        for (var j = 0; j < opStepList.length; j++) {
                            if (currentSelectedStep.stepOrder == opStepList[j].stepOrder) {
                                this.selectedStepIndex.set(j);
                            }
                        }

                        const selectedIndex = this.selectedStepIndex();
                        this.selectedStep.set(opStepList[selectedIndex]);
                        this.domain.workInstructions.update(wi => {
                            wi.selectedOperationStepIndex = selectedIndex;
                            wi.selectedOperationStep = opStepList[selectedIndex];
                            return wi;
                        });
                        this.newRec.set(selectedIndex);
                        this.updatedOpSteps.set([]);

                        if (data.workOrder && data.workOrder.planApprovalStatus) {
                            this.setWorkOrderApprovalStatus(data.workOrder.planApprovalStatus);
                        }

                        this.isFetchByStep.set(true);
                        this.loadAssignedSerialNumbersForOperationStep();
                    }
                });
        }
    }

    setUpdatedWoValuesInWorkOrderList(updatedWo) {
        if (!(this.domain.workInstructions().workOrderList && this.domain.workInstructions().workOrderList.length > 0)) {
            return;
        }
        let selectedWo = this.domain.workInstructions().workOrderList[this.domain.workInstructions().selectedWoIndex];
        selectedWo.auditTrailRevision = updatedWo.auditTrailRevision;
        selectedWo.whoModifiedRouting = updatedWo.whoModifiedRouting;
        selectedWo.dateModifiedRouting = updatedWo.dateModifiedRouting;
        selectedWo.workOrderRevision = updatedWo.workOrderRevision;
    }

    setWorkOrderApprovalStatus(status) {
        this.domain.workInstructions.update(wi => {
            wi.header.approvalStatus = status;
            if (wi.workOrderList && wi.workOrderList.length > 0) {
                wi.workOrderList[wi.selectedWoIndex].planApprovalStatus = status;
            }
            return wi;
        });
    }

    modelClickYes() {
        const continueFunc = this.continueModel();
        if (continueFunc) {
            continueFunc();
        }
    }

    cancelRequest() {
        this.warningMessage.set(this.lang().CANCEL_SESSION_CHANGES);
        this.continueModel.set(() => this.cancelStepRelation());
        showModal('#yesRoutingOpWarningModal');
    }

    cancelStepRelation() {
        this.releaseLockAndMarkClean(
            'Step Order',
            () => this.domain.wiLockState.isStepOrderDirty,
            (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
            () => {
                this.domain.recordEdited.set(false);
                this.opNewRecord.set(false);
                this.opRecordedEdited.set(false);
            }
        );
        this.opStepListGridData.set([]);
        this.initOpStepListGridData.set([]);
        this.domain.workInstructions.update(wi => { wi.header.approvalStatus = "APPROVED"; return wi; });
        this.deletedStepRelationList.set([]);
        this.activate();
    }

    isOperationStepReadOnly(operationStep) {
        const planApprovalStatus = this.domain.workInstructions()?.selectedWo?.planApprovalStatus ?? "APPROVED";
        const result = planApprovalStatus != 'NEW'
            || this.domain.screenIsViewOnly()
            || !operationStep
            || (operationStep.fromHost == "T" && !this.allowEditRouteFromHost())
            || (operationStep.operationStatus != 'W' && operationStep.operationStatus != 'A')
            || (this.opRecordedEdited() && operationStep != this.selectedStep());
        return result;
    }

    isStepOnHold(operationStep, ignoreOpRecordEdited) {
        return (ignoreOpRecordEdited || !this.opRecordedEdited()) // if record is in edit mode then don't prevent, validation will handle this
            && !this.isEditableBasedOnHoldStep(operationStep);
    }

    isEditableBasedOnHoldStep (operationSteps ) {
        if (!operationSteps) {
            operationSteps = lodash.get(this.domain, "workInstructions.selectedOperationStep", null);
        }
        return (this.domain.workInstructions() && this.domain.workInstructions().queryType == 'routing') || ((!lodash.get(operationSteps, "gworkOrderOperStepsPk", 0)
                    || !this.isOperationStepOnHold(operationSteps)));
    }

    allowGridUpdate() {
        return this.domain.workInstructions().selectedWo.planApprovalStatus == 'NEW' && !this.domain.screenIsViewOnly() && !this.domain.workInstructions().selectedWo.changeEventParentWorkOrder;
    }

    woGetListGridConfigs() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.workOrderStepGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true
        };

        gridConfig.scrolling = {
            "mode": "standard",
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            const newRecValue = self.newRec();
            if (keys.length == 0 && (!newRecValue || newRecValue == -1)) {
                e.component.selectRowsByIndexes([0]);
                self.selectedStepIndex.set(0);
                const opStepList = self.opStepListGridData();
                self.selectedStep.set(opStepList[0]);
                self.domain.workInstructions.update(wi => {
                    wi.selectedOperationStepIndex = 0;
                    wi.selectedOperationStep = opStepList[0];
                    return wi;
                });
                self.getSpecificInstructionList(this.selectedStep());
            } else if (self.isAutoSaving() == false) {
                e.component.selectRowsByIndexes([newRecValue]);
            }
            const wiForFlag = self.domain.workInstructions();
            let flag = !wiForFlag || !wiForFlag.selectedWo ? true : wiForFlag.selectedWo.planNumber !== 0;
            e.component.columnOption("alternateGrp", "visible", flag);
            e.component.columnOption("alternateGrp", "showInColumnChooser", flag);
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData[0] == self.selectedStep()) {
                return;
            }
            if (self.opRecordedEdited()) {
                self.isAutoSaving.set(true);
                self.saveStepRelation(e.selectedRowsData[0]);
            } else {
                self.updateSelectedData(e.selectedRowsData[0], self);
                self.loadAssignedSerialNumbersForOperationStep();
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.getSpecificInstructionList(self.selectedStep());
            }
        };

        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.key && e.key.fromHost == "T" && !this.allowEditRouteFromHost()) {
                e.rowElement.classList.add('disabled-row')
            }
        };

        gridConfig.onInitNewRow = (e) => {
            e.data.stepOrderSub = 1;
            //e.data.routingNumber = this.domain.routingData.routeCode.routingNumber;
            e.data.altOperation = "N";
            e.data.launchExternalType = !self.domain.alwEditRouteInspStepOnly() ? "N" : "I";
            //e.data.routingSequenceId = this.domain.routingData.routeCode.routingSequenceId;
            e.data.opControlInspection = 'F';
            e.data.opControlManufacturing = 'F';
            e.data.opControlOsp = 'F';
            e.data.fromHost = 'F';
            e.data.operationStatus = 'W';
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (!this.allowGridUpdate() || (e.key && e.key.fromHost == "T" && !this.allowEditRouteFromHost())
            || (e.key && e.key.operationStatus != 'W' && e.key.operationStatus != 'A')
            || this.isStepOnHold(e.key, false)   // commenting out this condition for TFS 2319894 (e.key.allowGroupOpCompletion && e.key.allowGroupOpCompletion === "T")
            || (e.key.reqSfeWitness && e.key.reqSfeWitness !== "N") || (e.column.dataField === "stepQty" && e.key && e.key.operationStatus != 'W')) {
                e.cancel = true;
            }
        };

        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && e.data != self.selectedStep()) {
                const newRecIndex = self.opStepListGridData().indexOf(e.data);
                self.newRec.set(newRecIndex);
                e.component.selectRowsByIndexes([newRecIndex]);
            }
        };

        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            $.each(columns, function (index, col) {
                if (col.dataField === 'launchExternalType') {
                    let dropDownList = [
                        { "key": 'N', "value": 'N' },
                        { "key": 'I', "value": 'I' },
                        { "key": 'S', "value": 'S' }
                    ];
                    if (self.domain.alwEditRouteInspStepOnly()) {
                        dropDownList.shift();
                    }
                    col.lookup = {
                        "dataSource":  dropDownList,
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                    col.cellTemplate = (container, options: any) => {
                        container.append(options.data.launchExternalType ? options.data.launchExternalType : '');
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                }
                if (col.dataField === 'altOperation') {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'Y', "value": 'Y' },
                            { "key": 'N', "value": 'N' },
                        ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                    col.cellTemplate = (container, options: any) => {
                        container.append(options.data.altOperation ? options.data.altOperation : '');
                        let additionalCondition: any = self.domain.workInstructions().selectedWo.planNumber !== 0 && options.data.alternateGrp;
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition);
                    };
                }
                // if (col.dataField === 'operationCode') {
                //     col.cellTemplate = (container, options) => {
                //         if (options.data.operationCode) {
                //             container.append(`${options.data.operationCode} `);
                //         } else {
                //             container.append(`${""} `);
                //         }
                //         if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                //             container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openOperationFindForm(${options.rowIndex})"></i>`)(self.scope));
                //         }
                //     };
                // }
                // if ( col.dataField === 'deptCode' ) {
                //     col.cellTemplate = (container, options) => {
                //         if (options.data.deptCode) {
                //             container.append(`${options.data.deptCode}`);
                //         } else {
                //             container.append(`${""} `);
                //         }
                //         self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                //         if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                //             container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openDepartmentFind(${options.rowIndex})"></i>`)(self.scope));
                //         }
                //     };
                //     col.editCellTemplate = (cellElement, options) => {
                //         $('<div>')
                //             .appendTo(cellElement)
                //             .dxTextBox({
                //                 "value":     options.data.deptCode,
                //                 "inputAttr": {
                //                     'style': "text-transform: uppercase"
                //                 },
                //                 "readOnly":       !self.canEditOpStep(self, options.data),
                //                 "onValueChanged": (e) => {
                //                     if (!self.opRecordedEdited) {
                //                         self.selectedStepCopy = lodash.cloneDeep(self.selectedStep);
                //                     }
                //                     options.setValue(e.value ? e.value.toUpperCase() : '');
                //                     options.data.deptCode = e.value ? e.value.toUpperCase() : '';
                //                     self.opRecordedEdited = true;
                //                 }
                //             });
                //         if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                //             let template = "";
                //             template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                //                     style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openDepartmentFind(${options.rowIndex})">`;
                //             template += `</i>`;
                //             cellElement.append(self.$compile(template)(self.scope));
                //         }
                //     };
                // }
                // if ( col.dataField === 'workCenter' ) {
                //     col.cellTemplate = (container, options) => {
                //         if (options.data.workCenter) {
                //             container.append(`${options.data.workCenter}`);
                //         } else {
                //             container.append(`${""} `);
                //         }
                //         self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                //         if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                //             container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.workCenterFind(${options.rowIndex})"></i>`)(self.scope));
                //         }
                //     };
                //     col.editCellTemplate = (cellElement, options) => {
                //         $('<div>')
                //             .appendTo(cellElement)
                //             .dxTextBox({
                //                 "value":     options.data.workCenter,
                //                 "inputAttr": {
                //                     'style': "text-transform: uppercase"
                //                 },
                //                 "readOnly":       !self.canEditOpStep(self, options.data),
                //                 "onValueChanged": (e) => {
                //                     if (!self.opRecordedEdited) {
                //                         self.selectedStepCopy = lodash.cloneDeep(self.selectedStep);
                //                     }
                //                     options.setValue(e.value ? e.value.toUpperCase() : '');
                //                     options.data.workCenter = e.value ? e.value.toUpperCase() : '';
                //                     self.opRecordedEdited = true;
                //                 }
                //             });
                //         if (options.data.businessUnit == self.userData.businessUnit && !self.domain.screenIsViewOnly) {
                //             let template = "";
                //             template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback"
                //                 style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.workCenterFind(${options.rowIndex})">`;
                //             template += `</i>`;
                //             cellElement.append(self.$compile(template)(self.scope));
                //         }
                //     };
                // }
                if (col.dataField === 'stepOrder') {
                    col.cellTemplate = (container, options: any) => {
                        container.append(options.data.stepOrder ? options.data.stepOrder : '');
                        let additionalCondition = self.domain.workInstructions().selectedWo.planNumber !== 0 && options.data.alternateGrp;
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition);
                    };
                }
                if (col.dataField === 'stepOrderSub') {
                    col.cellTemplate = (container, options: any) => {
                        container.append(options.data.stepOrderSub ? options.data.stepOrderSub : '');
                        let additionalCondition = self.domain.workInstructions().selectedWo.planNumber !== 0 && options.data.alternateGrp;
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition);
                    };
                }
                if (col.dataField === 'alternateGrp') {
                    col.cellTemplate = (container, options: any) => {
                        container.append(options.data.alternateGrp ? options.data.alternateGrp : '');
                        let additionalCondition = (self.domain.workInstructions().selectedWo.planNumber !== 0 && options.data.altOperation !== 'Y')
                            || self.domain.workInstructions().selectedWo.planNumber === 0;
                        //self.checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition);
                    };
                }
                if (col.dataField === 'opControlOsp') {
                    col.cellTemplate = (container, options: any) => {
                        container.append(options.data.opControlOsp ? options.data.opControlOsp : '');
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                }
                if (col.dataField === 'reworkStep') {
                    col.cellTemplate = (container, options: any) => {
                        container.append(options.data.reworkStep ? options.data.reworkStep : '');
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                }
                if (col.dataField === 'reworkType') {
                    col.cellTemplate = (container, options: any) => {
                        container.append(options.data.reworkType ? options.data.reworkType : '');
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                }
                if (col.dataField === 'operationHours') {
                    col.cellTemplate = (container, options: any) => {
                        container.append(options.data.operationHours ? options.data.operationHours : '');
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                }
                if (col.dataField === 'priorityOverrideType') {
                    col.cellTemplate = (container, options: any) => {
                        container.append(options.data.priorityOverrideType ? options.data.priorityOverrideType : '');
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                }
                if (col.dataField === 'stepOrderDesc') {
                    col.cellTemplate = (container, options: any) => {
                        container.append(options.data.stepOrderDesc ? options.data.stepOrderDesc : '');
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.row) {
                if (e.dataField !== "operationCode") {
                    e.editorOptions.onValueChanged = function (args) {
                        $log.info('onValueChanged', args);
                        if (self.opRecordedEdited() == false) {
                            self.acquireLockAndMarkDirty(
                                'Step Order',
                                () => self.domain.wiLockState.isStepOrderDirty,
                                (value) => { self.domain.wiLockState.isStepOrderDirty = value; },
                                () => self.domain.screenIsViewOnly(),
                                () => { self.selectedStepCopy.set(lodash.cloneDeep(self.selectedStep())); }
                            );
                        }
                        if (e.dataField == "altOperation") {
                            e.row.data.altOperation = args.value;
                        }
                        e.setValue(args.value);
                        self.domain.recordEdited.set(true);
                        self.opRecordedEdited.set(true);
                    };
                    if (e.row) {
                        if (e.dataField == 'stepOrder') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data)
                            || (self.domain.workInstructions().selectedWo.planNumber !== 0 && !!e.row.data.alternateGrp);
                        } else if (e.dataField == 'stepOrderDesc') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data);
                        } else if (e.dataField == 'stepOrderSub') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data)
                            || (self.domain.workInstructions().selectedWo.planNumber !== 0 && !!e.row.data.alternateGrp);
                        } else if (e.dataField == 'operationStatus') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data);
                        } else if (e.dataField == 'launchExternalType') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data);
                        } else if (e.dataField == 'opControlOsp') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data);
                        } else if (e.dataField == 'deptCode') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data);
                        } else if (e.dataField == 'workCenter') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data);
                        } else if (e.dataField == 'reworkStep') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data);
                        } else if (e.dataField == 'reworkType') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data);
                        } else if (e.dataField == 'operationHours') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data);
                        } else if (e.dataField == 'altOperation') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data)
                            || (self.domain.workInstructions().selectedWo.planNumber !== 0 && !!e.row.data.alternateGrp);
                        } else if (e.dataField == 'priorityOverrideType') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data);
                        } else if (e.dataField == 'alternateGrp') {
                            e.editorOptions.readOnly = !self.canEditOpStep(self, e.row.data)
                            || self.domain.workInstructions().selectedWo.planNumber === 0
                            || (self.domain.workInstructions().selectedWo.planNumber !== 0 && !!e.row.data.alternateGrp);
                        }
                    }
                }
            }
        };

        return gridConfig;
    }

    openFindFormFromGridRow(options: any): void {
        let index = options.rowIndex;
        if(this.opRecordedEdited() && index != this.selectedStepIndex()) {
            return;
        }
        switch(options.column.name) {
            case "deptCode":
                this.openDepartmentFind(index);
                break;
            case "workCenter":
                this.workCenterFind(index);
                break;
            case "operationCode":
                this.openOperationFindForm(index);
                break;
        }
    }

    checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition) {
        if (!self.canEditOpStep(self, options.data) || additionalCondition) {
            container.classList.addClass('readonly');
        } else {
            container.classList.remove('readonly');
        }
    }

    showFindFormEllipses(options: any): boolean {
        return options.data.businessUnit == this.userData.businessUnit && !this.isScreenReadOnly()
    }

    openOperationFindForm(index) {
        const workOrderStepGrid = this.workOrderStepGridComponent();
        let datagrid = workOrderStepGrid?.getGridInstance();
        this.gridKey = datagrid.getKeyByRowIndex(index);
        if (this.isOperationStepReadOnly(this.gridKey) || !this.canEditOpStep(this, this.gridKey) || !this.isEditableBasedOnHoldStep (this.gridKey)) {
            return;
        }
        const opStepList = this.opStepListGridData();
        const gridKeyIndex = opStepList.indexOf(this.gridKey);
        this.selectedStepIndex.set(gridKeyIndex);
        this.selectedStep.set(this.gridKey);
        this.domain.workInstructions.update(wi => {
            wi.selectedOperationStepIndex = gridKeyIndex;
            wi.selectedOperationStep = this.gridKey;
            return wi;
        });
        datagrid.selectRows([this.gridKey], false);
        this.lookUpParams.update(p => ({
            ...p,
            appliesTo: ['APPLIES_TO_MFG'],
            ...(this.domain.alwEditRouteInspStepOnly() ? { launchExternalTypeList: this.domain.allowedOpMethods } : {})
        }));

        this.operationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    selectOperationFind (rows) {
        // this.findFormLoaded.operationFindForm = false;
        if (rows && rows.length > 0 && rows[0] && rows[0].operationCode) {
            if (!this.opRecordedEdited()) {
                this.acquireLockAndMarkDirty(
                    'Step Order - Operation Selection',
                    () => this.domain.wiLockState.isStepOrderDirty,
                    (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
                    () => this.domain.screenIsViewOnly(),
                    () => { this.selectedStepCopy.set(lodash.cloneDeep(this.selectedStep())); }
                );
            }
            this.gridKey.operationCode = rows[0].operationCode;
            this.gridKey.operationDesc = rows[0].operationDesc;
            this.gridKey.opcodeRevision = rows[0].revision;
            this.gridKey.opControlInspection = rows[0].opControlInspection;
            this.gridKey.opControlManufacturing = rows[0].opControlManufacturing;
            this.gridKey.opControlOsp = rows[0].opControlOsp;
            this.gridKey.reworkStep = rows[0].reworkStep;
            this.gridKey.launchExternalType = rows[0].launchExternalType;
            this.gridKey.planNumber = rows[0].planNumber;
            this.gridKey.planRevision = rows[0].planRevision;
            this.gridKey.goperationHistPk = rows[0].goperationHistPk;
            this.opRecordedEdited.set(true);
            this.domain.recordEdited.set(true);
        }
    }

    getRouteCodeData() {
        if (this.domain.workInstructions().selectedWo && this.domain.auditTrailRouteRev <= this.domain.workInstructions().selectedWo.auditTrailRevision && this.domain.auditTrailRouteRev != null) {
            let params = {
                "workOrder":    this.domain.workInstructions().selectedWo.workOrder,
                "auditTrailRevision":     this.domain.auditTrailRouteRev,
                "businessUnit": this.userData.businessUnit
            };

            return firstValueFrom(this.angularDataService.getWoOpStepRel(params).pipe(map(response => response.body)))
                .then(data => {
                    $log.info('operationList: ', data);
                    if (data.message) {
                        this.warningMessage.set(data.message);
                        showModal('#generalRoutingOpWarningModal');
                    } else {
                        this.opStepListGridData.set(data.woOpStepList || []);
                        this.initOpStepListGridData.set(lodash.cloneDeep(data.woOpStepList || []));
                        this.setWorkOrderMaxStepAndSubStep(data.woOpStepList || []);
                        if (data.woOpStepList && data.woOpStepList.length > 0) {
                            this.selectedStepIndex.set(0);
                            this.selectedStep.set(data.woOpStepList[0]);
                            this.domain.workInstructions.update(wi => {
                                wi.selectedOperationStepIndex = 0;
                                wi.selectedOperationStep = data.woOpStepList[0];
                                return wi;
                            });
                            this.newRec.set(0);
                            this.loadAssignedSerialNumbersForOperationStep();
                        }
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    setGridConfig() {
        if (!this.gridListConfig()) {
            this.gridListConfig.set(this.woGetListGridConfigs());
        } else {
            // const workOrderStepGrid = this.workOrderStepGridComponent();
            // let datagrid = workOrderStepGrid?.getGridInstance();
            // if (datagrid) {
            //     datagrid.beginUpdate();
            //     datagrid.option('editing.allowUpdating', this.domain.workInstructions.selectedWo.planApprovalStatus == 'NEW');
            //     datagrid.endUpdate();
            // }
        }
    }

    getOperationNotesData(data) {
        // if (this.opStepListGridData) {
        //     let request = {
        //         "stepSn": data.stepSn,
        //         "businessUnit": this.userData.businessUnit
        //     }

        //     this.workOrderStepRelationService.getOperationNotes(request)
        //         .then(data1 => {
        //             $log.info('Received: ', data1);
        //             if (data1.message && data1.messageType == 'ERROR') {
        //                 self.$state.go('error', { data: data1.message });
        //             }
        //             else {
        //                 this.operationNotes = data1;
        //                 this.stepOrderAttachSettings.attachmentGrp = data1.attachmentGrp;
        //             }
        //         });
        // }

        //this.stepOrderAttachSettings.attachmentGrp = data.stepOrderAttachmentGrp;
        //this.operationNotes = data.text;
    }

    convertDatesForServer( elem ) {
        let newElem = lodash.cloneDeep(elem);
        if ( newElem.adddate ) {
            newElem.adddate = dateToFrmtDate(newElem.adddate);
        }
        if ( newElem.jobdate ) {
            newElem.jobdate = dateToFrmtDate(newElem.jobdate);
        }
        if ( newElem.schCompleteDate ) {
            newElem.schCompleteDate = dateToFrmtDate(newElem.schCompleteDate);
        }
        if ( newElem.configEffDate ) {
            newElem.configEffDate = dateToFrmtDate(newElem.configEffDate);
        }
        if ( newElem.dateModifiedRouting ) {
            newElem.dateModifiedRouting = dateToFrmtDate(newElem.dateModifiedRouting);
        }
        if ( newElem.hostLastImportDate ) {
            newElem.hostLastImportDate = dateToFrmtDate(newElem.hostLastImportDate);
        }
        return newElem;
    }

    convertDates( elem ) {
        if ( elem.adddate ) {
            elem.adddate = new Date(elem.adddate);
        }
        if ( elem.jobdate ) {
            elem.jobdate = new Date(elem.jobdate);
        }
        if ( elem.schCompleteDate ) {
            elem.schCompleteDate = new Date(elem.schCompleteDate);
        }
        if ( elem.configEffDate ) {
            elem.configEffDate = new Date(elem.configEffDate);
        }
        if ( elem.dateModifiedRouting ) {
            elem.dateModifiedRouting = new Date(elem.dateModifiedRouting);
        }
        if ( elem.hostLastImportDate ) {
            elem.hostLastImportDate = new Date(elem.hostLastImportDate);
        }
    }

    onNotesFocus(): void {
        if (!this.opRecordedEdited()) {
            this.acquireLockAndMarkDirty(
                'Step Order - Notes Focus',
                () => this.domain.wiLockState.isStepOrderDirty,
                (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
                () => this.domain.screenIsViewOnly(),
                () => { this.selectedStepCopy.set(lodash.cloneDeep(this.selectedStep())); }
            );
            this.domain.recordEdited.set(true);
            this.opRecordedEdited.set(true);
        }
    }

    updateText() {
        if (this.opRecordedEdited() == false) {
            this.selectedStepCopy.set(lodash.cloneDeep(this.selectedStep()));
        }
        this.selectedStep.update(step => ({ ...step, text: this.operationNotes(), textEdited: true }));
        this.domain.recordEdited.set(true);
        this.opRecordedEdited.set(true);
    }

    saveAttachments(grp) {
        if (this.opRecordedEdited() == false) {
            this.selectedStepCopy.set(lodash.cloneDeep(this.selectedStep()));
        }
        this.stepOrderAttachSettings.update(s => ({ ...s, attachmentGrp: grp }));
        this.selectedStep.update(step => ({ ...step, stepOrderAttachmentGrp: grp }));
        this.domain.recordEdited.set(true);
        this.opRecordedEdited.set(true);
    }

    workCenterFind(index) {
        const workOrderStepGrid = this.workOrderStepGridComponent();
        let datagrid = workOrderStepGrid?.getGridInstance();
        this.gridKey = datagrid.getKeyByRowIndex(index);
        if (this.isOperationStepReadOnly(this.gridKey) || !this.canEditOpStep(this, this.gridKey) || !this.isEditableBasedOnHoldStep (this.gridKey)) {
            return;
        }
        const opStepList = this.opStepListGridData();
        const gridKeyIndex = opStepList.indexOf(this.gridKey);
        this.selectedStepIndex.set(gridKeyIndex);
        this.selectedStep.set(this.gridKey);
        this.domain.workInstructions.update(wi => {
            wi.selectedOperationStepIndex = gridKeyIndex;
            wi.selectedOperationStep = this.gridKey;
            return wi;
        });
        datagrid.selectRows([this.gridKey], false);
        this.workCenterFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    workCenterFindFormGridClickOK(data: WorkCenterFindFormEvent): void {
        if (data && data.length > 0 && data[0].workCenter) {
            if (!this.opRecordedEdited()) {
                this.acquireLockAndMarkDirty(
                    'Step Order - Work Center',
                    () => this.domain.wiLockState.isStepOrderDirty,
                    (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
                    () => this.domain.screenIsViewOnly(),
                    () => { this.selectedStepCopy.set(lodash.cloneDeep(this.selectedStep())); }
                );
            }
            this.gridKey.workCenter = data[0].workCenter;
            this.opRecordedEdited.set(true);
            this.domain.recordEdited.set(true);
        }
    }

    openDepartmentFind(index) {
        const workOrderStepGrid = this.workOrderStepGridComponent();
        let datagrid = workOrderStepGrid?.getGridInstance();
        this.gridKey = datagrid.getKeyByRowIndex(index);
        if (this.isOperationStepReadOnly(this.gridKey) || !this.canEditOpStep(this, this.gridKey) || !this.isEditableBasedOnHoldStep (this.gridKey)) {
            return;
        }
        const opStepList = this.opStepListGridData();
        const gridKeyIndex = opStepList.indexOf(this.gridKey);
        this.selectedStepIndex.set(gridKeyIndex);
        this.selectedStep.set(this.gridKey);
        this.domain.workInstructions.update(wi => {
            wi.selectedOperationStepIndex = gridKeyIndex;
            wi.selectedOperationStep = this.gridKey;
            return wi;
        });
        datagrid.selectRows([this.gridKey], false);
        this.index = index;
        this.departmentFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    departmentFindFormGridClickOK(rows) {
        if (rows != null && rows.length > 0) {
            if (!this.opRecordedEdited()) {
                this.acquireLockAndMarkDirty(
                    'Step Order - Department',
                    () => this.domain.wiLockState.isStepOrderDirty,
                    (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
                    () => this.domain.screenIsViewOnly(),
                    () => { this.selectedStepCopy.set(lodash.cloneDeep(this.selectedStep())); }
                );
            }
            this.gridKey.deptCode = rows[0].deptCode;
            this.opRecordedEdited.set(true);
            this.domain.recordEdited.set(true);
        }
    }

    hideFirstPane() {
        if (!this.secondPaneVisible()) {
            // showSecondPane("workOrderStepSplitter");
            this.secondPaneVisible.set(true);
        }
        // hideFirstPane("workOrderStepSplitter");
        this.firstPaneVisible.set(false);
    }

    showBothPane() {
        if (!this.firstPaneVisible()) {
            // showFirstPane("workOrderStepSplitter");
            this.firstPaneVisible.set(true);
        } else if (!this.secondPaneVisible()) {
            // showSecondPane("workOrderStepSplitter");
            this.secondPaneVisible.set(true);
        }
    }

    hideSecondPane() {
        if (!this.firstPaneVisible()) {
            // showFirstPane("workOrderStepSplitter");
            this.firstPaneVisible.set(true);
        }
        // hideSecondPane("workOrderStepSplitter");
        this.secondPaneVisible.set(false);
    }

    getRouteCodeDataWithSteps(routeData) {
        let params: any = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         routeData.routeCode,
            "alternate":         routeData.alternate,
            "routingSequenceId": routeData.routingSequenceId,
            "auditTrailRevision": routeData.auditTrailRevision,
            "routeNumber":       routeData.routeNumber,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            // TFS-2434522 / TFS-2506384: Changed from mrpRouteRev to routingRevision to match RoutingDataRequestDTO
            "routingRevision":   routeData.routingRevision,
            "rStatus":           "A"
        };

        if (this.domain.alwEditRouteInspStepOnly()) {
            params.launchExternalTypeList = this.domain.allowedOpMethods;
        }
        return firstValueFrom(this.angularDataService.getRoutingData(params).pipe(map(response => response.body)))
            .then(data => {
                $log.info('routingList: ', data);
                if (data.message) {
                    this.warningMessage.set(data.message);
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage()), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    return data;
                }
            });
    }

    getWorkOrderDataWithSteps(workOrderData) {
        let params: any = {
            "workOrder":    workOrderData.workOrder,
            "businessUnit": this.userData.businessUnit
        };

        if (this.domain.alwEditRouteInspStepOnly()) {
            params.launchExternalTypeList = this.domain.allowedOpMethods;
        }

        return firstValueFrom(this.angularDataService.getGWorkOrderOperationStepList(params)).then(data => {
            if (data.message) {
                this.warningMessage.set(data.message);
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage()), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let woOpStepList = data.woOpStepList;
                let woOpStepData = {
                    "operationSteps": woOpStepList
                };
                return woOpStepData;
            }
        });
    }

    chooseCopyStepsOption() {
        showModal('#copyStepsOptionModal');
        this.currentSelectedIndex.set(null);
        this.defaultSelectAll.set(true);
    }

    initCopySteps() {
        hideModal('#copyStepsOptionModal');

        this.messageDialogBoxService.show("SELECT_COPY_OP_STEP_REL_TO_WO", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.launchExternalTypeList.set(this.domain.alwEditRouteInspStepOnly() ? this.domain.allowedOpMethods : null);
                if (this.copyStepsOption() === 'routing') {
                    this.routeCodeFindForm.loadComponent().then(component => {
                        component.showFindForm();
                    });
                } else {
                    this.workOrderFindFormComponent.loadComponent().then(element => {
                        element.showFindForm(false, false, '', '', '', 'WoCopySteps');
                    });
                }
            }
        });
    }

    routeCodeFindFormGridClickOK(routeCode: RouteCodeFindFormEvent) {
        if (!routeCode || !routeCode.length) {
            return;
        }
        this.getRouteCodeDataWithSteps(routeCode[0]).then(data => {
            if (data) {
                this.initSelectStepModalForCopySteps(data);
            }
        });
    }

    selectWorkOrderFind(workOrder) {
        if (!this.objectIsEmpty(workOrder)) {
            this.getWorkOrderDataWithSteps(workOrder).then(data => {
                if (data) {
                    this.initSelectStepModalForCopySteps(data);
                }
            });
        }
    }

    initSelectStepModalForCopySteps(selectedData) {
        const gridData = selectedData.operationSteps ? selectedData.operationSteps : [];
        this.selectCopyStepsGridData.set(gridData);
        const orderQty = this.domain.workInstructions().selectedWo.orderQty;
        this.stepQuantity.set(orderQty);
        this.prevStepQuantity.set(orderQty);
        if (gridData.length !== 0) {
            gridData.forEach(record => record.stepQty = orderQty);
            this.selectCopyStepsGridData.set(gridData);
        }
        this.originalSelectCopySteps.set(lodash.cloneDeep(gridData));
        this.saveCopyStepsGridData.set(lodash.cloneDeep(gridData));
        this.clearSelectedStep();
        this.defaultSelectAll.set(true);
        this.selectCopyStepsGridModalHeader.set(this.getVariMessage(this.copyStepsOption() === 'routing' ? "SELECT_ROUTING_STEPS" : "SELECT_WORK_ORDER_STEPS"));
        this.selectCopyStepsGridConfig.set(this.getSelectCopyStepsGridConfig());
        showModal("#selectCopyStepsGridForWo");
    }

    getSelectCopyStepsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.selectCopyStepsGridContainer);
        gridConfig.columns = this.getHistoryOpStepsColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };

        let editableDataFields = ['stepOrder', 'stepOrderDesc', 'stepOrderSub'];

        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.column && !isNullOrEmptyString(e.column.dataField)) {
                this.currentSelectedIndex.set(e.component.getVisibleRows().map(vrow => vrow.data).indexOf(e.data));
                e.component.selectRowsByIndexes(this.currentSelectedIndex());

                if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                    if (editableDataFields.includes(e.column.dataField)) {
                        e.component.editCell(this.currentSelectedIndex(), e.column.dataField);
                    }
                }
            }
        };

        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' ) {
                if (editableDataFields.includes(e.dataField)) {
                    e.editorOptions.onValueChanged = (args) => {
                        e.setValue(args.value);
                        this.hasEditedSelectedStep.set(true);
                        this.currentSelectedStep.set(e.row.data);
                        this.enableEditOption.set(true);
                    };
                }
            }
        };

        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (this.defaultSelectAll()) {
                this.defaultSelectAll.set(false);
                e.component.selectAll();
            } else if (!(keys && keys.length > 0) && this.currentSelectedIndex() != null) {
                e.component.selectRowsByIndexes(this.currentSelectedIndex());
            }
        };

        return gridConfig;
    }

    continueCopySteps() {
        const selectCopyStepsGrid = this.selectCopyStepsGridComponent();
        let dataGrid = selectCopyStepsGrid?.getGridInstance();
        let stepsToCopy = dataGrid.getSelectedRowsData();
        if (stepsToCopy.length) {
            let hasDup = false;
            let holdStepValidationPassed = true;
            let res = null;
            for (let i = 0; i < stepsToCopy.length; i++) {
                let step = stepsToCopy[i];
                res = this.opStepListGridData().find( item => {
                    return item.stepOrder == step.stepOrder && item.stepOrderSub == step.stepOrderSub;
                });
                if ( res ) {
                    hasDup = true;
                }
            }
            if (!holdStepValidationPassed) {
                const holdStepMsg = this.getVariMessage("ONE_OR_MORE_SELECTED_STEP_ORDER_SUB_STEP_ORDER_RECORDS_TO_COPY_ARE_LESS_THAN_THE_HOLD_STEP_ORDER_1_SUB_STEP_ORDER_2")
                    .replace("%1%", String(lodash.get(this, "domain.workInstructions.selectedWo.holdStepOrder", 0)))
                    .replace("%2%", String(lodash.get(this, "domain.workInstructions.selectedWo.holdStepOrderSub", 0)));
                this.warningMessage.set(holdStepMsg);
                this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => showModal("#selectCopyStepsGridForWo"));
            } else if ( hasDup ) {
                this.messageDialogBoxService.show("STEP_EXIST_WORK_ORDER_COPY_OVER", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.initiateCopyStep(stepsToCopy);
                    } else {
                        showModal("#selectCopyStepsGridForWo");
                    }
                });
            } else {
                this.assignSerialPkList.set([]);
                if (this.serialNumbersGridData().length !== 0 && this.stepQuantity() < this.domain.workInstructions().selectedWo.orderQty) {
                    this.isCopyStepOperation.set(true);
                    this.stepsToCopy.set(stepsToCopy);
                    this.showSerialNumberCompletionModal();
                } else {
                    this.initiateCopyStep(stepsToCopy);
                }
            }
        }
    }

    initiateCopyStep(stepsToCopy) {
        getUserDecisionOnFromHostValue(this, stepsToCopy, this.opStepListGridData(), this.messageDialogBoxService).then(copyStepsAsHostObj => {
            this.doCopy(stepsToCopy, copyStepsAsHostObj);
        });
    }

    doCopy(stepsToCopy, copyStepsAsHostObj) {
        let self = this;
        if (objectIsEmpty(copyStepsAsHostObj)) {
            // function does not show up anywhere
            //copyStepsAsHostObj = this.getDefaultCopythisSetpsAsHostObj();
        }
        let params: any = {
            "businessUnit":                          this.userData.businessUnit,
            "workOrder":                             this.convertDatesForServer(this.domain.workInstructions().selectedWo),
            "copyAsHostForNonMatchingStepsFromHost": copyStepsAsHostObj.copyAsHostForNonMatchingStepsFromHost
        };

        if (copyStepsAsHostObj.copyAsHostForNonMatchingStepsFromHost != "T") {
            params.gSerialAssignPkList = this.assignSerialPkList();
        } else {
            stepsToCopy.forEach(step => step.stepQty = this.domain.workInstructions().selectedWo.orderQty);
        }

        if (this.copyStepsOption() === 'routing') {
            params.copyStepsFrom = 'routing';
            params.routeStepsToCopy = stepsToCopy;
            params.initRouteStepsToCopy = this.originalSelectCopySteps();
        } else {
            params.copyStepsFrom = 'workOrder';
            params.woStepsToCopy = stepsToCopy;
            params.initWoStepsToCopy = this.originalSelectCopySteps();
        }
        params.workOrder.workOrderRevision = -1;

        this.angularDataService.copyStepsToWorkOrder(params).subscribe(data => {
            if (data.message) {
                self.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.current.gridResults[this.domain.current.recordIndex] = data.workOrder;
                let manufacturingPlanRequired = lodash.cloneDeep(this.domain.workInstructions().selectedWo.manufacturingPlanRequired);
                if (data.workOrder) {
                    let currentWorkOrder = this.domain.workInstructions().workOrderList.find(queryWorkOrder => queryWorkOrder.workOrder == data.workOrder.workOrder);
                    lodash.merge(currentWorkOrder, data.workOrder);
                }
                this.domain.workInstructions.update(wi => {
                    wi.selectedWo = data.workOrder;
                    lodash.merge(wi.selectedWo, data.workOrder);
                    wi.selectedWo.manufacturingPlanRequired = manufacturingPlanRequired;
                    return wi;
                });
                this.convertDates(this.domain.workInstructions().selectedWo);

                this.domain.auditTrailRouteRev = this.domain.workInstructions().selectedWo.auditTrailRevision;
                this.domain.maxRouteRev = this.domain.workInstructions().selectedWo.auditTrailRevision;
                this.opStepListGridData.set(data.woOperationStepsList || []);
                this.initOpStepListGridData.set(lodash.cloneDeep(data.woOperationStepsList || []));
                this.setWorkOrderMaxStepAndSubStep(this.opStepListGridData());

                const opStepList = this.opStepListGridData();
                const currentSelectedStep = this.selectedStep();
                for (var j = 0; j < opStepList.length; j++) {
                    if (currentSelectedStep.stepOrder == opStepList[j].stepOrder) {
                        this.selectedStepIndex.set(j);
                    }
                }

                const selectedIndex = this.selectedStepIndex();
                this.selectedStep.set(opStepList[selectedIndex]);
                this.domain.workInstructions.update(wi => {
                    wi.selectedOperationStepIndex = selectedIndex;
                    wi.selectedOperationStep = opStepList[selectedIndex];
                    return wi;
                });
                this.newRec.set(selectedIndex);
                this.updatedOpSteps.set([]);
                if (data.workOrder && data.workOrder.planApprovalStatus) {
                    this.setWorkOrderApprovalStatus(data.workOrder.planApprovalStatus);
                }
                this.getSpecificInstructionList(this.selectedStep());
            }
        });
    }

    getHistoryOpStepsColumns(lang) { // did not move to service as the relation service is not working properly
        let columns: TipGridColumn[] = [ {
            "alignment":    'center',
            "dataField":    'stepOrder',
            "caption":      lang.STEP_ORDER,
            "allowEditing": true,
            "dataType":     'number',
            "editorOptions": positiveIntegerValidation
        },
        {
            "alignment":    'center',
            "dataField":    'stepOrderDesc',
            "caption":      lang.STEP_ORDER_DESCRIPTION,
            "allowEditing": true
        },
        {
            "alignment":    'center',
            "dataField":    'stepOrderSub',
            "caption":      lang.SUB_STEP_ORDER,
            "allowEditing": true,
            "dataType":     'number',
            "editorOptions": positiveIntegerValidation
        },
        {
            "alignment":    'center',
            "dataField":    'operationCode',
            "caption":      lang.OPERATION_CODE,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'launchExternalType',
            "caption":      lang.OPERATION_METHOD,
            "allowEditing": false
        },
        {
            "alignment":          'center',
            "dataField":          'opControlInspection',
            "caption":            lang.INSPECTION,
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                let cellvalue = data.opControlInspection == 'T';
                return cellvalue;
            },
            "allowEditing": false
        },
        {
            "alignment":          'center',
            "dataField":          'opControlManufacturing',
            "caption":            lang.MANUFACTURING,
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                let cellvalue = data.opControlManufacturing == 'T';
                return cellvalue;
            },
            "allowEditing": false
        },
        {
            "alignment":          'center',
            "dataField":          'opControlOsp',
            "caption":            lang.OSP,
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                let cellvalue = data.opControlOsp == 'T';
                return cellvalue;
            },
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'deptCode',
            "caption":      lang.DEPARTMENT_CODE,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'workCenter',
            "caption":      lang.WORK_CENTER,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'reworkStep',
            "caption":      lang.REWORK_STEP,
            "dataType":     'boolean',
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'reworkType',
            "caption":      lang.REWORK_TYPE,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'operationHours',
            "caption":      lang.OPERATION_HOURS,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'altOperation',
            "caption":      lang.ALTERNATE_OPERATION,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'priorityOverrideType',
            "caption":      lang.PRIORITY_OVERRIDE_TYPE,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'opcodeRevision',
            "caption":      lang.OPERATION_CODE_REVISION,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":          'center',
            "dataField":          'fromHost',
            "caption":            lang.FROM_HOST,
            "dataType":           'boolean',
            "allowEditing":       false,
            "calculateCellValue": function (data) {
                let cellvalue = data.fromHost == 'T';
                return cellvalue;
            },
            "cssClass": 'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'hostMrpType',
            "caption":      lang.HOST_MRP_TYPE,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'hostOrganization',
            "caption":      lang.HOST_ORG,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'hostLastImportDate',
            "caption":      lang.HOST_IMPORT_DATE,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'routeNumber',
            "caption":      lang.ROUTING_NUMBER,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'routingSequenceId',
            "caption":      lang.ROUTE_SEQ_ID,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'alternateGrp',
            "caption":      lang.ALTERNATE_GROUP,
            "dataType":     'number',
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'operator',
            "caption":      lang.OPERATOR,
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'goperationHistPk',
            "caption":      lang.PRIMARY_KEY_PK,
            "allowEditing": false,
            "dataType":     'number'
        },
        {
            "alignment":    'center',
            "dataField":    'stepQty',
            "caption":      lang.STEP_QUANTITY,
            "allowEditing": false,
            "dataType":     'number'
        }
        ];
        return columns;
    }

    initStepOrderAttachSettings() {
        const settings = {
            "isViewOnly":          (this.domain.workInstructions().header.approvalStatus !== 'NEW' || !this.canEditOpStep(this, this.domain.workInstructions().selectedOperationStep)),
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.stepOrderAttachSettings.set(settings);
        this.setupAttachBars(settings);
        const stepOrderAttach = this.stepOrderAttachComponent();
        this.allAttachmentBarSettings.set([ stepOrderAttach ]);
    }

    gapInAlternateGroupExists(currentPos, limit) {
        const opStepList = this.opStepListGridData();
        return (currentPos > 0 && currentPos + 1 < limit
            && opStepList[currentPos + 1].alternateGrp && opStepList[currentPos - 1].alternateGrp
            && opStepList[currentPos].alternateGrp !== opStepList[currentPos + 1].alternateGrp
            && opStepList[currentPos - 1].alternateGrp === opStepList[currentPos + 1].alternateGrp);
    }

    existAlternateGroupWithoutSeq(currentPos, limit) {
        const opStepList = this.opStepListGridData();
        if ((currentPos - 1) >= 0 &&
            (opStepList[currentPos - 1].alternateGrp) != opStepList[currentPos].alternateGrp) {
            for (let index = currentPos - 2 ; index >= 0; index--) {
                if (opStepList[index].alternateGrp
                    && opStepList[index].alternateGrp == opStepList[currentPos].alternateGrp) {
                    return true;
                }
            }
        }

        if ((currentPos + 1) < limit &&
            (opStepList[currentPos + 1].alternateGrp) != opStepList[currentPos].alternateGrp) {
            for (let index = currentPos + 2 ; index < limit; index++) {
                if (opStepList[index].alternateGrp
                    && opStepList[index].alternateGrp == opStepList[currentPos].alternateGrp) {
                    return true;
                }
            }
        }
    }

    opStepListValid(data, applyingStepList) {
        let isValid = true;
        let errorMessage = applyingStepList ?
            'APPLYING_OP_STEP_ALT_GRP_BREAKS_SEQUENCE'
            :
            this.opNewRecord() ? 'INSERTION_OP_STEP_ALT_GRP_BREAKS_SEQUENCE' : 'EDITING_OP_STEP_ALT_GRP_BREAKS_SEQUENCE';

        const opStepList = this.opStepListGridData();
        let currentPos = opStepList
            .findIndex(row => row.stepOrder === data.stepOrder
                                        && row.stepOrderSub === data.stepOrderSub && row.businessUnit === data.businessUnit);

        if (this.gapInAlternateGroupExists(currentPos, opStepList.length)) {
            isValid = false;
            this.messageDialogBoxService.show(this.getVariMessage(errorMessage).replace("%1%", data.alternateGrp),
                this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                //focusGridCell(this.gridListContainer, currentPos, 'alternateGrp');
            });
        } else if (this.existAlternateGroupWithoutSeq(currentPos, opStepList.length)) {
            isValid = false;
            errorMessage = 'APPLYING_OP_STEP_ALT_GRP_BREAKS_SEQUENCE';
            this.messageDialogBoxService.show(this.getVariMessage(errorMessage).replace("%1%", data.alternateGrp),
                this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                //focusGridCell(this.gridListContainer, currentPos, 'alternateGrp');
            });
        }

        return isValid;
    }

    clearSelectedStep() {
        this.hasEditedSelectedStep.set(false);
        this.currentSelectedStep.set(null);
        this.enableEditOption.set(false);
        const selectCopyStepsGrid = this.selectCopyStepsGridComponent();
        let dataGrid = selectCopyStepsGrid?.getGridInstance();
        dataGrid?.refresh();
    }

    saveTempCopySteps() {
        const selectCopyStepsGrid = this.selectCopyStepsGridComponent();
        let dataGrid = selectCopyStepsGrid?.getGridInstance();
        const gridData = this.selectCopyStepsGridData();
        const stepQty = this.stepQuantity();
        gridData.forEach(record => record.stepQty = stepQty);

        dataGrid.saveEditData().then(() => {
            this.saveCopyStepsGridData.set(lodash.cloneDeep(this.selectCopyStepsGridData()));
            this.clearSelectedStep();
        });
    }

    cancelTempCopySteps() {
        const selectCopyStepsGrid = this.selectCopyStepsGridComponent();
        let dataGrid = selectCopyStepsGrid?.getGridInstance();
        dataGrid.cancelEditData();
        this.selectCopyStepsGridData.set(lodash.cloneDeep(this.saveCopyStepsGridData()));
        this.clearSelectedStep();
    }

    isDisabledStepQuantity() {
        const gridData = this.selectCopyStepsGridData();
        return gridData === null  || gridData.length === 0;
    }

    // Clean up updatedOpSteps before saving when a setp is added and deleted before saving.
    clearUpdatedOpStepsList(selectedStep) {
        if (this.isNullOrEmpty(selectedStep.gworkOrderOperStepsPk)) {
            const updatedSteps = this.updatedOpSteps();
            for (var i = 0; i < updatedSteps.length; i++) {
                if (updatedSteps[i].stepOrder == selectedStep.stepOrder &&
                    updatedSteps[i].stepOrderSub == selectedStep.stepOrderSub) {
                    this.updatedOpSteps.update(steps => {
                        steps.splice(i, 1);
                        return [...steps];
                    });
                    break;
                }
            }
        }
    }

    canEditOpStep(self, data) {
        return !self.domain.alwEditRouteInspStepOnly() || self.domain.allowedOpMethods.includes(lodash.get(data, "launchExternalType", ""));
    }

    canEditCurrentOpStep(data: any): boolean {
        return this.canEditOpStep(this, data);
    }

    isDisabledSerialNumber() {
        const gridData = this.assignedSerialNumbersGridData();
        return gridData === null || gridData.length === 0;
    }

    updateSelectedData(selectedRow, self) {
        const opStepList = self.opStepListGridData();
        const stepIndex = opStepList.indexOf(selectedRow);
        self.selectedStepIndex.set(stepIndex);
        if (stepIndex != -1) {
            const selectedStepData = opStepList[stepIndex];
            self.selectedStep.set(selectedStepData);
            self.domain.workInstructions.update(wi => {
                wi.selectedOperationStepIndex = stepIndex;
                wi.selectedOperationStep = selectedStepData;
                return wi;
            });
            self.domain.canEditCurrentOperationStep = true;
            const stepOrderSettings = self.stepOrderAttachSettings();
            if (stepOrderSettings) {
                stepOrderSettings.isViewOnly = (self.domain.workInstructions().selectedOperationStep
                    && (self.domain.workInstructions().selectedOperationStep.operationStatus == 'C' || !self.domain.canEditCurrentOperationStep))
                    || self.domain.workInstructions().header.approvalStatus !== 'NEW'
                    || !self.canEditOpStep(self, self.domain.workInstructions().selectedOperationStep);
                self.stepOrderAttachSettings.set(stepOrderSettings);
            }

            if (!self.objectIsEmpty(opStepList)) {
                self.operationNotes.set(opStepList[stepIndex].text);
                const updatedSettings = self.stepOrderAttachSettings();
                if (updatedSettings) {
                    updatedSettings.attachmentGrp = opStepList[stepIndex].stepOrderAttachmentGrp;
                    self.stepOrderAttachSettings.set(updatedSettings);
                }
                self.getOperationNotesData(opStepList[stepIndex]);
                self.getSpecificInstructionList(selectedStepData);
            }
        } else {
            self.selectedStep.set(null);
            self.domain.workInstructions.update(wi => {
                wi.selectedOperationStep = null;
                return wi;
            });
        }
    }

    showSerialNumbersModal() {
        const serialGrid = this.serialNumbersGridComponent();
        if (serialGrid) {
            let dataGrid = serialGrid.getGridInstance();
            dataGrid.refresh();
            dataGrid.repaint();
        }
        showModal("#serialNumbersModal");
    }

    loadAssignedSerialNumbersForOperationStep() {
        this.hasDestroyedSerial.set(false);
        if (this.domain.workInstructions() && this.domain.workInstructions().selectedWo && this.domain.workInstructions().selectedWo.workOrder) {
            let params = {
                "workOrder":     this.domain.workInstructions().selectedWo.workOrder,
                "businessUnit":  this.userData.businessUnit,
                "fetchByStep":   this.checkStepQtyDifferent(),
                "stepOrder":     this.domain.workInstructions().selectedOperationStep?.stepOrder,
                "stepOrderSub":  this.domain.workInstructions().selectedOperationStep?.stepOrderSub,
                "operationCode": this.domain.workInstructions().selectedOperationStep?.operationCode
            };
            this.workOrderStepRelationService.getAssignedSerialNumbersForWorkOrder(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage.set(data.message);
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.assignedSerialNumberList) {
                        if (this.isFetchByStep() === false) {
                            this.serialNumbersGridData.set(data.assignedSerialNumberList);
                            this.isFetchByStep.set(true);
                            this.loadAssignedSerialNumbersForOperationStep();
                        } else {
                            this.assignedSerialNumbersGridData.set(data.assignedSerialNumberList);
                        }
                    }
                }
            });
        }
    }

    checkStepQtyDifferent() {
        return this.isFetchByStep() && this.domain.workInstructions().selectedWo && this.domain.workInstructions().selectedOperationStep &&
            this.domain.workInstructions().selectedOperationStep.stepQty !== this.domain.workInstructions().selectedWo.orderQty;
    }

    getSerialNumbersGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getSerialNumbersGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 300;

        return gridConfig;
    }

    getSerialNumbersGridColumns(lang): TipGridColumn[] {
        let self = this;
        let columns: TipGridColumn[] = [
            {
                "alignment":          'center',
                "dataField":          'configCreated',
                "caption":            lang.CONFIG_CREATED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.configCreated == 'T' || data.configCreated == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'serialNum',
                "caption":      lang.ASSIGNED_SERIAL_NUMBERS,
                "cellTemplate": function (cell, options) {
                    let container = $(cell);
                    if (options.data.isScrapped) {
                        container.addClass('tip-red-background');
                        self.hasDestroyedSerial.set(true);
                    }
                    container[0].innerText = options.data.serialNum ? options.data.serialNum : "";
                }
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment":          'center',
                "dataField":          'labelPrinted',
                "caption":            lang.LABEL_PRINTED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.labelPrinted == 'T' || data.labelPrinted == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'itemType',
                "caption":   lang.ITEM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'custSerialNumber',
                "caption":   lang.CUSTOMER_SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'assetId',
                "caption":   lang.ASSET_IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'contractLine',
                "caption":   lang.CONTRACT_LINE
            },
            {
                "alignment": 'center',
                "dataField": 'customer',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "caption":   lang.LOCATION_CODE
            },
        ];
        return columns;
    }

    /// Serial Number Completion modal functions
    showSerialNumberCompletionModal() {
        this.domain.serialNumbers = [];
        this.domain.assignedSerialNumbers = [];
        this.serialNumbersGridData().forEach(item => this.domain.serialNumbers.push(item.serialNum));
        showModal("#serialCompletionModal");
    }

    snCompletionLeft() {
        var selectedOpts = $('#assignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.domain.assignedSerialNumbers, this.domain.serialNumbers, selectedOpts);
    }

    snCompletionLeftAll() {
        var selectedOpts = $('#assignedSerial option');
        this.manageAssignedUnassignedSerials(this.domain.assignedSerialNumbers, this.domain.serialNumbers, selectedOpts);
    }

    snCompletionRight() {
        var selectedOpts = $('#unassignedSerial option:selected');
        this.manageAssignedUnassignedSerials(this.domain.serialNumbers, this.domain.assignedSerialNumbers, selectedOpts);
    }

    snCompletionRightAll() {
        var selectedOpts = $('#unassignedSerial option:enabled');
        this.manageAssignedUnassignedSerials(this.domain.serialNumbers, this.domain.assignedSerialNumbers, selectedOpts);
    }

    manageAssignedUnassignedSerials(arrayFrom, arrayTo, selectedOpts) {
        if (selectedOpts) {
            for (let i = 0; i < selectedOpts.length; i++) {
                let elementIndex = arrayFrom.indexOf(selectedOpts[i].value);
                if (elementIndex > -1) {
                    arrayTo.push(arrayFrom[elementIndex]);
                    arrayFrom.splice(elementIndex, 1);
                }
            }
        }
    }

    validateAssignSerialLength(assignedSerialLength, stepQty) {
        if (assignedSerialLength !== stepQty) {
            this.warningMessage.set(this.getVariMessage("NUMBER_OF_SELECTED_SERIAL_NUMBERS_NOT_EQUAL_STEP_QTY").replace("%1%", stepQty));
            this.messageDialogBoxService.show(this.warningMessage(), this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else {
            hideModal("#serialCompletionModal");
            return true;
        }
    }
    getAssignPkListFromSerialNumber(selectedOpts) {
        let gSerialAssignPkList = [];
        let serialAssignedList = [];
        for (let i = 0; i < selectedOpts.length; i++) {
            serialAssignedList.push(selectedOpts[i].value);
        }
        this.serialNumbersGridData().forEach((item: any) => (serialAssignedList.includes(item.serialNum) && gSerialAssignPkList.push(item.gSerialAssignPk)  ));
        return gSerialAssignPkList;
    }
    selectSerialModalClickOk() {
        let selectedOpts = $('#assignedSerial option');

        if (this.isCopyStepOperation() ) {
            if (this.validateAssignSerialLength(selectedOpts.length, this.stepQuantity())) {
                this.isCopyStepOperation.set(false);
                this.assignSerialPkList.set(this.getAssignPkListFromSerialNumber(selectedOpts));
                this.initiateCopyStep(this.stepsToCopy());
            }
        } else {
            if (this.validateAssignSerialLength(selectedOpts.length, this.selectedStep().stepQty)) {
                if (this.domain.workInstructions() && this.domain.workInstructions().selectedWo && this.domain.workInstructions().selectedWo.workOrder) {
                    let serialOperationStepRelation = {
                        "workOrder":           this.domain.workInstructions().selectedWo.workOrder,
                        "businessUnit":        this.userData.businessUnit,
                        "stepOrder":           this.domain.workInstructions().selectedOperationStep.stepOrder,
                        "stepOrderSub":        this.domain.workInstructions().selectedOperationStep.stepOrderSub,
                        "operationCode":       this.domain.workInstructions().selectedOperationStep.operationCode,
                        "gSerialAssignPkList": this.getAssignPkListFromSerialNumber(selectedOpts)
                    };
                    this.serialOperationStepRelationList.update(list => {
                        list.push(serialOperationStepRelation);
                        return [...list];
                    });
                }
            }
        }
    }

    inputSerial() {
        var found = false;
        var selectedOpts: any = $('#assignedSerial option');
        for (var i = 0; i < selectedOpts.length; i++) {
            if (selectedOpts[i].value === $('#inputAssignedSerial').val()) {
                found = true;
                this.manageAssignedUnassignedSerialsInput(this.domain.assignedSerialNumbers, this.domain.serialNumbers, selectedOpts[i]);
                $('#inputAssignedSerial').val("");
            }
        }
        if (found === false) {
            selectedOpts = $('#unassignedSerial option');
            for (i = 0; i < selectedOpts.length; i++) {
                if (selectedOpts[i].value === $('#inputAssignedSerial').val()) {
                    found = true;
                    this.manageAssignedUnassignedSerialsInput(this.domain.serialNumbers, this.domain.assignedSerialNumbers, selectedOpts[i]);
                    $('#inputAssignedSerial').val("");
                }
            }
        }
    }

    manageAssignedUnassignedSerialsInput(arrayFrom, arrayTo, selectedOpts) {
        if (selectedOpts) {
            let elementIndex = arrayFrom.indexOf(selectedOpts.value);
            if (elementIndex > -1) {
                arrayTo.push(arrayFrom[elementIndex]);
                arrayFrom.splice(elementIndex, 1);
            }
        }
    }

    onValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        if (!this.opRecordedEdited()) {
            this.selectedStepCopy.set(lodash.cloneDeep(this.selectedStep()));
        }
        options.setValue(e.value ? e.value.toUpperCase() : '');
        options.data[options.column.name] = e.value ? e.value.toUpperCase() : '';
        this.opRecordedEdited.set(true);
        this.domain.recordEdited.set(true);
    }

    isCopyStepsDisabled = computed(() => {
        const selectedWo = this.selectedWoSignal(); // Use signal for reactivity
        const hasChangeEventParent = selectedWo && !this.isNullOrEmpty(selectedWo.changeEventParentWorkOrder);
        const recordEdited = this.domain.recordEdited();
        const active = this.domain.active;
        const screenIsViewOnly = this.domain.screenIsViewOnly();
        const planApprovalStatus = selectedWo?.planApprovalStatus;
        const disabled = recordEdited == true || active == false || screenIsViewOnly == true
            || (planApprovalStatus && planApprovalStatus != 'NEW') || hasChangeEventParent;
        return disabled;
    });

    updateDmWhereUsedList(): void {
        const stepOrderAttach = this.stepOrderAttachComponent();
        const currentSettings = stepOrderAttach?.settings?.();
        const dmWhereUsedDTOList: DmWhereUsedDTO[] = [];

        const updatedSteps = this.updatedOpSteps();
        const initOpStepList = this.initOpStepListGridData();
        for (let savedOpStep of updatedSteps) {
            let prevOpStep = initOpStepList?.find(opStep => opStep.gworkOrderOperStepsPk == savedOpStep.gworkOrderOperStepsPk);
            if (!prevOpStep || savedOpStep.stepOrderAttachmentGrp != prevOpStep.stepOrderAttachmentGrp) {
                dmWhereUsedDTOList.push({
                    prevAttachGrp: prevOpStep ? prevOpStep.stepOrderAttachmentGrp : 0,
                    attachmentGrp: savedOpStep.stepOrderAttachmentGrp,
                    moduleType:    currentSettings.moduleType,
                    businessUnit:  currentSettings.businessUnit,
                    planNumber:    savedOpStep.planNumber?.toString(),
                    planRevision:  savedOpStep.planRevision?.toString(),
                    operationCode: savedOpStep.operationCode,
                });
            }
        }

        this.stepOrderAttachSettings.set({
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            dmWhereUsedDTOList: dmWhereUsedDTOList
        });

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.stepOrderAttachSettings()],
            stepOrderAttach?.attachmentService,
            stepOrderAttach?.lang()
        );
    }

    loadData(isFromNavigation?: boolean) {
        this.getRouteCodeData().then(() => {
            if (isFromNavigation) {
                const workOrderStepGrid = this.workOrderStepGridComponent();
                let dataGrid = workOrderStepGrid?.getGridInstance();
                if (dataGrid) {
                    // deselecting the selected record so that specific instructions get reloaded from onContentReady
                    let selectedKeys = dataGrid.getSelectedRowKeys();
                    dataGrid.deselectRows(selectedKeys);
                }
                if (objectIsEmpty(this.opStepListGridData())) {
                    this.clearSpecificInstructionDomain();
                    this.domain.dispatchEvent('SPECIFIC_LIST_GRID_DATA_CLEARED');
                    this.domain.dispatchEvent('SPECIFIC_INSTRUCTION_CHANGED');
                }
            }
        });
    }
}
