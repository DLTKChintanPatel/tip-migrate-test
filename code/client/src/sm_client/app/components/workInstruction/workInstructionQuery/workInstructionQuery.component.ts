import { Component, OnInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { WorkInstructionCommonController } from '../workInstructionCommon.controller';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { WorkInstructionDomain } from "../workInstruction.domain";
import { WorkInstructionQueryService } from "./workInstructionQuery.service";
import { workInstructionService } from "../workInstruction.service";
import { NotificationService } from "../../../common/notification/notification.service";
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

    partNumberMRUValues?: string[];
    workOrderMRUValues?: string[];
    workCenterMRUValues?: string[];
    customerNumberMRUValues?: string[];

    workOrderStatusList: WoStatusType[];
    isFromWo: boolean;

    fracasIdentifierList: any;
    gWarehouseList: any[];
    queryRouteType: any;
    domain: WorkInstructionDomain;
    stateParam: any;
    findFormParams: any;

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }

    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindForm.componentSetter(element);
    }

    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(element);
    }

    productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    @ViewChild(ProductGroupFindFormComponent) set productGroupFindFormInit(element: ProductGroupFindFormComponent) {
        this.productGroupFindForm.componentSetter(element);
    }

    productSubGroupFindForm = new LazyLoadedChildHelper<ProductSubGroupFindFormComponent>();
    @ViewChild(ProductSubGroupFindFormComponent) set productSubGroupFindFormInit(element: ProductSubGroupFindFormComponent) {
        this.productSubGroupFindForm.componentSetter(element);
    }

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(element);
    }

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    @ViewChild(RouteCodeFindFormComponent) set routeCodeFindFormInit(element: RouteCodeFindFormComponent) {
        this.routeCodeFindForm.componentSetter(element);
    }

    nonconformanceFindForm = new LazyLoadedChildHelper<NonconformanceFindFormComponent>();
    @ViewChild(NonconformanceFindFormComponent) set nonconformanceFindFormInit(element: NonconformanceFindFormComponent) {
        this.nonconformanceFindForm.componentSetter(element);
    }

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(element);
    }

    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(element);
    }

    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    @ViewChild(DepartmentFindFormComponent) set departmentFindFormInit(element: DepartmentFindFormComponent) {
        this.departmentFindForm.componentSetter(element);
    }

    processFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    @ViewChild(ProcessFindFormComponent) set processFindFormInit(element: ProcessFindFormComponent) {
        this.processFindForm.componentSetter(element);
    }

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    repairOrderFindForm = new LazyLoadedChildHelper<RepairOrderFindFormComponent>();
    @ViewChild(RepairOrderFindFormComponent) set repairOrderFindFormInit(element: RepairOrderFindFormComponent) {
        this.repairOrderFindForm.componentSetter(element);
    }

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(element);
    }

    skillLevelFindForm = new LazyLoadedChildHelper<SkillLevelFindFormComponent>();
    @ViewChild(SkillLevelFindFormComponent) set skillLevelFindFormInit(element: SkillLevelFindFormComponent) {
        this.skillLevelFindForm.componentSetter(element);
    }

    workOrderTypeFindForm = new LazyLoadedChildHelper<WorkOrderTypeFindFormComponent>();
    @ViewChild(WorkOrderTypeFindFormComponent) set workOrderTypeFindFormInit(element: WorkOrderTypeFindFormComponent) {
        this.workOrderTypeFindForm.componentSetter(element);
    }

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    constructor ( public workInstructionQueryService: WorkInstructionQueryService, public workInstructionSvc: workInstructionService, public workInstructionDomain: WorkInstructionDomain, tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router ) {
        super('workinstructionquery', workInstructionDomain, tipSharedService, workInstructionSvc, notificationService, router);


    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
    }

    onConstructor(): void {

        this.domain = this.workInstructionDomain;
        this.stateParam = this.tipSharedService.navigationService.getCurrentParams();

        if ( !this.vari ) {
            this.initLanguage();
        }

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
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.angularDataService.getMRUList("workCenterMRU");
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");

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
        this.workOrderStatusList = [
            {
                "key":     "REL",
                "display": this.vari[0].RELEASED
            },
            {
                "key":     "WIP",
                "display": this.vari[0].STARTED
            },
            {
                "key":     "CLS",
                "display": this.vari[0].CANCELLED
            },
            {
                "key":     "CMP",
                "display": this.vari[0].COMPLETE
            }
        ];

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
        this.clearLockedWorkOrdersCache();

        if (this.domain.queryData.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.domain.queryData.workCenter);
        }
        this.domain.workInstructions = {
            header: {},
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
                // TODO: Fix hlog usage - $log.info('routingList: ', data);
                if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                    this.domain.workInstructions.disallowApprove = true;
                    this.warningMessage = data.message;
                    showModal('#generalWorkInstructionQueryWarningModal');
                } else {
                    this.domain.workInstructions.routingList = data.routeList;
                    if (!this.domain.workInstructions.routingList || (this.domain.workInstructions.routingList && this.domain.workInstructions.routingList.length == 0)) {
                        this.domain.workInstructions.disallowApprove = true;
                    }
                    this.navigateToListTab();
                }
            });
    }

    clearRouting() {
        this.domain.queryData = {};
        this.queryRouteType = {};
    }

    queryRouteTypeChange(type) {
        if (type == 'primary') {
            this.queryRouteType.standard = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.other = false;
            if (this.queryRouteType.primary == true) {
                this.domain.queryData.routeType = "P";
            } else {
                this.queryRouteType.primary = null;
                this.queryRouteType = null;
                this.domain.queryData.routeType = undefined;
            }
        } else if (type == 'standard') {
            this.queryRouteType.primary = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.other = false;
            if (this.queryRouteType.standard == true) {
                this.domain.queryData.routeType = "S";
            } else {
                this.queryRouteType = null;
                this.domain.queryData.routeType = undefined;
            }
        } else if (type == 'rework') {
            this.queryRouteType.primary = false;
            this.queryRouteType.standard = false;
            this.queryRouteType.other = false;
            if (this.queryRouteType.rework == true) {
                this.domain.queryData.routeType = "R";
            } else {
                this.queryRouteType = null;
                this.domain.queryData.routeType = undefined;
            }
        } else if (type == 'other') {
            this.queryRouteType.primary = false;
            this.queryRouteType.rework = false;
            this.queryRouteType.standard = false;
            if (this.queryRouteType.other == true) {
                this.domain.queryData.routeType = "O";
            } else {
                this.queryRouteType = null;
                this.domain.queryData.routeType = undefined;
            }
        } else {
            this.queryRouteType = {};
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
        this.clearLockedWorkOrdersCache();

        this.domain.workInstructions = {
            header: {},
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
            // TODO: Fix hlog usage - $log.info( "getWOQueryResult: ", data );
            if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.domain.workInstructions.disallowApprove = true;
                this.warningMessage = this.getVariMessage( data.message );
                showModal( '#generalWorkInstructionQueryWarningModal' );
            } else {
                this.domain.workInstructions.workOrderList = data.workOrderQueryResult;
                if (!this.domain.workInstructions.workOrderList || (this.domain.workInstructions.workOrderList && this.domain.workInstructions.workOrderList.length == 0)) {
                    this.domain.workInstructions.disallowApprove = true;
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
        this.isFromWo = true;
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
        this.viewInfoDrilldown(this.domain.dataObject.mdPlanner as string, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    drilldownSupervisor() {
        this.viewInfoDrilldown(this.domain.dataObject.mdWorkSupervisor as string, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.SUPERVISOR);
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
        
        this.findFormParams =  {
            "appliesTo": [ "APPLIES_TO_ROUTING" ],
        }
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
        this.domain.queryData.workCenter = rowData.workCenter;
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
            if (this.isFromWo) {
                this.domain.dataObject.mdWorkOrder = row.workOrder;
                this.isFromWo = false;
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
                this.warningMessage = data.message;
                showModal("#generalWorkInstructionQueryWarningModal");
            } else {
                this.fracasIdentifierList = data.fracasIdentifierStringList;
            }
        });
    }

    loadWarehouseList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };
        this.angularDataService.findWarehouseListFindForm(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                showModal("#generalWorkInstructionQueryWarningModal");
            } else {
                this.gWarehouseList = data.warehouseNameList;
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
        if (data && data.workOrderType) {
            this.domain.dataObject.mdWOType = data.workOrderType;
        }
    }

    getQueryRoutingTypeList() {
        let queryRouteType: string[] = [];
        let primary = lodash.get(this, 'queryRouteType.primary');
        let standard = lodash.get(this, 'queryRouteType.standard');
        let rework = lodash.get(this, 'queryRouteType.rework');
        let other = lodash.get(this, 'queryRouteType.other');
        if (primary === true || this.isNullOrUndefined(primary)) {
            queryRouteType.push("P");
        }
        if (standard === true || this.isNullOrUndefined(standard)) {
            queryRouteType.push("S");
        }
        if (rework === true || this.isNullOrUndefined(rework)) {
            queryRouteType.push("R");
        }
        if (other === true || this.isNullOrUndefined(other)) {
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
