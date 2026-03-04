import { RouterModule } from '@angular/router';
'use strict';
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
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router, ActivatedRoute, RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AngularSplitModule } from 'angular-split';
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { GOperation } from "src/sm_client/app/common/dataservice/domain/gOperation.model";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { WoOpStepResultTextDTO } from "src/sm_client/app/common/dataservice/dto/woOpStepResultTextDTO.model";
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
import NonconformanceService from '../../nonconformance/nonconformance.service';
import { NonconformanceGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model';
import { positiveIntegerValidation } from 'src/sm_client/app/utils/numberUtils';

@Component({
    selector: 'work-order-step-relation',
    templateUrl: './workOrderStepRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,        GridComponent,
        FormsModule,
        GridModule,
        AngularSplitModule,
        RouterOutlet,
        RouterLink,
        OperationFindFormComponent,
        WorkCenterFindFormComponent,
        DepartmentFindFormComponent,
        RouteCodeFindFormComponent,
        WorkOrderFindFormComponent,
        TipAttachmentBarComponent
    ]
})
export class WorkOrderStepRelationComponent extends WorkInstructionCommonController {

    //vari: any[];
    deletedStepRelationList: any;
    allAttachmentBarSettings: any;
    firstPaneVisible: boolean;
    secondPaneVisible: boolean;
    selectCopyStepsGridContainer: string;
    initOpStepListGridData: WoOpStepResultTextDTO[];
    isScreenReadOnly: boolean;isFetchByStep: boolean;
    viewOnly: boolean;
    stepOrderAttachSettings: TipAttachmentSettings;
    woOpStepRelGridCanEdit: boolean;
    gridCanEdit: boolean;
    workOrderStepGridContainer: string;
    workOrderStepGridGenericName: string;
    operationCodes: GOperation[];
    gridListConfig: TipGridConfig<WoOpStepResultTextDTO>;
    allowEditRouteFromHost: boolean;
    opStepListGridData: WoOpStepResultTextDTO[];
    opRecordedEdited: boolean;
    opNewRecord: boolean;
    newRec: number;
    continueModel: Function;
    updatedOpSteps: WoOpStepResultTextDTO[];
    selectedStepIndex: number;
    operationNotes: string;
    selectedStep: WoOpStepResultTextDTO = {};
    workOrderStepGridHelper: GridHelper;
    selectCopyStepsGridHelper: GridHelper;
    selectedStepCopy: WoOpStepResultTextDTO = {};
    gridKey: WoOpStepResultTextDTO;
    index: number;
    lookUpParams: any = {};
    copyStepsOption: string;
    isAutoSaving: boolean;
    currentSelectedIndex: any;
    defaultSelectAll: boolean;
    originalSelectCopySteps: any;
    hasEditedSelectedStep: boolean;
    currentSelectedStep: any;
    enableEditOption: boolean;
    selectCopyStepsGridData: any;
    saveCopyStepsGridData: any;
    launchExternalTypeList: any;
    messageDialogBoxService: any;
    checkIfNewRecord: boolean;
    selectCopyStepsGridModalHeader: string
    selectCopyStepsGridConfig: any;
    selectCopyStepsGridGenericName: string;

    // 4619
    serialNumbersGridData: AssignedSerialNumberForWorkOrderDTO[];
    hasDestroyedSerial: boolean;
    serialNumbersGridConfig: TipGridConfig<AssignedSerialNumberForWorkOrderDTO>;
    canCreateConfig: boolean;
    serialNumbersGridContainer: string;
    isCopyStepOperation: boolean;
    assignSerialPkList: any;
    serialOperationStepRelationList: any;
    stepQuantity: number;
    prevStepQuantity: number;
    assignedSerialNumbersGridData: AssignedSerialNumberForWorkOrderDTO[];
    stepsToCopy: any;

    @ViewChild('workOrderStepGrid') workOrderStepGridComponent: GridComponent;

    @ViewChild('selectCopyStepsGrid') selectCopyStepsGridComponent: GridComponent;

    @ViewChild("stepOrderAttachment") stepOrderAttachComponent: TipAttachmentBarComponent;

    @ViewChild("serialNumbersGrid") serialNumbersGridComponent: GridComponent;

    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    @ViewChild(DepartmentFindFormComponent) set departmentFindFormInit(element: DepartmentFindFormComponent) {
        this.departmentFindForm.componentSetter(element);
    }

    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(element);
    }

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(element);
    }

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    @ViewChild(RouteCodeFindFormComponent) set routeCodeFindFormInit(e: RouteCodeFindFormComponent) {
        this.routeCodeFindForm.componentSetter(e);
    }

    workOrderFindFormComponent = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormComponentInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindFormComponent.componentSetter(element);
    }

    constructor ( public workInstructionService: workInstructionService, public domain: WorkInstructionDomain, tipSharedService: TipSharedService,private workOrderStepRelationService: WorkOrderStepRelationService,
                  public nonconformanceService: NonconformanceService, public notificationService: NotificationService, protected router: Router, private activatedRoute: ActivatedRoute) {
        super( 'workInstructionStepRelation', domain, tipSharedService, workInstructionService, notificationService, router );
        this.userData = tipSharedService.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.deletedStepRelationList = [];
        this.domain.workInstructions.specificInstructionList = [];
        this.allAttachmentBarSettings = [];
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;

        if (!this.vari) {
            this.initLanguage();
        }

        this.subscribeToEventQueueService(this.domain, 'WO_RECORD_CHANGED', (isFromNavigation) => {
            this.activate(isFromNavigation.payload);
        } );

        this.subscribeToEventQueueService(this.domain, 'OP_STEP_LIST_CHANGED', (fromChangeEvent?) => {
            if(fromChangeEvent.payload == true){
                this.setOpStepListGridData(this.domain.workInstructions.opListGridData, true);
            }else{
                this.setOpStepListGridData(this.domain.workInstructions.opListGridData, false);
            }
        } );

        this.subscribeToEventQueueService(this.domain, 'RESET_ALL_DIRTY_FLAGS', () => {
            this.domain.wiLockState.isStepOrderDirty = false;
        });

        // $scope.$on('$stateChangeStart', function(event, toState, toParams, fromState, fromParams) {
        //     if (self.domain.recordEdited || self.opRecordedEdited) {
        //         event.preventDefault();
        //         self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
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
        if (!this.router.url.includes("/workordersteprelation")) {
            this.firstPaneVisible = true;
            this.secondPaneVisible = true;
        }
        this.selectCopyStepsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SELECT_COPY_STEPS_FOR_WO_COPY_GRID_CONTAINER;
        this.selectCopyStepsGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.SELECT_COPY_STEPS_FOR_WO_COPY_GRID_GENERIC_NAME;
        this.loadAssignedSerialNumbersForOperationStep();
    }

    ngAfterViewInit(): void {
        this.workOrderStepGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.workOrderStepGridContainer, this.workOrderStepGridGenericName, this.workOrderStepGridComponent.getGridInstance());
        this.selectCopyStepsGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.selectCopyStepsGridContainer, this.selectCopyStepsGridGenericName, this.selectCopyStepsGridComponent.getGridInstance());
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
                        $log.info('onValueChanged', args);
                        if (!self.opRecordedEdited) {
                            self.acquireLockAndMarkDirty(
                                'Step Order',
                                () => self.domain.wiLockState.isStepOrderDirty,
                                (value) => { self.domain.wiLockState.isStepOrderDirty = value; },
                                self.domain.screenIsViewOnly,
                                () => { self.selectedStepCopy = lodash.cloneDeep(self.selectedStep); }
                            );
                        }
                        // Set the edited state immediately
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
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
        this.opStepListGridData = stepList;
        this.initOpStepListGridData = lodash.cloneDeep(stepList);
        this.setWorkOrderMaxStepAndSubStep(this.opStepListGridData);
        if (this.opStepListGridData && this.opStepListGridData.length > 0) {
            if(fromChangeEvent == false || !this.isValidOperationStepIndex(this.domain.workInstructions.selectedOperationStepIndex, this.opStepListGridData.length)){
                this.domain.workInstructions.selectedOperationStepIndex = 0;
            }
            this.domain.workInstructions.selectedOperationStep = this.opStepListGridData[this.domain.workInstructions.selectedOperationStepIndex];
            this.selectedStepIndex = this.domain.workInstructions.selectedOperationStepIndex;
            this.newRec = this.domain.workInstructions.selectedOperationStepIndex;
            this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
        } else {
            this.newRec = 0;
            this.selectedStepIndex = 0;
            this.selectedStep = null;
        }
    }

    isValidOperationStepIndex(selectedOperationStepIndex, gridDataLengh): boolean {
        return !isNullOrUndefined(selectedOperationStepIndex) && selectedOperationStepIndex >= 0 && selectedOperationStepIndex < gridDataLengh;
    }

    activate(isFromNavigation?: boolean) {
        if (this.domain.workInstructions.selectedWo) {
            this.domain.auditTrailRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
            this.domain.maxRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
        } else {
            this.domain.auditTrailRouteRev = null;
            this.domain.maxRouteRev = null;
        }
        this.woOpStepRelGridCanEdit = this.gridCanEdit;
        this.workOrderStepGridContainer = GRID_CONTAINERS_GENERIC_NAMES.WO_OPERATION_STEP_GRID_CONTAINER;
        this.workOrderStepGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.WO_OPERATION_STEP_GRID_GENERIC_NAME;
        this.domain.canEditCurrentOperationStep = true;
        this.operationCodes = [];
        this.setGridConfig();
        if (this.userData.businessUnitObj.allowEditRouteFromHost == "F") {
            this.allowEditRouteFromHost = false;
        } else {
            this.allowEditRouteFromHost = true;
        }
        this.opStepListGridData = [];
        this.initOpStepListGridData = [];
        this.loadData(isFromNavigation);

        this.opRecordedEdited = false;
        this.opNewRecord = false;
        this.newRec = 0;
        //this.continueModel = [];

        this.updatedOpSteps = [];
        this.copyStepsOption = "routing";
        this.isAutoSaving = false;

        // update screenIsViewOnly based on current selected work orders status
        if (this.objectIsEmpty(this.userData.menuAccessMap.SFEfrmSfeWorkInstructions822) || this.userData.menuAccessMap.SFEfrmSfeWorkInstructions822.accessType != 'E') {
            this.domain.screenIsViewOnly = true;
            this.unlockAndResetState();
        } else if (this.domain.workInstructions.selectedWo) {
            if (this.checkWorkOrderNotOpen(this.domain.workInstructions.selectedWo)) {
                this.domain.screenIsViewOnly = true;
                this.unlockAndResetState();
            } else if (this.domain.moduleSetupCanEdit === true && (this.domain.workInstructions.selectedWo.manufacturingPlanRequired == "F" || this.domain.workInstructions.selectedWo.planApprovalStatus != "APPROVED")) {
                this.domain.screenIsViewOnly = false;
            } else {
                this.domain.screenIsViewOnly = true;
                this.unlockAndResetState();
            }
        }

        this.serialNumbersGridData = [];
        this.assignedSerialNumbersGridData = [];
        this.stepQuantity = this.domain.workInstructions.selectedWo.orderQty;
        this.prevStepQuantity = this.stepQuantity;
        this.selectCopyStepsGridData = [];
        this.isFetchByStep = false;
        this.serialOperationStepRelationList = [];
        this.isCopyStepOperation = false;
        this.assignSerialPkList = [];
        this.stepsToCopy = [];
        this.serialNumbersGridContainer = "serialNumbersGridContainer";
        this.serialNumbersGridConfig = this.getSerialNumbersGridConfigs();

    }

    addStepRelation() {
        this.acquireLockAndMarkDirty(
            'Step Order - Add',
            () => this.domain.wiLockState.isStepOrderDirty,
            (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
            this.domain.screenIsViewOnly
        );
        this.domain.recordEdited = true;
        this.opRecordedEdited = true;
        this.opNewRecord = true;
        this.checkIfNewRecord = true;
        //gridAddRow(this.workOrderStepGridContainer);
        let params = {
            "stepOrderSub":           1,
            //routeNumber: self.domain.routingData.routeCode.routeNumber,
            "altOperation":           "N",
            "operationStatus":        "W",
            "launchExternalType":     !this.domain.alwEditRouteInspStepOnly ? "N" : "I",
            //routingSequenceId: self.domain.routingData.routeCode.routingSequenceId,
            "opControlInspection":    'F',
            "opControlManufacturing": 'F',
            "opControlOsp":           'F',
            "fromHost":               'F',
            "workOrder":              this.domain.workInstructions.selectedWo.workOrder,
            "reworkStep":             'F',
            "businessUnit":           this.userData.businessUnit,
            "hostItemId":             0,
            "RStatus":                'A',
            "stepOrderAttachmentGrp": 0,
            "stepOrderMtsn":          0,
            "text":                   "",
            "textEdited":             false,
            "stepQty":                this.domain.workInstructions.selectedWo.orderQty

        };
        this.selectedStepIndex = this.selectedStepIndex != null ? this.selectedStepIndex + 1 : this.opStepListGridData.length;
        if (this.selectedStepIndex > this.opStepListGridData.length) {
            this.selectedStepIndex = this.opStepListGridData.length;
        }
        this.opStepListGridData.splice(this.selectedStepIndex, 0, params);
        this.selectedStep = params;
        this.newRec = this.selectedStepIndex;
        let dataGrid = this.workOrderStepGridComponent.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedStepIndex]);
        this.domain.workInstructions.selectedOperationStepIndex = this.selectedStepIndex;
        this.domain.workInstructions.selectedOperationStep = this.selectedStep;
        this.stepOrderAttachSettings.attachmentGrp = 0;
        this.getSpecificInstructionList(this.selectedStep);
    }

    RowValidation(data, applyingStepList) {
        if (this.checkIfNewRecord) {
            this.checkIfNewRecord = false;
            return;
        }
        let response = true;
        if (data.stepOrder) {
            if (data.operationCode) {
                var duplicate = 0;
                for (var i = 0; i < this.opStepListGridData.length; i++) {
                    if (
                        (this.opStepListGridData[i].stepOrder == data.stepOrder) &&
                        (this.opStepListGridData[i].stepOrderSub == data.stepOrderSub)) {
                        duplicate++;
                    }
                }
                if (duplicate > 1) {
                    response = false;
                    this.warningMessage = this.vari[0].DUPLICATE_ROUTING_STEP;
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
                this.warningMessage = this.vari[0].BLANK_OPERATION_CODE;
                showModal('#generalRoutingOpWarningModal');
            }
        } else {
            response = false;
            this.warningMessage = this.vari[0].BLANK_STEP_ORDER;
            showModal('#generalRoutingOpWarningModal');
        }

        if (data.opControlInspection == "T" && data.launchExternalType != "I" && data.launchExternalType != "S") {
            response = false;
            this.warningMessage = this.vari[0].OPERATION_CODE_INSPECTION;
            showModal('#generalRoutingOpWarningModal');
        }

        if (data.opControlInspection != "T" && data.launchExternalType != "N" && data.launchExternalType != "P") {
            response = false;
            this.warningMessage = this.vari[0].OPERATION_CODE_NOT_INSPECTION;
            showModal('#generalRoutingOpWarningModal');
        }

        if (this.domain.workInstructions.selectedWo.planNumber !== 0) {
            response = response && this.opStepListValid(data, applyingStepList);
        }

        let len = this.serialNumbersGridData?.length;
        if (!(data.stepQty > 0 && data.stepQty <= this.domain.workInstructions.selectedWo.orderQty && ((len && Number.isInteger(data.stepQty)) || !len))) {
            // checkWordOrder will be replaced by serialize and non serialize condition
            response = false;
            this.setStepQuantityWarningMessage();

            let row = this.workOrderStepGridComponent.getGridInstance().getSelectedRowsData();
            let fieldName = "stepQty";
            this.showWarningMessage(this.getVariMessage(this.warningMessage)).then(() => {
                this.focusCellByStepQuantity(fieldName, this.selectedStep);
            });
        }

        return response;
    }

    setStepQuantityWarningMessage() {
        if ((this.domain.workInstructions.selectedWo.traceByInventoryItemNumber === "T" || this.assignedSerialNumbersGridData === null || this.assignedSerialNumbersGridData.length === 0)
            && parseInt(this.domain.workInstructions.selectedWo.stepQty.toString()) !== this.domain.workInstructions.selectedWo.stepQty) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_STEP_QUANTITY_FOR_SERIALIZED_WO;
        } else {
            this.warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_STEP_QUANTITY_FOR_NON_SERIALIZED_WO;
        }
    }

    focusCellByStepQuantity(field, taskPlan) {
        let dataGrid = this.workOrderStepGridComponent.getGridInstance();

        let rowIndex = dataGrid.getRowIndexByKey(taskPlan);
        let cellElement = dataGrid.getCellElement(rowIndex, field);

        if (rowIndex >= 0) {
            dataGrid.focus(cellElement);
            dataGrid.editCell(rowIndex, field);
            dataGrid.selectRowsByIndexes([rowIndex]);
        }
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    saveStepRelation(newSelectedRow) {
        let dataGrid = this.workOrderStepGridComponent.getGridInstance();
        dataGrid.saveEditData().then(() => {
            if (this.RowValidation(this.selectedStep, false)) {
                TipAttachmentBarComponent.saveAttachmentBars(this.allAttachmentBarSettings).then(() => {
                    //needed for only sending over edited records moving record edited and new rec checks to this method
                    this.selectedStep.operationStatus = this.selectedStep.altOperation == 'N' ? 'W' : 'A';
                    this.selectedStep.planApprovalStatus = "NEW";
                    if (this.serialNumbersGridData.length !== 0 && this.selectedStep.stepQty < this.domain.workInstructions.selectedWo.orderQty) {
                        this.isCopyStepOperation = false;
                        this.showSerialNumberCompletionModal();
                    }
                    this.updateSaveStepsList(this.selectedStep);
                    if (this.isAutoSaving) {
                        this.isAutoSaving = false;
                        this.updateSelectedData(newSelectedRow, this);
                    }
                    this.newRec = this.selectedStepIndex;
                });
            } else if (this.isAutoSaving) {
                this.isAutoSaving = false;
                this.newRec = this.selectedStepIndex;
                dataGrid.selectRowsByIndexes([this.selectedStepIndex]);
            }
        });
    }

    updateSaveStepsList(selectedStep) {
        if (this.opNewRecord == true) {
            this.updatedOpSteps.push(lodash.cloneDeep(selectedStep));
        } else {
            let recordAdded = false;
            for (var i = 0; i < this.updatedOpSteps.length; i++) {
                if (this.updatedOpSteps[i].groupId == selectedStep.groupId) {
                    this.updatedOpSteps[i] = lodash.cloneDeep(selectedStep);
                    recordAdded = true;
                    break;
                }
            }
            if (recordAdded == false) {
                this.updatedOpSteps.push(lodash.cloneDeep(selectedStep));
            }
        }

        // Enable Apply button since we now have pending work order changes.
        // Do NOT call releaseLockAndMarkClean here — that would drop pendingSaveCount
        // to 0, releasing the WI lock and disabling button9 and Apply button.
        this.domain.recordEdited = true;
        this.selectedStepCopy = null;
        this.opRecordedEdited = false;
        this.opNewRecord = false;
    }

    updateStepQuantity() {
        if (!(this.stepQuantity > 0 && this.stepQuantity <= this.domain.workInstructions.selectedWo.orderQty)) {
            this.setStepQuantityWarningMessage();
            this.showWarningMessage(this.getVariMessage(this.warningMessage));
        } else {
            if (this.prevStepQuantity !== this.stepQuantity) {
                this.prevStepQuantity = this.stepQuantity;
                this.enableEditOption = true;
            } else {
                return;
            }
        }
    }

    rowCancelChanges() {
        TipAttachmentBarComponent.cancelAttachmentBars(this.allAttachmentBarSettings).then(() => {
            if (this.opNewRecord == true) {
                this.opStepListGridData.splice(this.selectedStepIndex, 1);
                if (this.opStepListGridData.length > 0) {
                    if (this.selectedStepIndex == 0) {
                        this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                        this.domain.workInstructions.selectedOperationStepIndex = this.selectedStepIndex;
                        this.domain.workInstructions.selectedOperationStep = this.selectedStep;
                    } else {
                        this.selectedStepIndex--;
                        this.newRec = this.selectedStepIndex;
                        this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                        this.domain.workInstructions.selectedOperationStepIndex = this.selectedStepIndex;
                        this.domain.workInstructions.selectedOperationStep = this.selectedStep;
                    }
                    let dataGrid = this.workOrderStepGridComponent.getGridInstance();
                    dataGrid.selectRows([this.selectedStep], false);
                }
            } else {
                this.selectedStep = this.selectedStepCopy;
                this.opStepListGridData[this.selectedStepIndex] = this.selectedStepCopy;
                this.domain.workInstructions.selectedOperationStepIndex = this.selectedStepIndex;
                this.domain.workInstructions.selectedOperationStep = this.selectedStep;
                this.getOperationNotesData(this.selectedStep);
            }

            // Only release the WI lock if there are no staged changes waiting for Apply.
            // If updatedOpSteps has entries, keep the lock so Apply button stays enabled.
            if (this.updatedOpSteps.length > 0) {
                this.selectedStepCopy = null;
                this.opRecordedEdited = false;
                this.opNewRecord = false;
            } else {
                this.releaseLockAndMarkClean(
                    'Step Order',
                    () => this.domain.wiLockState.isStepOrderDirty,
                    (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
                    () => {
                        this.selectedStepCopy = null;
                        this.opRecordedEdited = false;
                        this.opNewRecord = false;
                    }
                );
            }
        });
    }

    deleteStepRelation() {
        this.acquireLockAndMarkDirty(
            'Step Order - Delete',
            () => this.domain.wiLockState.isStepOrderDirty,
            (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
            this.domain.screenIsViewOnly
        );
        let request: NonconformanceGetRequestDTO = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "workOrder":      this.selectedStep.workOrder,
            "operationCode":  this.selectedStep.operationCode,
            "stepOrder":      this.selectedStep.stepOrder,
            "stepOrderSub":   this.selectedStep.stepOrderSub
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
                    this.tipSharedService.messageDialogBoxService.show(this.vari[0].NC_RECORDS_ASSOCIATED_SO_OPERATION_STEP_CANNOT_BE_DELETED, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.recordEdited = true;
                    this.selectedStep.RStatus = 'I';
                    this.selectedStep.planApprovalStatus = "NEW";
                    this.deletedStepRelationList.push(this.selectedStep);
                    this.updateSaveStepsList(this.selectedStep);
                    this.clearUpdatedOpStepsList(this.selectedStep);
                    this.opStepListGridData.splice(this.selectedStepIndex, 1);
                    if (this.opStepListGridData.length > 0) {
                        if (this.selectedStepIndex == 0) {
                            this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                            this.domain.workInstructions.selectedOperationStepIndex = this.selectedStepIndex;
                            this.domain.workInstructions.selectedOperationStep = this.selectedStep;
                        } else {
                            this.selectedStepIndex--;
                            this.newRec = this.selectedStepIndex;
                            this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                            this.domain.workInstructions.selectedOperationStepIndex = this.selectedStepIndex;
                            this.domain.workInstructions.selectedOperationStep = this.selectedStep;
                        }
                        let dataGrid = this.workOrderStepGridComponent.getGridInstance();
                        dataGrid.selectRows([this.selectedStep], false);
                    }
                }
            });
    }

    applyRequest() {
        this.warningMessage = this.vari[0].APPLY_SESSION_CHANGES;
        this.continueModel = this.applyStepRelation;
        showModal('#yesRoutingOpWarningModal');
    }

    applyStepRelation() {
        var allowSave = true;
        if (!this.validateOperationStepsList(this.opStepListGridData)) {
            return;
        }
        for (var i = 0; i < this.opStepListGridData.length; i++) {
            if (!this.RowValidation(this.opStepListGridData[i], true)) {
                allowSave = false;
            }
        }

        if (allowSave == true) {
            let params = {
                "businessUnit":                 this.userData.businessUnit,
                "isNew":                        false,
                "workOrderRecord":              this.convertDatesForServer(this.domain.workInstructions.selectedWo),
                "woOperationStepsList":         this.updatedOpSteps,
                "initWoOperationStepsList":     this.initOpStepListGridData,
                //skip adding a template
                "skipSpecificRouting":          true,
                "cloneInstructions":            true,
                "fromSfeWorkInstructionScreen": true,
                "serialOperationStepRelationList": this.serialOperationStepRelationList

            };
            params.workOrderRecord.workOrderRevision = -1;
            this.angularDataService.saveOrUpdateWorkOrderData(params).pipe(map(response => response.body))
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('operationList: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        showModal('#generalRoutingOpWarningModal');
                    } else {
                        this.updateDmWhereUsedList();
                        if (this.domain.newRecord == true) {
                            this.domain.current.gridResults.push(data.workOrder);

                            this.domain.current.recordIndex = (this.domain.current.gridResults.length - 1);
                        } else {
                            this.domain.current.gridResults[this.domain.current.recordIndex] = data.workOrder;
                        }
                        let manufacturingPlanRequired = lodash.cloneDeep(this.domain.workInstructions.selectedWo.manufacturingPlanRequired);
                        this.domain.workInstructions.selectedWo = data.workOrder;
                        this.domain.workInstructions.selectedWo.manufacturingPlanRequired = manufacturingPlanRequired;
                        this.convertDates(this.domain.workInstructions.selectedWo);
                        this.domain.auditTrailRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
                        this.domain.maxRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
                        this.opStepListGridData = data.woOperationStepsList;
                        this.initOpStepListGridData = lodash.cloneDeep(data.woOperationStepsList);
                        this.setWorkOrderMaxStepAndSubStep(this.opStepListGridData);
                        this.setUpdatedWoValuesInWorkOrderList(this.domain.workInstructions.selectedWo);
                        this.domain.newRecord = false;
                        this.domain.recordEdited = false;

                        for (var j = 0; j < this.opStepListGridData.length; j++) {
                            if (this.selectedStep.stepOrder == this.opStepListGridData[j].stepOrder) {
                                this.selectedStepIndex = j;
                            }
                        }

                        this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                        this.domain.workInstructions.selectedOperationStepIndex = this.selectedStepIndex;
                        this.domain.workInstructions.selectedOperationStep = this.selectedStep;
                        this.newRec = this.selectedStepIndex;
                        this.updatedOpSteps = [];

                        if (data.workOrder && data.workOrder.planApprovalStatus) {
                            this.setWorkOrderApprovalStatus(data.workOrder.planApprovalStatus);
                        }

                        this.releaseLockAndMarkClean(
                            'Step Order',
                            () => this.domain.wiLockState.isStepOrderDirty,
                            (value) => { this.domain.wiLockState.isStepOrderDirty = value; }
                        );

                        this.isFetchByStep = true;
                        this.loadAssignedSerialNumbersForOperationStep();
                    }
                });
        }
    }

    setUpdatedWoValuesInWorkOrderList(updatedWo) {
        if (!(this.domain.workInstructions.workOrderList && this.domain.workInstructions.workOrderList.length > 0)) {
            return;
        }
        let selectedWo = this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex];
        selectedWo.auditTrailRevision = updatedWo.auditTrailRevision;
        selectedWo.whoModifiedRouting = updatedWo.whoModifiedRouting;
        selectedWo.dateModifiedRouting = updatedWo.dateModifiedRouting;
        selectedWo.workOrderRevision = updatedWo.workOrderRevision;
    }

    setWorkOrderApprovalStatus(status) {
        this.domain.workInstructions.header.approvalStatus = status;
        if (this.domain.workInstructions.workOrderList && this.domain.workInstructions.workOrderList.length > 0) {
            this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex].planApprovalStatus = status;
        }
    }

    modelClickYes() {
        this.continueModel();
    }

    cancelRequest() {
        this.warningMessage = this.vari[0].CANCEL_SESSION_CHANGES;
        this.continueModel = this.cancelStepRelation;
        showModal('#yesRoutingOpWarningModal');
    }

    cancelStepRelation() {
        this.releaseLockAndMarkClean(
            'Step Order',
            () => this.domain.wiLockState.isStepOrderDirty,
            (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
            () => {
                this.domain.recordEdited = false;
                this.opNewRecord = false;
                this.opRecordedEdited = false;
            }
        );
        this.opStepListGridData = [];
        this.initOpStepListGridData = [];
        this.domain.workInstructions.header.approvalStatus = "APPROVED";
        this.deletedStepRelationList = [];
        this.activate();
    }

    isOperationStepReadOnly(operationStep) {
        return lodash.get(this, "domain.workInstructions.selectedWo.planApprovalStatus", "APPROVED") != 'NEW'
            || this.domain.screenIsViewOnly
            || !operationStep
            || (operationStep.fromHost == "T" && !this.allowEditRouteFromHost)
            || (operationStep.operationStatus != 'W' && operationStep.operationStatus != 'A')
            || (this.opRecordedEdited && operationStep != this.selectedStep);
    }

    isStepOnHold(operationStep, ignoreOpRecordEdited) {
        return (ignoreOpRecordEdited || !this.opRecordedEdited) // if record is in edit mode then don't prevent, validation will handle this
            && !this.isEditableBasedOnHoldStep(operationStep);
    }

    isEditableBasedOnHoldStep (operationSteps ) {
        if (!operationSteps) {
            operationSteps = lodash.get(this.domain, "workInstructions.selectedOperationStep", null);
        }
        return (this.domain.workInstructions && this.domain.workInstructions.queryType == 'routing') || ((!lodash.get(operationSteps, "gworkOrderOperStepsPk", 0)
                    || !this.isOperationStepOnHold(operationSteps)));
    }

    allowGridUpdate() {
        return this.domain.workInstructions.selectedWo.planApprovalStatus == 'NEW'
            && !this.domain.screenIsViewOnly
            && !this.domain.workInstructions.selectedWo.changeEventParentWorkOrder
            && !this.domain.wiLockState.lockedByOther;
    }

    woGetListGridConfigs() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.workOrderStepGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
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
            if (keys.length == 0 && (!self.newRec || self.newRec == -1)) {
                e.component.selectRowsByIndexes([0]);
                self.selectedStepIndex = 0;
                self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
                self.domain.workInstructions.selectedOperationStepIndex = self.selectedStepIndex;
                self.domain.workInstructions.selectedOperationStep = self.selectedStep;
                self.getSpecificInstructionList(this.selectedStep);
            } else if (self.isAutoSaving == false) {
                e.component.selectRowsByIndexes([self.newRec]);
            }
            let flag = !self.domain.workInstructions.selectedWo ? true : self.domain.workInstructions.selectedWo.planNumber !== 0;
            e.component.columnOption("alternateGrp", "visible", flag);
            e.component.columnOption("alternateGrp", "showInColumnChooser", flag);
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData[0] == self.selectedStep) {
                return;
            }
            if (self.opRecordedEdited) {
                self.isAutoSaving = true;
                self.saveStepRelation(e.selectedRowsData[0]);
            } else {
                self.updateSelectedData(e.selectedRowsData[0], self);
                self.loadAssignedSerialNumbersForOperationStep();
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.getSpecificInstructionList(self.selectedStep);
            }
        };

        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.key && e.key.fromHost == "T" && !this.allowEditRouteFromHost) {
                e.rowElement.classList.add('disabled-row')
            }
        };

        gridConfig.onInitNewRow = (e) => {
            e.data.stepOrderSub = 1;
            //e.data.routingNumber = this.domain.routingData.routeCode.routingNumber;
            e.data.altOperation = "N";
            e.data.launchExternalType = !self.domain.alwEditRouteInspStepOnly ? "N" : "I";
            //e.data.routingSequenceId = this.domain.routingData.routeCode.routingSequenceId;
            e.data.opControlInspection = 'F';
            e.data.opControlManufacturing = 'F';
            e.data.opControlOsp = 'F';
            e.data.fromHost = 'F';
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (!this.allowGridUpdate() || (e.key && e.key.fromHost == "T" && !this.allowEditRouteFromHost)
            || (e.key && e.key.operationStatus != 'W' && e.key.operationStatus != 'A')
            || this.isStepOnHold(e.key, false)   // commenting out this condition for TFS 2319894 (e.key.allowGroupOpCompletion && e.key.allowGroupOpCompletion === "T")
            || (e.key.reqSfeWitness && e.key.reqSfeWitness !== "N") || (e.column.dataField === "stepQty" && e.key && e.key.operationStatus != 'W')) {
                e.cancel = true;
            }
        };

        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && e.data != self.selectedStep) {
                self.newRec = self.opStepListGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([self.newRec]);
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
                    if (self.domain.alwEditRouteInspStepOnly) {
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
                        let additionalCondition: any = self.domain.workInstructions.selectedWo.planNumber !== 0 && options.data.alternateGrp;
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
                        let additionalCondition = self.domain.workInstructions.selectedWo.planNumber !== 0 && options.data.alternateGrp;
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition);
                    };
                }
                if (col.dataField === 'stepOrderSub') {
                    col.cellTemplate = (container, options: any) => {
                        container.append(options.data.stepOrderSub ? options.data.stepOrderSub : '');
                        let additionalCondition = self.domain.workInstructions.selectedWo.planNumber !== 0 && options.data.alternateGrp;
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition);
                    };
                }
                if (col.dataField === 'alternateGrp') {
                    col.cellTemplate = (container, options: any) => {
                        container.append(options.data.alternateGrp ? options.data.alternateGrp : '');
                        let additionalCondition = (self.domain.workInstructions.selectedWo.planNumber !== 0 && options.data.altOperation !== 'Y')
                            || self.domain.workInstructions.selectedWo.planNumber === 0;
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
                        if (self.opRecordedEdited == false) {
                            self.acquireLockAndMarkDirty(
                                'Step Order - Grid Edit',
                                () => self.domain.wiLockState.isStepOrderDirty,
                                (value) => { self.domain.wiLockState.isStepOrderDirty = value; },
                                self.domain.screenIsViewOnly,
                                () => { self.selectedStepCopy = lodash.cloneDeep(self.selectedStep); }
                            );
                        }
                        if (e.dataField == "altOperation") {
                            e.row.data.altOperation = args.value;
                        }
                        e.setValue(args.value);
                        self.domain.recordEdited = true;
                        self.opRecordedEdited = true;
                    };
                    if (e.row) {
                        if (e.dataField == 'stepOrder') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data)
                            || (self.domain.workInstructions.selectedWo.planNumber !== 0 && !!e.row.data.alternateGrp);
                        } else if (e.dataField == 'stepOrderDesc') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data);
                        } else if (e.dataField == 'stepOrderSub') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data)
                            || (self.domain.workInstructions.selectedWo.planNumber !== 0 && !!e.row.data.alternateGrp);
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
                            || (self.domain.workInstructions.selectedWo.planNumber !== 0 && !!e.row.data.alternateGrp);
                        } else if (e.dataField == 'priorityOverrideType') {
                            e.editorOptions.readOnly = e.row.data.operationStatus == 'C'
                            || !self.canEditOpStep(self, e.row.data);
                        } else if (e.dataField == 'alternateGrp') {
                            e.editorOptions.readOnly = !self.canEditOpStep(self, e.row.data)
                            || self.domain.workInstructions.selectedWo.planNumber === 0
                            || (self.domain.workInstructions.selectedWo.planNumber !== 0 && !!e.row.data.alternateGrp);
                        }
                    }
                }
            }
        };

        return gridConfig;
    }

    openFindFormFromGridRow(options: any): void {
        let index = options.rowIndex;
        if(this.opRecordedEdited && index != this.selectedStepIndex) {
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
        return options.data.businessUnit == this.userData.businessUnit
            && !this.domain.screenIsViewOnly
            && !this.domain.wiLockState.lockedByOther
    }

    openOperationFindForm(index) {
        let datagrid = this.workOrderStepGridComponent.getGridInstance();
        this.gridKey = datagrid.getKeyByRowIndex(index);
        if (this.isOperationStepReadOnly(this.gridKey) || !this.canEditOpStep(this, this.gridKey) || !this.isEditableBasedOnHoldStep (this.gridKey)) {
            return;
        }
        this.selectedStepIndex = this.opStepListGridData.indexOf(this.gridKey);
        this.selectedStep = this.gridKey;
        this.domain.workInstructions.selectedOperationStepIndex = this.selectedStepIndex;
        this.domain.workInstructions.selectedOperationStep = this.selectedStep;
        datagrid.selectRows([this.selectedStep], false);
        this.lookUpParams.appliesTo = [ 'APPLIES_TO_MFG' ];
        if (this.domain.alwEditRouteInspStepOnly) {
            this.lookUpParams.launchExternalTypeList = this.domain.allowedOpMethods;
        }

        this.operationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    selectOperationFind (rows) {
        // this.findFormLoaded.operationFindForm = false;
        if (rows && rows.length > 0 && rows[0] && rows[0].operationCode) {
            this.acquireLockAndMarkDirty(
                'Step Order - Operation Selection',
                () => this.domain.wiLockState.isStepOrderDirty,
                (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
                this.domain.screenIsViewOnly,
                () => {
                    if (!this.opRecordedEdited) {
                        this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                    }
                }
            );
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
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    getRouteCodeData() {
        if (this.domain.workInstructions.selectedWo && this.domain.auditTrailRouteRev <= this.domain.workInstructions.selectedWo.auditTrailRevision && this.domain.auditTrailRouteRev != null) {
            let params = {
                "workOrder":    this.domain.workInstructions.selectedWo.workOrder,
                "auditTrailRevision":     this.domain.auditTrailRouteRev,
                "businessUnit": this.userData.businessUnit
            };

            return firstValueFrom(this.angularDataService.getWoOpStepRel(params).pipe(map(response => response.body)))
                .then(data => {
                    $log.info('operationList: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        showModal('#generalRoutingOpWarningModal');
                    } else {
                        this.opStepListGridData = data.woOpStepList;
                        this.initOpStepListGridData = lodash.cloneDeep(data.woOpStepList);
                        this.setWorkOrderMaxStepAndSubStep(this.opStepListGridData);
                        if (this.opStepListGridData && this.opStepListGridData.length > 0) {
                            this.selectedStepIndex = 0;
                            this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                            this.domain.workInstructions.selectedOperationStepIndex = this.selectedStepIndex;
                            this.domain.workInstructions.selectedOperationStep = this.selectedStep;
                            this.newRec = this.selectedStepIndex;
                            this.loadAssignedSerialNumbersForOperationStep();
                        }
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    setGridConfig() {
        if (!this.gridListConfig) {
            this.gridListConfig = this.woGetListGridConfigs();
        } else {
            // let datagrid = this.workOrderStepGridComponent.getGridInstance();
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
        if (!this.opRecordedEdited) {
            this.acquireLockAndMarkDirty(
                'Step Order - Notes Focus',
                () => this.domain.wiLockState.isStepOrderDirty,
                (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
                this.domain.screenIsViewOnly,
                () => { this.selectedStepCopy = lodash.cloneDeep(this.selectedStep); }
            );

            this.domain.recordEdited = true;
            this.opRecordedEdited = true;
        }
    }

    updateText() {
        this.selectedStep.text = this.operationNotes;
        this.selectedStep.textEdited = true;
        this.domain.recordEdited = true;
        this.opRecordedEdited = true;
    }

    saveAttachments(grp) {
        if (!this.opRecordedEdited) {
            this.acquireLockAndMarkDirty(
                'Step Order - Attachment',
                () => this.domain.wiLockState.isStepOrderDirty,
                (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
                this.domain.screenIsViewOnly,
                () => { this.selectedStepCopy = lodash.cloneDeep(this.selectedStep); }
            );
        }
        this.stepOrderAttachSettings.attachmentGrp = grp;
        this.selectedStep.stepOrderAttachmentGrp = grp;
        this.domain.recordEdited = true;
        this.opRecordedEdited = true;
    }

    workCenterFind(index) {
        let datagrid = this.workOrderStepGridComponent.getGridInstance();
        this.gridKey = datagrid.getKeyByRowIndex(index);
        if (this.isOperationStepReadOnly(this.gridKey) || !this.canEditOpStep(this, this.gridKey) || !this.isEditableBasedOnHoldStep (this.gridKey)) {
            return;
        }
        this.selectedStepIndex = this.opStepListGridData.indexOf(this.gridKey);
        this.selectedStep = this.gridKey;
        this.domain.workInstructions.selectedOperationStepIndex = this.selectedStepIndex;
        this.domain.workInstructions.selectedOperationStep = this.selectedStep;
        datagrid.selectRows([this.selectedStep], false);
        this.workCenterFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    workCenterFindFormGridClickOK(data: WorkCenterFindFormEvent): void {
        if (data && data.length > 0 && data[0].workCenter) {
            this.acquireLockAndMarkDirty(
                'Step Order - Work Center Selection',
                () => this.domain.wiLockState.isStepOrderDirty,
                (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
                this.domain.screenIsViewOnly,
                () => {
                    if (!this.opRecordedEdited) {
                        this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                    }
                }
            );
            this.gridKey.workCenter = data[0].workCenter;
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    openDepartmentFind(index) {
        let datagrid = this.workOrderStepGridComponent.getGridInstance();
        this.gridKey = datagrid.getKeyByRowIndex(index);
        if (this.isOperationStepReadOnly(this.gridKey) || !this.canEditOpStep(this, this.gridKey) || !this.isEditableBasedOnHoldStep (this.gridKey)) {
            return;
        }
        this.selectedStepIndex = this.opStepListGridData.indexOf(this.gridKey);
        this.selectedStep = this.gridKey;
        this.domain.workInstructions.selectedOperationStepIndex = this.selectedStepIndex;
        this.domain.workInstructions.selectedOperationStep = this.selectedStep;
        datagrid.selectRows([this.selectedStep], false);
        this.index = index;
        this.departmentFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    departmentFindFormGridClickOK(rows) {
        if (rows != null && rows.length > 0) {
            this.acquireLockAndMarkDirty(
                'Step Order - Department Selection',
                () => this.domain.wiLockState.isStepOrderDirty,
                (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
                this.domain.screenIsViewOnly,
                () => {
                    if (!this.opRecordedEdited) {
                        this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
                    }
                }
            );
            this.gridKey.deptCode = rows[0].deptCode;
            this.opRecordedEdited = true;
            this.domain.recordEdited = true;
        }
    }

    hideFirstPane() {
        if (!this.secondPaneVisible) {
            // showSecondPane("workOrderStepSplitter");
            this.secondPaneVisible = true;
        }
        // hideFirstPane("workOrderStepSplitter");
        this.firstPaneVisible = false;
    }

    showBothPane() {
        if (!this.firstPaneVisible) {
            // showFirstPane("workOrderStepSplitter");
            this.firstPaneVisible = true;
        } else if (!this.secondPaneVisible) {
            // showSecondPane("workOrderStepSplitter");
            this.secondPaneVisible = true;
        }
    }

    hideSecondPane() {
        if (!this.firstPaneVisible) {
            // showFirstPane("workOrderStepSplitter");
            this.firstPaneVisible = true;
        }
        // hideSecondPane("workOrderStepSplitter");
        this.secondPaneVisible = false;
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

        if (this.domain.alwEditRouteInspStepOnly) {
            params.launchExternalTypeList = this.domain.allowedOpMethods;
        }
        return firstValueFrom(this.angularDataService.getRoutingData(params).pipe(map(response => response.body)))
            .then(data => {
                $log.info('routingList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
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

        if (this.domain.alwEditRouteInspStepOnly) {
            params.launchExternalTypeList = this.domain.allowedOpMethods;
        }

        return firstValueFrom(this.angularDataService.getGWorkOrderOperationStepList(params)).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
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
        this.currentSelectedIndex = null;
        this.defaultSelectAll = true;
    }

    initCopySteps() {
        hideModal('#copyStepsOptionModal');

        this.messageDialogBoxService.show("SELECT_COPY_OP_STEP_REL_TO_WO", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.launchExternalTypeList = this.domain.alwEditRouteInspStepOnly ? this.domain.allowedOpMethods : null;
                if (this.copyStepsOption === 'routing') {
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
        this.selectCopyStepsGridData = selectedData.operationSteps ? selectedData.operationSteps : [];
        this.stepQuantity = this.domain.workInstructions.selectedWo.orderQty;
        this.prevStepQuantity = this.stepQuantity;
        if (this.selectCopyStepsGridData.length !== 0) {
            this.selectCopyStepsGridData.forEach(record => record.stepQty = this.stepQuantity);
        }
        this.originalSelectCopySteps = lodash.cloneDeep(this.selectCopyStepsGridData);
        this.saveCopyStepsGridData = lodash.cloneDeep(this.selectCopyStepsGridData);
        this.clearSelectedStep();
        this.defaultSelectAll = true;
        this.selectCopyStepsGridModalHeader = this.getVariMessage(this.copyStepsOption === 'routing' ? "SELECT_ROUTING_STEPS" : "SELECT_WORK_ORDER_STEPS");
        this.selectCopyStepsGridConfig = this.getSelectCopyStepsGridConfig();
        showModal("#selectCopyStepsGridForWo");
    }

    getSelectCopyStepsGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.selectCopyStepsGridContainer);
        gridConfig.columns = this.getHistoryOpStepsColumns(this.vari[0]);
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
                this.currentSelectedIndex = e.component.getVisibleRows().map(vrow => vrow.data).indexOf(e.data);
                e.component.selectRowsByIndexes(this.currentSelectedIndex);

                if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                    if (editableDataFields.includes(e.column.dataField)) {
                        e.component.editCell(this.currentSelectedIndex, e.column.dataField);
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
                        this.hasEditedSelectedStep = true;
                        this.currentSelectedStep = e.row.data;
                        this.enableEditOption = true;
                    };
                }
            }
        };

        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (this.defaultSelectAll) {
                this.defaultSelectAll = false;
                e.component.selectAll();
            } else if (!(keys && keys.length > 0) && this.currentSelectedIndex != null) {
                e.component.selectRowsByIndexes(this.currentSelectedIndex);
            }
        };

        return gridConfig;
    }

    continueCopySteps() {
        let dataGrid = this.selectCopyStepsGridComponent.getGridInstance();;
        let stepsToCopy = dataGrid.getSelectedRowsData();
        if (stepsToCopy.length) {
            let hasDup = false;
            let holdStepValidationPassed = true;
            let res = null;
            for (let i = 0; i < stepsToCopy.length; i++) {
                let step = stepsToCopy[i];
                res = this.opStepListGridData.find( item => {
                    return item.stepOrder == step.stepOrder && item.stepOrderSub == step.stepOrderSub;
                });
                if ( res ) {
                    hasDup = true;
                }
            }
            if (!holdStepValidationPassed) {
                this.warningMessage = this.getVariMessage("ONE_OR_MORE_SELECTED_STEP_ORDER_SUB_STEP_ORDER_RECORDS_TO_COPY_ARE_LESS_THAN_THE_HOLD_STEP_ORDER_1_SUB_STEP_ORDER_2");
                this.warningMessage = this.warningMessage.replace("%1%", lodash.get(this, "domain.workInstructions.selectedWo.holdStepOrder", 0));
                this.warningMessage = this.warningMessage.replace("%2%", lodash.get(this, "domain.workInstructions.selectedWo.holdStepOrderSub", 0));
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => showModal("#selectCopyStepsGridForWo"));
            } else if ( hasDup ) {
                this.messageDialogBoxService.show("STEP_EXIST_WORK_ORDER_COPY_OVER", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.initiateCopyStep(stepsToCopy);
                    } else {
                        showModal("#selectCopyStepsGridForWo");
                    }
                });
            } else {
                this.assignSerialPkList = [];
                if (this.serialNumbersGridData.length !== 0 && this.stepQuantity < this.domain.workInstructions.selectedWo.orderQty) {
                    this.isCopyStepOperation = true;
                    this.stepsToCopy = stepsToCopy;
                    this.showSerialNumberCompletionModal();
                } else {
                    this.initiateCopyStep(stepsToCopy);
                }
            }
        }
    }

    initiateCopyStep(stepsToCopy) {
        getUserDecisionOnFromHostValue(this, stepsToCopy, this.opStepListGridData, this.messageDialogBoxService).then(copyStepsAsHostObj => {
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
            "workOrder":                             this.convertDatesForServer(this.domain.workInstructions.selectedWo),
            "copyAsHostForNonMatchingStepsFromHost": copyStepsAsHostObj.copyAsHostForNonMatchingStepsFromHost
        };

        if (copyStepsAsHostObj.copyAsHostForNonMatchingStepsFromHost != "T") {
            params.gSerialAssignPkList = this.assignSerialPkList;
        } else {
            stepsToCopy.forEach(step => step.stepQty = this.domain.workInstructions.selectedWo.orderQty);
        }

        if (this.copyStepsOption === 'routing') {
            params.copyStepsFrom = 'routing';
            params.routeStepsToCopy = stepsToCopy;
            params.initRouteStepsToCopy = this.originalSelectCopySteps;
        } else {
            params.copyStepsFrom = 'workOrder';
            params.woStepsToCopy = stepsToCopy;
            params.initWoStepsToCopy = this.originalSelectCopySteps;
        }
        params.workOrder.workOrderRevision = -1;

        this.angularDataService.copyStepsToWorkOrder(params).subscribe(data => {
            if (data.message) {
                self.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.current.gridResults[this.domain.current.recordIndex] = data.workOrder;
                let manufacturingPlanRequired = lodash.cloneDeep(this.domain.workInstructions.selectedWo.manufacturingPlanRequired);
                if (data.workOrder) {
                    let currentWorkOrder = this.domain.workInstructions.workOrderList.find(queryWorkOrder => queryWorkOrder.workOrder == data.workOrder.workOrder);
                    lodash.merge(currentWorkOrder, data.workOrder);
                }
                this.domain.workInstructions.selectedWo = data.workOrder;
                lodash.merge(this.domain.workInstructions.selectedWo, data.workOrder);
                this.domain.workInstructions.selectedWo.manufacturingPlanRequired = manufacturingPlanRequired;
                this.convertDates(this.domain.workInstructions.selectedWo);

                this.domain.auditTrailRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
                this.domain.maxRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
                this.opStepListGridData = data.woOperationStepsList;
                this.initOpStepListGridData = lodash.cloneDeep(data.woOperationStepsList);
                this.setWorkOrderMaxStepAndSubStep(this.opStepListGridData);

                for (var j = 0; j < this.opStepListGridData.length; j++) {
                    if (this.selectedStep.stepOrder == this.opStepListGridData[j].stepOrder) {
                        this.selectedStepIndex = j;
                    }
                }

                this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                this.domain.workInstructions.selectedOperationStepIndex = this.selectedStepIndex;
                this.domain.workInstructions.selectedOperationStep = this.selectedStep;
                this.newRec = this.selectedStepIndex;
                this.updatedOpSteps = [];
                if (data.workOrder && data.workOrder.planApprovalStatus) {
                    this.setWorkOrderApprovalStatus(data.workOrder.planApprovalStatus);
                }
                this.getSpecificInstructionList(this.selectedStep);
                this.sendNotificationWithValue(0, this.domain.workInstructions.selectedWo?.workOrder, this.domain.wiLockModuleCode);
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
        this.stepOrderAttachSettings = {
            "isViewOnly":          (this.domain.workInstructions.header.approvalStatus !== 'NEW' || !this.canEditOpStep(this, this.domain.workInstructions.selectedOperationStep) || this.domain.wiLockState.lockedByOther === true),
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(this.stepOrderAttachSettings);
        this.allAttachmentBarSettings = [ this.stepOrderAttachComponent ];
    }

    gapInAlternateGroupExists(currentPos, limit) {
        return (currentPos > 0 && currentPos + 1 < limit
            && this.opStepListGridData[currentPos + 1].alternateGrp && this.opStepListGridData[currentPos - 1].alternateGrp
            && this.opStepListGridData[currentPos].alternateGrp !== this.opStepListGridData[currentPos + 1].alternateGrp
            && this.opStepListGridData[currentPos - 1].alternateGrp === this.opStepListGridData[currentPos + 1].alternateGrp);
    }

    existAlternateGroupWithoutSeq(currentPos, limit) {
        if ((currentPos - 1) >= 0 &&
            (this.opStepListGridData[currentPos - 1].alternateGrp) != this.opStepListGridData[currentPos].alternateGrp) {
            for (let index = currentPos - 2 ; index >= 0; index--) {
                if (this.opStepListGridData[index].alternateGrp
                    && this.opStepListGridData[index].alternateGrp == this.opStepListGridData[currentPos].alternateGrp) {
                    return true;
                }
            }
        }

        if ((currentPos + 1) < limit &&
            (this.opStepListGridData[currentPos + 1].alternateGrp) != this.opStepListGridData[currentPos].alternateGrp) {
            for (let index = currentPos + 2 ; index < limit; index++) {
                if (this.opStepListGridData[index].alternateGrp
                    && this.opStepListGridData[index].alternateGrp == this.opStepListGridData[currentPos].alternateGrp) {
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
            this.opNewRecord ? 'INSERTION_OP_STEP_ALT_GRP_BREAKS_SEQUENCE' : 'EDITING_OP_STEP_ALT_GRP_BREAKS_SEQUENCE';

        let currentPos = this.opStepListGridData
            .findIndex(row => row.stepOrder === data.stepOrder
                                        && row.stepOrderSub === data.stepOrderSub && row.businessUnit === data.businessUnit);

        if (this.gapInAlternateGroupExists(currentPos, this.opStepListGridData.length)) {
            isValid = false;
            this.messageDialogBoxService.show(this.getVariMessage(errorMessage).replace("%1%", data.alternateGrp),
                this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                //focusGridCell(this.gridListContainer, currentPos, 'alternateGrp');
            });
        } else if (this.existAlternateGroupWithoutSeq(currentPos, this.opStepListGridData.length)) {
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
        this.hasEditedSelectedStep = false;
        this.currentSelectedStep = null;
        this.enableEditOption = false;
        let dataGrid = this.selectCopyStepsGridComponent.getGridInstance();;
        dataGrid.refresh();
    }

    saveTempCopySteps() {
        let dataGrid = this.selectCopyStepsGridComponent.getGridInstance();
        this.selectCopyStepsGridData.forEach(record => record.stepQty = this.stepQuantity);

        dataGrid.saveEditData().then(() => {
            this.saveCopyStepsGridData = lodash.cloneDeep(this.selectCopyStepsGridData);
            this.clearSelectedStep();
        });
    }

    cancelTempCopySteps() {
        let dataGrid = this.selectCopyStepsGridComponent.getGridInstance();;
        dataGrid.cancelEditData();
        this.selectCopyStepsGridData = lodash.cloneDeep(this.saveCopyStepsGridData);
        this.clearSelectedStep();
    }

    isDisabledStepQuantity() {
        return this.selectCopyStepsGridData === null  || this.selectCopyStepsGridData.length === 0;
    }

    // Clean up updatedOpSteps before saving when a setp is added and deleted before saving.
    clearUpdatedOpStepsList(selectedStep) {
        if (this.isNullOrEmpty(selectedStep.gworkOrderOperStepsPk)) {
            for (var i = 0; i < this.updatedOpSteps.length; i++) {
                if (this.updatedOpSteps[i].stepOrder == selectedStep.stepOrder &&
                    this.updatedOpSteps[i].stepOrderSub == selectedStep.stepOrderSub) {
                    this.updatedOpSteps.splice(i, 1);
                    break;
                }
            }
        }
    }

    canEditOpStep(self, data) {
        return !self.domain.alwEditRouteInspStepOnly || self.domain.allowedOpMethods.includes(lodash.get(data, "launchExternalType", ""));
    }

    isDisabledSerialNumber() {
        return this.assignedSerialNumbersGridData === null || this.assignedSerialNumbersGridData.length === 0;
    }

    updateSelectedData(selectedRow, self) {
        self.selectedStepIndex = self.opStepListGridData.indexOf(selectedRow);
        if (self.selectedStepIndex != -1) {
            self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
            self.domain.workInstructions.selectedOperationStepIndex = self.selectedStepIndex;
            self.domain.workInstructions.selectedOperationStep = self.selectedStep;
            self.domain.canEditCurrentOperationStep = true;
            self.stepOrderAttachSettings.isViewOnly = (self.domain.workInstructions.selectedOperationStep
                && (self.domain.workInstructions.selectedOperationStep.operationStatus == 'C' || !self.domain.canEditCurrentOperationStep))
                || self.domain.workInstructions.header.approvalStatus !== 'NEW'
                || !self.canEditOpStep(self, self.domain.workInstructions.selectedOperationStep)
                || self.domain.wiLockState.lockedByOther === true;

            if (!self.objectIsEmpty(self.opStepListGridData)) {
                self.operationNotes = self.opStepListGridData[self.selectedStepIndex].text;
                self.stepOrderAttachSettings.attachmentGrp = self.opStepListGridData[self.selectedStepIndex].stepOrderAttachmentGrp;
                self.getOperationNotesData(self.opStepListGridData[self.selectedStepIndex]);
                self.getSpecificInstructionList(self.selectedStep);
            }
        } else {
            self.selectedStep = null;
            self.domain.workInstructions.selectedOperationStep = null;
        }
    }

    showSerialNumbersModal() {
        let dataGrid = this.serialNumbersGridComponent.getGridInstance();
        dataGrid.refresh();
        dataGrid.repaint()
        showModal("#serialNumbersModal");
    }

    loadAssignedSerialNumbersForOperationStep() {
        this.hasDestroyedSerial = false;
        if (this.domain.workInstructions && this.domain.workInstructions.selectedWo && this.domain.workInstructions.selectedWo.workOrder) {
            let params = {
                "workOrder":     this.domain.workInstructions.selectedWo.workOrder,
                "businessUnit":  this.userData.businessUnit,
                "fetchByStep":   this.checkStepQtyDifferent(),
                "stepOrder":     this.domain.workInstructions.selectedOperationStep?.stepOrder,
                "stepOrderSub":  this.domain.workInstructions.selectedOperationStep?.stepOrderSub,
                "operationCode": this.domain.workInstructions.selectedOperationStep?.operationCode
            };
            this.workOrderStepRelationService.getAssignedSerialNumbersForWorkOrder(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.assignedSerialNumberList) {
                        if (this.isFetchByStep === false) {
                            this.serialNumbersGridData = data.assignedSerialNumberList;
                            this.isFetchByStep = true;
                            this.loadAssignedSerialNumbersForOperationStep();
                        } else {
                            this.assignedSerialNumbersGridData = data.assignedSerialNumberList;
                        }
                    }
                }
            });
        }
    }

    checkStepQtyDifferent() {
        return this.isFetchByStep && this.domain.workInstructions.selectedWo && this.domain.workInstructions.selectedOperationStep &&
            this.domain.workInstructions.selectedOperationStep.stepQty !== this.domain.workInstructions.selectedWo.orderQty;
    }

    getSerialNumbersGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getSerialNumbersGridColumns(this.vari[0]);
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
                        self.hasDestroyedSerial = true;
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
        this.serialNumbersGridData.forEach(item => this.domain.serialNumbers.push(item.serialNum));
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
            this.warningMessage = this.getVariMessage("NUMBER_OF_SELECTED_SERIAL_NUMBERS_NOT_EQUAL_STEP_QTY");
            this.warningMessage = this.warningMessage.replace("%1%", stepQty);
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
        this.serialNumbersGridData.forEach((item: any) => (serialAssignedList.includes(item.serialNum) && gSerialAssignPkList.push(item.gSerialAssignPk)  ));
        return gSerialAssignPkList;
    }
    selectSerialModalClickOk() {
        let selectedOpts = $('#assignedSerial option');

        if (this.isCopyStepOperation ) {
            if (this.validateAssignSerialLength(selectedOpts.length, this.stepQuantity)) {
                this.isCopyStepOperation = false;
                this.assignSerialPkList = this.getAssignPkListFromSerialNumber(selectedOpts);
                this.initiateCopyStep(this.stepsToCopy);
            }
        } else {
            if (this.validateAssignSerialLength(selectedOpts.length, this.selectedStep.stepQty)) {
                if (this.domain.workInstructions && this.domain.workInstructions.selectedWo && this.domain.workInstructions.selectedWo.workOrder) {
                    let serialOperationStepRelation = {
                        "workOrder":           this.domain.workInstructions.selectedWo.workOrder,
                        "businessUnit":        this.userData.businessUnit,
                        "stepOrder":           this.domain.workInstructions.selectedOperationStep.stepOrder,
                        "stepOrderSub":        this.domain.workInstructions.selectedOperationStep.stepOrderSub,
                        "operationCode":       this.domain.workInstructions.selectedOperationStep.operationCode,
                        "gSerialAssignPkList": this.getAssignPkListFromSerialNumber(selectedOpts)
                    };
                    this.serialOperationStepRelationList.push(serialOperationStepRelation);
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
        if (!this.opRecordedEdited) {
            this.acquireLockAndMarkDirty(
                'Step Order - Value Changed',
                () => this.domain.wiLockState.isStepOrderDirty,
                (value) => { this.domain.wiLockState.isStepOrderDirty = value; },
                this.domain.screenIsViewOnly,
                () => { this.selectedStepCopy = lodash.cloneDeep(this.selectedStep); }
            );
        }
        options.setValue(e.value ? e.value.toUpperCase() : '');
        options.data[options.column.name] = e.value ? e.value.toUpperCase() : '';
        this.opRecordedEdited = true;
        this.domain.recordEdited = true;
    }

    isCopyStepsDisabled() {
        return this.domain.recordEdited == true || this.domain.active == false || this.domain.screenIsViewOnly == true
            || this.domain.workInstructions.selectedWo.planNumber == 0 || (this.domain.workInstructions.selectedWo.planApprovalStatus
            && this.domain.workInstructions.selectedWo.planApprovalStatus != 'NEW') || this.hasChangeEventParent();
    }

    updateDmWhereUsedList(): void {
        this.stepOrderAttachComponent.settings.prevAttachGrp = this.stepOrderAttachComponent.settings.attachmentGrp;
        this.stepOrderAttachComponent.settings.dmWhereUsedDTOList = [];
        for (let savedOpStep of this.updatedOpSteps) {
            let prevOpStep = this.initOpStepListGridData?.find(opStep => opStep.gworkOrderOperStepsPk == savedOpStep.gworkOrderOperStepsPk);
            if (!prevOpStep || savedOpStep.stepOrderAttachmentGrp != prevOpStep.stepOrderAttachmentGrp) {
                this.stepOrderAttachComponent.settings.dmWhereUsedDTOList.push({
                    prevAttachGrp: prevOpStep ? prevOpStep.stepOrderAttachmentGrp : 0,
                    attachmentGrp: savedOpStep.stepOrderAttachmentGrp,
                    moduleType:    this.stepOrderAttachComponent.settings.moduleType,
                    businessUnit:  this.stepOrderAttachComponent.settings.businessUnit,
                    planNumber:    savedOpStep.planNumber?.toString(),
                    planRevision:  savedOpStep.planRevision?.toString(),
                    operationCode: savedOpStep.operationCode,
                });
            }
        };
        TipAttachmentBarComponent.updateDmWhereUsedList([this.stepOrderAttachComponent]);
    }

    loadData(isFromNavigation?: boolean) {
        this.getRouteCodeData().then(() => {
            if (isFromNavigation) {
                let dataGrid = this.workOrderStepGridComponent?.getGridInstance();
                if (dataGrid) {
                    // deselecting the selected record so that specific instructions get reloaded from onContentReady
                    let selectedKeys = dataGrid.getSelectedRowKeys();
                    dataGrid.deselectRows(selectedKeys);
                }
                if (objectIsEmpty(this.opStepListGridData)) {
                    this.clearSpecificInstructionDomain();
                    this.domain.dispatchEvent('SPECIFIC_LIST_GRID_DATA_CLEARED');
                    this.domain.dispatchEvent('SPECIFIC_INSTRUCTION_CHANGED');
                }
            }
        });
    }
}
