import { Component, OnInit, signal, computed, effect, viewChild, WritableSignal, ChangeDetectionStrategy } from "@angular/core";
import { Router } from '@angular/router';
import { WorkInstructionCommonController } from '../workInstructionCommon.controller';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { WorkInstructionDomain } from "../workInstruction.domain";
import { WorkInstructionQueryService } from "./workInstructionQuery.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { WorkOrderFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProductSubGroupFindFormComponent, ProductSubGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { RouteCodeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component";
import { NonconformanceFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/nonconformanceFindForm/nonconformanceFindForm.component";
import { OperationFindFormComponent, OperationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
import { WorkCenterFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component";
import { ProcessFindFormComponent, ProcessFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component";
import { LoginIdFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { RepairOrderFindFormComponent,  } from "src/sm_client/app/components/common/findFormAngular/repairOrderFindForm/repairOrderFindForm.component";
import { AssetNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import { SkillLevelFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component";
import { WorkOrderTypeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/workOrderTypeFindForm/workOrderTypeFindForm.component";
import { FracasIdentifierListResponseDTO } from "src/sm_client/app/common/dataservice/dto/fracasIdentifierListResponseDTO.model";
import { FindFormWarehouseResponseDTO } from "src/sm_client/app/common/dataservice/dto/findFormWarehouseResponseDTO.model";
import { showModal } from "../../../utils/htmlComponentUtils";
import { InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import * as lodash from 'lodash';
import { map } from "rxjs/operators";
import { GWarehouse } from "src/sm_client/app/common/dataservice/domain/gWarehouse.model";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';

@Component({
    selector: 'work-instruction-query',
    templateUrl: './workInstructionQuery.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        WorkOrderFindFormComponent,
        PartNumberFindFormComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        ProductGroupFindFormComponent,
        ProductSubGroupFindFormComponent,
        CustomerFindFormComponent,
        RouteCodeFindFormComponent,
        NonconformanceFindFormComponent,
        OperationFindFormComponent,
        WorkCenterFindFormComponent,
        DepartmentFindFormComponent,
        ProcessFindFormComponent,
        LoginIdFindFormComponent,
        RepairOrderFindFormComponent,
        AssetNumberFindFormComponent,
        SkillLevelFindFormComponent,
        WorkOrderTypeFindFormComponent,
        TipInfoDrilldownComponent,
        TipDateFieldComponent
    ]
})
export class WorkInstructionQueryComponent extends WorkInstructionCommonController implements OnInit {

    partNumberMRUValues = signal<string[]>([]);
    workOrderMRUValues = signal<string[]>([]);
    workCenterMRUValues = signal<string[]>([]);
    customerNumberMRUValues = signal<string[]>([]);

    workOrderStatusList = signal<WoStatusType[]>([]);
    isFromWo = signal<boolean>(false);

    fracasIdentifierList = signal<any>(null);
    gWarehouseList = signal<any[]>([]);
    queryRouteType = signal<any>(null);
    domain: WorkInstructionDomain;
    stateParam: any;
    findFormParams = signal<any>(null);

    refreshDataSource = signal<number>(0);
    warningMessage = signal<string>('');

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    workOrderFindFormRef = viewChild<WorkOrderFindFormComponent>(WorkOrderFindFormComponent);

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormRef = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);

    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    contractFindFormRef = viewChild<ContractFindFormComponent>(ContractFindFormComponent);

    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    projectFindFormRef = viewChild<ProjectFindFormComponent>(ProjectFindFormComponent);

    productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    productGroupFindFormRef = viewChild<ProductGroupFindFormComponent>(ProductGroupFindFormComponent);

    productSubGroupFindForm = new LazyLoadedChildHelper<ProductSubGroupFindFormComponent>();
    productSubGroupFindFormRef = viewChild<ProductSubGroupFindFormComponent>(ProductSubGroupFindFormComponent);

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    customerFindFormRef = viewChild<CustomerFindFormComponent>(CustomerFindFormComponent);

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    routeCodeFindFormRef = viewChild<RouteCodeFindFormComponent>(RouteCodeFindFormComponent);

    nonconformanceFindForm = new LazyLoadedChildHelper<NonconformanceFindFormComponent>();
    nonconformanceFindFormRef = viewChild<NonconformanceFindFormComponent>(NonconformanceFindFormComponent);

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    operationFindFormRef = viewChild<OperationFindFormComponent>(OperationFindFormComponent);

    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    workCenterFindFormRef = viewChild<WorkCenterFindFormComponent>(WorkCenterFindFormComponent);

    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    departmentFindFormRef = viewChild<DepartmentFindFormComponent>(DepartmentFindFormComponent);

    processFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    processFindFormRef = viewChild<ProcessFindFormComponent>(ProcessFindFormComponent);

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    loginIdFindFormRef = viewChild<LoginIdFindFormComponent>(LoginIdFindFormComponent);

    repairOrderFindForm = new LazyLoadedChildHelper<RepairOrderFindFormComponent>();
    repairOrderFindFormRef = viewChild<RepairOrderFindFormComponent>(RepairOrderFindFormComponent);

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    assetNumberFindFormRef = viewChild<AssetNumberFindFormComponent>(AssetNumberFindFormComponent);

    skillLevelFindForm = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    skillLevelFindFormRef = viewChild<SkillLevelFindFormComponent>(SkillLevelFindFormComponent);

    workOrderTypeFindForm = new LazyLoadedChildHelper<WorkOrderTypeFindFormComponent>();
    workOrderTypeFindFormRef = viewChild<WorkOrderTypeFindFormComponent>(WorkOrderTypeFindFormComponent);

    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    infoDrillDownRef = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);

    constructor ( public workInstructionService: WorkInstructionQueryService, public workInstructionDomain: WorkInstructionDomain, tipSharedService: TipSharedService, protected router: Router ) {
        super('workinstructionquery', workInstructionDomain, tipSharedService, router);

        // Effects for lazy-loaded find forms
        effect(() => { const comp = this.workOrderFindFormRef(); if (comp) this.workOrderFindForm.componentSetter(comp); });
        effect(() => { const comp = this.partNumberFindFormRef(); if (comp) this.partNumberFindForm.componentSetter(comp); });
        effect(() => { const comp = this.contractFindFormRef(); if (comp) this.contractFindForm.componentSetter(comp); });
        effect(() => { const comp = this.projectFindFormRef(); if (comp) this.projectFindForm.componentSetter(comp); });
        effect(() => { const comp = this.productGroupFindFormRef(); if (comp) this.productGroupFindForm.componentSetter(comp); });
        effect(() => { const comp = this.productSubGroupFindFormRef(); if (comp) this.productSubGroupFindForm.componentSetter(comp); });
        effect(() => { const comp = this.customerFindFormRef(); if (comp) this.customerFindForm.componentSetter(comp); });
        effect(() => { const comp = this.routeCodeFindFormRef(); if (comp) this.routeCodeFindForm.componentSetter(comp); });
        effect(() => { const comp = this.nonconformanceFindFormRef(); if (comp) this.nonconformanceFindForm.componentSetter(comp); });
        effect(() => { const comp = this.operationFindFormRef(); if (comp) this.operationFindForm.componentSetter(comp); });
        effect(() => { const comp = this.workCenterFindFormRef(); if (comp) this.workCenterFindForm.componentSetter(comp); });
        effect(() => { const comp = this.departmentFindFormRef(); if (comp) this.departmentFindForm.componentSetter(comp); });
        effect(() => { const comp = this.processFindFormRef(); if (comp) this.processFindForm.componentSetter(comp); });
        effect(() => { const comp = this.loginIdFindFormRef(); if (comp) this.loginIdFindForm.componentSetter(comp); });
        effect(() => { const comp = this.repairOrderFindFormRef(); if (comp) this.repairOrderFindForm.componentSetter(comp); });
        effect(() => { const comp = this.assetNumberFindFormRef(); if (comp) this.assetNumberFindForm.componentSetter(comp); });
        effect(() => { const comp = this.skillLevelFindFormRef(); if (comp) this.skillLevelFindForm.componentSetter(comp); });
        effect(() => { const comp = this.workOrderTypeFindFormRef(); if (comp) this.workOrderTypeFindForm.componentSetter(comp); });
        effect(() => { const comp = this.infoDrillDownRef(); if (comp) this.infoDrillDown.componentSetter(comp); });

        this.subscribeToEventQueueService(this.workInstructionDomain, 'ROUTE_CODE_SELECTED_FROM_FIND_FORM', () => {
            this.queryRouting();
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
    }

    onConstructor(): void {

        this.domain = this.workInstructionDomain;
        this.stateParam = this.tipSharedService.navigationService.getCurrentParams();

        if (!this.domain.workInstructions || !this.domain.workInstructions.queryType) {
            this.domain.workInstructions.queryType = "workOrder";
        }

        if (this.stateParam && this.stateParam.data) {
            this.queryApply();
        }

        if (this.stateParam && this.stateParam.accessType) {
            this.domain.accessType = this.stateParam.accessType;
        } else {
            this.domain.accessType = this.userData.menuAccessMap.SFEfrmSfeWorkInstructions822.accessType;
        }
        this.loadDropDownInfo();

        this.domain.workInstructions.disallowApprove = true;
        this.partNumberMRUValues.set(this.angularDataService.getMRUList("partNumberMRU"));
        this.workOrderMRUValues.set(this.angularDataService.getMRUList("workOrderMRU"));
        this.workCenterMRUValues.set(this.angularDataService.getMRUList("workCenterMRU"));
        this.customerNumberMRUValues.set(this.angularDataService.getMRUList("customerNumberMRU"));

        // this.subscribeToEventQueueService(this.domain, 'tip:logout', () => {
        //     $log.info("OperationCodeController tip:logout");
        //     this.removeOrAddListeners(false);
        //     var doLogout = this.cleanup("tip:logout");
        //     if ( lodash.isUndefined(doLogout) ) {
        //         doLogout = true;
        //     }
        //     if (doLogout) {
        //         this.logout(true);
        //     } else {
        //         this.springlogout();
        //     }
        // });

    }

    loadDropDownInfo() {
        this.loadFracasIdentifierList();
        this.loadWarehouseList();
        this.initializeWorkOrderStatuseLists();
    }

    initializeWorkOrderStatuseLists(): void {
        this.workOrderStatusList.set([
            {
                "key":     "REL",
                "display": this.lang().RELEASED
            },
            {
                "key":     "WIP",
                "display": this.lang().STARTED
            },
            {
                "key":     "CLS",
                "display": this.lang().CANCELLED
            },
            {
                "key":     "CMP",
                "display": this.lang().COMPLETE
            }
        ]);

    }

    updateQueryData(type) {
        this.domain.queryData = {};
        this.domain.dataObject = {};
        this.domain.workInstructions = {
            header: {},
            selectedWo:{},
        };
        this.domain.workInstructions.header = {};
        this.domain.workInstructions.queryType = type;
        this.domain.workInstructions.disallowApprove = true;
    }

    queryRouting() {
        if (this.domain.queryData.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.domain.queryData.workCenter);
        }
        // Preserve the existing header ONLY if it has a route code (set from route code find form)
        // Don't preserve if user is doing a manual query with dataObject criteria
        let existingHeader = this.domain.workInstructions.header;
        let preserveHeader = existingHeader && existingHeader.routeCode && this.domain.queryData.routeCode === existingHeader.routeCode;

        this.domain.workInstructions = {
            header: preserveHeader ? lodash.cloneDeep(existingHeader) : {},
            selectedWo:{},
        };
        this.domain.workInstructions.queryType = "routing";
        this.domain.queryData.routingTypeList = this.getQueryRoutingTypeList();

        this.domain.selectedRouting = null;
        let params: any = {
            "businessUnit":         this.userData.businessUnit,
            "routeCode":            this.domain.queryData.routeCode ? this.domain.queryData.routeCode.toUpperCase() : "",
            "description":          this.domain.queryData.description,
            "routingNumber":        this.domain.queryData.routingNumber,
            "routingReleased":      this.domain.queryData.routingReleased === true ? 'T' : this.domain.queryData.routingReleased === false ? 'F' : null,
            "auditTrailRevision":   this.domain.queryData.auditTrailRevision,
            "routingRevision":      this.domain.queryData.routingRevision,
            "alternate":            this.domain.queryData.alternate,
            "hostOrganization":     this.domain.queryData.hostOrganization,
            "orgRouteCode":         this.domain.queryData.orgRouteCode,
            "ncNumber":             this.domain.queryData.ncNumber,
            "dateRevisedFrom":      this.domain.queryData.dateRevisedFrom ? dateToFrmtDate(this.domain.queryData.dateRevisedFrom) : null,
            "dateRevisedTo":        this.domain.queryData.dateRevisedTo ? dateToFrmtDate(this.domain.queryData.dateRevisedTo) : null,
            "whoModified":          this.domain.queryData.revisedBy,
            "routingTypeList":      this.domain.queryData.routingTypeList, //routeType
            "operationCode":        this.domain.queryData.operationCode,
            "workCenter":           this.domain.queryData.workCenter,
            "departmentCode":       this.domain.queryData.departmentCode,
            "processCode":          this.domain.queryData.processCode,
            "toolNumber":           this.domain.queryData.toolNumber,
            "skillLevel":           this.domain.queryData.skillLevel,
            "rStatus":              "A",
            "allowMaxRecordsLimit": true
        };
        this.angularDataService.getRoutingList(params).pipe(map(response => response.body))
            .subscribe(data => {
                if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                    this.domain.workInstructions.disallowApprove = true;
                    this.warningMessage.set(this.getVariMessage(data.message));
                    showModal('#generalWorkInstructionQueryWarningModal');
                } else {
                    this.domain.workInstructions.routingList = data.routeList;
                    this.domain.routeListGridData = data.routeList || [];
                    if (!this.domain.workInstructions.routingList || (this.domain.workInstructions.routingList && this.domain.workInstructions.routingList.length == 0)) {
                        this.domain.workInstructions.disallowApprove = true;
                    }
                    if (!this.domain.workInstructions.header || !this.domain.workInstructions.header.routeCode) {
                        this.domain.workInstructions.header = {
                            routeCode: this.domain.queryData.routeCode || null,
                            partNumber: null,
                            partRevision: null,
                            workOrder: null,
                            routingSequenceId: null,
                            routingNumber: null
                        };
                    }
                    this.navigateToListTab();
                }
            });
    }

    clearRouting() {
        this.domain.queryData = {};
        this.queryRouteType.set({});
    }

    queryRouteTypeChange(type) {
        if (type == 'primary') {
            this.queryRouteType.update(val => ({ ...val, standard: false, rework: false, other: false }));
            if (this.queryRouteType().primary == true) {
                this.domain.queryData.routeType = "P";
            } else {
                this.queryRouteType.set(null);
                this.domain.queryData.routeType = undefined;
            }
        } else if (type == 'standard') {
            this.queryRouteType.update(val => ({ ...val, primary: false, rework: false, other: false }));
            if (this.queryRouteType().standard == true) {
                this.domain.queryData.routeType = "S";
            } else {
                this.queryRouteType.set(null);
                this.domain.queryData.routeType = undefined;
            }
        } else if (type == 'rework') {
            this.queryRouteType.update(val => ({ ...val, primary: false, standard: false, other: false }));
            if (this.queryRouteType().rework == true) {
                this.domain.queryData.routeType = "R";
            } else {
                this.queryRouteType.set(null);
                this.domain.queryData.routeType = undefined;
            }
        } else if (type == 'other') {
            this.queryRouteType.update(val => ({ ...val, primary: false, rework: false, standard: false }));
            if (this.queryRouteType().other == true) {
                this.domain.queryData.routeType = "O";
            } else {
                this.queryRouteType.set(null);
                this.domain.queryData.routeType = undefined;
            }
        } else {
            this.queryRouteType.set({});
            this.domain.queryData.routeType = undefined;
        }
    }

    clearAllFields() {
        this.domain.dataObject.mdWorkOrder = "";
        this.domain.dataObject.mdWOStatus = "";
        this.domain.dataObject.mdWOType = "";
        this.domain.dataObject.mdPartNumber = "";
        this.domain.dataObject.mdPartRevision = "";
        this.domain.dataObject.mdSNPatternFormat = "";
        this.domain.dataObject.mdDateAddedToSystemFrom = undefined;
        this.domain.dataObject.mdDateAddedToSystemTo = undefined;
        this.domain.dataObject.mdSubJobNumber = "";
        this.domain.dataObject.mdCustomerNumber = "";
        this.domain.dataObject.mdOrderQty = undefined;
        // date released
        this.domain.dataObject.mdDateCompletionScheduledFrom = undefined;
        this.domain.dataObject.mdDateCompletionScheduledTo = undefined;
        this.domain.dataObject.mdContract = undefined;
        this.domain.dataObject.mdWOPriority = undefined;
        this.domain.dataObject.mdWOOffset = undefined;
        this.domain.dataObject.mdPlanner = "";
        this.domain.dataObject.mdProject = "";
        this.domain.dataObject.mdBOMConfigID = "";
        this.domain.dataObject.mdProductGroup = "";
        this.domain.dataObject.mdProdSubGroup = "";
        this.domain.dataObject.mdAcctClassCode = "";
        this.domain.dataObject.mdRepairNum = "";
        this.domain.dataObject.mdWorkSupervisor = "";
        this.domain.dataObject.mdFracasIdentifier = "";
        this.domain.dataObject.mdWareHouse = "";
        //Serial Number
        //Current SN Assigment only
        this.domain.dataObject.mdPartStandardCost = undefined;
        this.domain.dataObject.mdActualCost = undefined;
        this.domain.dataObject.mdTotalIncurCost = undefined;
        this.domain.dataObject.mdTemplateRouteCodeUsed = "";
        this.domain.dataObject.mdRoutingTemplateRev = undefined;
        this.domain.dataObject.mdRoutingNum = undefined;
        this.domain.dataObject.mdRoutingRev = "";  // TFS-2506384: Renamed from mdMRPRev
        this.domain.dataObject.mdWOTemplateUsed = "";
        this.domain.dataObject.mdWOTemplateRev = undefined;
        this.domain.dataObject.mdRoutingType = "";

        this.domain.dataObject.mdDateReleasedFrom = undefined;
        this.domain.dataObject.mdDateReleasedTo = undefined;
        this.domain.dataObject.mdSerialNumber = "";
        this.domain.dataObject.currentSNAssignment = undefined;
        this.domain.dataObject.routingReleased = undefined;
        this.domain.dataObject.fromHost = undefined;
        this.domain.queryData.changeEventParent = undefined;
    }

    queryApply() {
        // Preserve the existing header ONLY if it has a work order (set from work order find form)
        // Don't preserve if user is doing a manual query with dataObject criteria
        let existingHeader = this.domain.workInstructions.header;
        let preserveHeader = existingHeader && existingHeader.workOrder && this.domain.dataObject.mdWorkOrder === existingHeader.workOrder;

        this.domain.workInstructions = {
            header: preserveHeader ? lodash.cloneDeep(existingHeader) : {},
            selectedWo:{},
        };
        this.domain.workInstructions.queryType = "workOrder";
        this.domain.selectedRouting = null;
        let params: any = this.setBaseParams();

        //isFromDashBoard
        if (this.stateParam && this.stateParam.data) {
            params.dashboardBU = this.stateParam.data.params.businessUnit;
            params.isFromDashboard = true;
            params.dashboardSelectedGroup = this.stateParam.data.params.approvalGroup ? this.stateParam.data.params.approvalGroup : "";
        }

        if (this.domain.dataObject.mdWorkOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.dataObject.mdWorkOrder);
        }
        if (this.domain.dataObject.mdPartNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.dataObject.mdPartNumber);
        }
        if (this.domain.dataObject.mdCustomerNumber) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.dataObject.mdCustomerNumber);
        }

        this.angularDataService.getWOQueryResult( params ).pipe(map(response => response.body)).subscribe( data => {
            if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.domain.workInstructions.disallowApprove = true;
                this.warningMessage.set(this.getVariMessage( data.message ));
                showModal( '#generalWorkInstructionQueryWarningModal' );
            } else {
                this.domain.workInstructions.workOrderList = data.workOrderQueryResult;
                this.domain.woListGridData = data.workOrderQueryResult || [];
                if (!this.domain.workInstructions.workOrderList || (this.domain.workInstructions.workOrderList && this.domain.workInstructions.workOrderList.length == 0)) {
                    this.domain.workInstructions.disallowApprove = true;
                }
                if (!this.domain.workInstructions.header || !this.domain.workInstructions.header.workOrder) {
                    this.domain.workInstructions.header = {
                        workOrder: this.domain.dataObject.mdWorkOrder || null,
                        partNumber: this.domain.dataObject.mdPartNumber || null,
                        partRevision: this.domain.dataObject.mdPartRevision || null,
                        routeCode: null,
                        routingSequenceId: null,
                        routingNumber: null
                    };
                }
                this.navigateToListTab();
            }
        } );
    }

    setBaseParams() {
        return {
            "loginId":                 this.userData.loginId ? this.userData.loginId : null,
            "businessUnit":            this.userData.businessUnit ? this.userData.businessUnit : null,
            "RStatus":                  "A",
            "workOrder":               this.domain.dataObject.mdWorkOrder ? this.domain.dataObject.mdWorkOrder.toUpperCase() : null,
            "workOrderStatus":         this.domain.dataObject.mdWOStatus ? Array(this.domain.dataObject.mdWOStatus) : [],
            "workOrderType":           this.domain.dataObject.mdWOType ? this.domain.dataObject.mdWOType : null,
            "partNumber":              this.domain.dataObject.mdPartNumber ? this.domain.dataObject.mdPartNumber : null,
            "partRevision":            this.domain.dataObject.mdPartRevision ? this.domain.dataObject.mdPartRevision : null,
            "snPattern":               this.domain.dataObject.mdSNPatternFormat ? this.domain.dataObject.mdSNPatternFormat : null,
            "adddateFrom":             this.domain.dataObject.mdDateAddedToSystemFrom ? dateToFrmtDate(this.domain.dataObject.mdDateAddedToSystemFrom) : null,
            "adddateTo":               this.domain.dataObject.mdDateAddedToSystemTo ? dateToFrmtDate(this.domain.dataObject.mdDateAddedToSystemTo) : null,
            "subjobNum":               this.domain.dataObject.mdSubJobNumber ? this.domain.dataObject.mdSubJobNumber : null,
            "customerId":              this.domain.dataObject.mdCustomerNumber ? this.domain.dataObject.mdCustomerNumber : null,
            "orderQty":                this.domain.dataObject.mdOrderQty ? this.domain.dataObject.mdOrderQty : null,
            // date released
            "dateReleasedFrom":        this.domain.dataObject.mdDateReleasedFrom ? dateToFrmtDate(this.domain.dataObject.mdDateReleasedFrom) : null,
            "dateReleasedTo":          this.domain.dataObject.mdDateReleasedTo ? dateToFrmtDate(this.domain.dataObject.mdDateReleasedTo) : null,
            "schCompleteDateFrom":     this.domain.dataObject.mdDateCompletionScheduledFrom ? dateToFrmtDate(this.domain.dataObject.mdDateCompletionScheduledFrom) : null,
            "schCompleteDateTo":       this.domain.dataObject.mdDateCompletionScheduledTo ? dateToFrmtDate(this.domain.dataObject.mdDateCompletionScheduledTo) : null,
            "contract":                this.domain.dataObject.mdContract ? this.domain.dataObject.mdContract : null,
            "woPriority":              this.domain.dataObject.mdWOPriority ? this.domain.dataObject.mdWOPriority : null,
            "woOffset":                this.domain.dataObject.mdWOOffset ? this.domain.dataObject.mdWOOffset : null,
            "planner":                 this.domain.dataObject.mdPlanner ? this.domain.dataObject.mdPlanner : null,
            "project":                 this.domain.dataObject.mdProject ? this.domain.dataObject.mdProject : null,
            "bomConfigId":             this.domain.dataObject.mdBOMConfigID ? this.domain.dataObject.mdBOMConfigID : null,
            "productGroup":            this.domain.dataObject.mdProductGroup ? this.domain.dataObject.mdProductGroup : null,
            "productSubgroup":         this.domain.dataObject.mdProdSubGroup ? this.domain.dataObject.mdProdSubGroup : null,
            "acctClassCode":           this.domain.dataObject.mdAcctClassCode ? this.domain.dataObject.mdAcctClassCode : null,
            "repairNumber":            this.domain.dataObject.mdRepairNum ? this.domain.dataObject.mdRepairNum : null,
            "workSupervisor":          this.domain.dataObject.mdWorkSupervisor ? this.domain.dataObject.mdWorkSupervisor : null,
            "fracasIdentifier":        this.domain.dataObject.mdFracasIdentifier ? this.domain.dataObject.mdFracasIdentifier : null,
            "warehouse":               this.domain.dataObject.mdWareHouse ? this.domain.dataObject.mdWareHouse : null,
            "serialNmber":             this.domain.dataObject.mdSerialNumber ? this.domain.dataObject.mdSerialNumber : null,
            "currentSNAssignment":     this.domain.dataObject.currentSNAssignment == true ? 'T' : (this.domain.dataObject.currentSNAssignment == false ? 'F' : this.domain.dataObject.currentSNAssignment),
            "partStdCost":             this.domain.dataObject.mdPartStandardCost ? this.domain.dataObject.mdPartStandardCost : null,
            "actualCost":              this.domain.dataObject.mdActualCost ? this.domain.dataObject.mdActualCost : null,
            "totalIncurredCost":       this.domain.dataObject.mdTotalIncurCost ? this.domain.dataObject.mdTotalIncurCost : null,
            "templateRouteCodeUsed":   this.domain.dataObject.mdTemplateRouteCodeUsed ? this.domain.dataObject.mdTemplateRouteCodeUsed : null,
            "templateRouteRevUsed":    this.domain.dataObject.mdRoutingTemplateRev ? this.domain.dataObject.mdRoutingTemplateRev : null,
            "templateRouteNumberUsed": this.domain.dataObject.mdRoutingNum ? this.domain.dataObject.mdRoutingNum : null,
            "routingRevision":         this.domain.dataObject.mdRoutingRev ? this.domain.dataObject.mdRoutingRev : null,  // TFS-2506384: Renamed from mdMRPRev
            "routeReleased":           this.domain.dataObject.routingReleased == true ? 'T' : (this.domain.dataObject.routingReleased == false ? 'F' : this.domain.dataObject.routingReleased),
            "routingFromHost":         this.domain.dataObject.fromHost == true ? 'T' : (this.domain.dataObject.fromHost == false ? 'F' : this.domain.dataObject.fromHost),
            "workOrderTemplateUsed":   this.domain.dataObject.mdWOTemplateUsed ? this.domain.dataObject.mdWOTemplateUsed : null,  // TFS-2506375: Renamed from woRoutingTemplate
            "woRoutingTemplateRev":    this.domain.dataObject.mdWOTemplateRev ? this.domain.dataObject.mdWOTemplateRev : null,
            "routeType":               this.domain.dataObject.mdRoutingType ? this.domain.dataObject.mdRoutingType : null,
            "changeEventParent":       this.isNullOrUndefined(this.domain.queryData.changeEventParent) ? null : (this.domain.queryData.changeEventParent ? "T" : "F"),
            "dashboardBU": null,
            "isFromDashboard": false,
            "dashboardSelectedGroup": null,

        };
    }

    queryWorkOrder() {
        this.isFromWo.set(true);
        this.workOrderFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    insertPartNumber() {
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent): void {
        this.domain.dataObject.mdPartNumber = selectedRow[0].partNumber;
        this.domain.dataObject.mdPartRevision = selectedRow[0].partRevision;
    }

    openContractFindForm() {
        this.contractFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    contractFindFormGridClickOK(selectedRow: ContractFindFormEvent): void {
        this.domain.dataObject.mdContract = selectedRow[0].contract;
    }

    openProjectFindForm() {
        this.projectFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    projectFindFormGridClickOK(rowData: ProjectFindFormEvent): void {
        this.domain.dataObject.mdProject = rowData[0].project;
        this.domain.dataObject.mdContract = rowData[0].contract;
        this.domain.dataObject.mdWOPriority = rowData[0].priorityRating;
    }

    queryProductGroup() {
        this.productGroupFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    openProductSubGroupFindForm() {
        this.productSubGroupFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    productSubGroupFindFormGridClickOK(selectedRow: ProductSubGroupFindFormEvent): void {
        this.domain.dataObject.mdProdSubGroup = selectedRow[0].productSubgroup;
    }

    productGroupFindFormGridClickOK(selectedRow: ProductGroupFindFormEvent): void {
        this.domain.dataObject.mdProductGroup = selectedRow[0].productGroup;
    }

    openCustomerFindForm() {
        this.customerFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent): void {
        this.domain.dataObject.mdCustomerNumber = selectedRow[0].customer;
    }

    openRouteCode() {
        this.routeCodeFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    routeCodeFindFormGridClickOK(routeCodeSelectedRow) {
        this.domain.dataObject.mdTemplateRouteCodeUsed = routeCodeSelectedRow.routeCode;
    }

    drilldownPlanner() {
        this.viewInfoDrilldown(this.domain.dataObject.mdPlanner as string, this.lang().PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    drilldownSupervisor() {
        this.viewInfoDrilldown(this.domain.dataObject.mdWorkSupervisor as string, this.lang().WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.SUPERVISOR);
    }

    viewInfoDrilldown(value: string, caption: string, type: InfoDrillDownType): void {
        //caption is the title for said drilldown
        if (!isNullOrEmpty(value) && type != null) {
            let userData = this.angularDataService.getUser().getUserData();
            let params = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            this.infoDrillDown.loadComponent().then(element => {
                element.showInfoDrilldown(caption, params);
            })
        }
    }

    openNcNumber() {
        this.nonconformanceFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    nonconformanceFindFormGridClickOK(rowData) {
        this.domain.queryData.ncNumber = rowData.ncnumber;
    }

    openOperation() {

        this.findFormParams.set({
            "appliesTo": [ "APPLIES_TO_ROUTING" ],
        });
        this.operationFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    selectOperationFind(rowData: OperationFindFormEvent): void {
        this.domain.queryData.operationCode = rowData[0].operationCode;
    }

    openWorkCenter() {
        this.workCenterFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    workCenterFindFormGridClickOK(rowData) {
        this.domain.queryData.workCenter = rowData[0].workCenter;
    }

    openDepartmentCode() {
        this.departmentFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    departmentFindFormGridClickOK(rowData: DepartmentFindFormEvent): void {
        this.domain.queryData.departmentCode = rowData[0].deptCode;
    }

    openProcessCode() {
        this.processFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    processCodeFindFormGridClickOK(rowData: ProcessFindFormEvent): void {
        this.domain.queryData.processCode = rowData[0].processCode;
    }

    selectWorkOrderFind ( row ) {
        if (row) {
            if (this.isFromWo()) {
                this.domain.dataObject.mdWorkOrder = row.workOrder;
                this.isFromWo.set(false);
            } else {
                this.domain.dataObject.mdWOTemplateUsed = row.workOrder;
            }
        }
    }

    loadFracasIdentifierList() {
        let params = {
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit
        };
        this.angularDataService.getFracasIdentifierList(params).pipe(map(response => response.body)).subscribe(data =>{
            if (data.message) {
                this.warningMessage.set(data.message);
                showModal("#generalWorkInstructionQueryWarningModal");
            } else {
                this.fracasIdentifierList.set(data.fracasIdentifierStringList);
            }
        });
    }

    loadWarehouseList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };
        this.angularDataService.findWarehouseListFindForm(params).subscribe(data => {
            if (data.message) {
                this.warningMessage.set(data.message);
                showModal("#generalWorkInstructionQueryWarningModal");
            } else {
                this.gWarehouseList.set(data.warehouseNameList);
            }
        });
    }

    openAssetNumberFindForm() {
        this.assetNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }
    assetNumberFindFormGridClickOK(data) {
        this.domain.queryData.toolNumber = data[0].toolNum;
    }

    findSkillLevel() {
        this.skillLevelFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    skillLevelFindFormGridClickOK(result) {
        this.domain.queryData.skillLevel = result.skillLevel;
    }

    openLoginFindForm() {
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(data) {
        this.domain.dataObject.mdWorkSupervisor = data[0].loginId;
    }

    findRepairOrder() {
        this.repairOrderFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    repairOrderFindFormGridClickOK(data) {
        if (data && data.repairNumber) {
            this.domain.dataObject.mdRepairNum = data.repairNumber;
        }
    }

    openWorkOrderTypeFindForm() {
        this.workOrderTypeFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    selectWorkOrderTypeFind(data) {
        if (data && data[0] && data[0].workOrderType) {
            this.domain.dataObject.mdWOType = data[0].workOrderType;
        }
    }

    getQueryRoutingTypeList() {
        let queryRouteType: string[] = [];
        let primary = lodash.get(this, 'domain.queryData.primary');
        let standard = lodash.get(this, 'domain.queryData.standard');
        let rework = lodash.get(this, 'domain.queryData.rework');
        let other = lodash.get(this, 'domain.queryData.other');

        // Check if any checkbox is explicitly set to true or false
        let anyExplicitlySet = primary !== null && primary !== undefined ||
                               standard !== null && standard !== undefined ||
                               rework !== null && rework !== undefined ||
                               other !== null && other !== undefined;

        // If any checkbox is explicitly set, only include types that are true
        // If all are null/undefined (initial state), include all types
        if (primary === true || (!anyExplicitlySet && this.isNullOrUndefined(primary))) {
            queryRouteType.push("P");
        }
        if (standard === true || (!anyExplicitlySet && this.isNullOrUndefined(standard))) {
            queryRouteType.push("S");
        }
        if (rework === true || (!anyExplicitlySet && this.isNullOrUndefined(rework))) {
            queryRouteType.push("R");
        }
        if (other === true || (!anyExplicitlySet && this.isNullOrUndefined(other))) {
            queryRouteType.push("O");
        }
        return queryRouteType;
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}

type WoStatusType = {
    key: string,
    display: string;
}// Missing CommonModule export
