import { Component, OnInit, signal, effect, viewChild, ChangeDetectionStrategy } from "@angular/core";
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

    constructor ( public workInstructionQueryService: WorkInstructionQueryService, public workInstructionSvc: workInstructionService, public workInstructionDomain: WorkInstructionDomain, tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router ) {
        super('workinstructionquery', workInstructionDomain, tipSharedService, workInstructionSvc, notificationService, router);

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

        if (!this.domain.workInstructions() || !this.domain.workInstructions().queryType) {
            this.domain.workInstructions.update(wi => {
                wi.queryType = "workOrder";
                return wi;
            });
        }

        if (this.stateParam && this.stateParam.data) {
            this.queryApply();
        }

        if (this.stateParam && this.stateParam.accessType) {
            this.domain.accessType.set(this.stateParam.accessType);
        } else {
            this.domain.accessType.set(this.userData.menuAccessMap.SFEfrmSfeWorkInstructions822.accessType);
        }
        this.loadDropDownInfo();

        this.domain.workInstructions.update(wi => {
            wi.disallowApprove = true;
            return wi;
        });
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
        this.domain.queryData.set({});
        this.domain.dataObject.set({});
        this.domain.workInstructions.set({
            header: {},
            selectedWo:{},
        });
        this.domain.workInstructions.update(wi => {
            wi.header = {};
            wi.queryType = type;
            wi.disallowApprove = true;
            return wi;
        });
    }

    updateQueryDataField(field: string, value: any) {
        this.domain.queryData.update(data => ({
            ...data,
            [field]: value
        }));
    }

    updateWorkInstructionsField(field: string, value: any) {
        this.domain.workInstructions.update(wi => ({
            ...wi,
            [field]: value
        }));
    }

    updateDataObjectField(field: string, value: any) {
        this.domain.dataObject.update(data => ({
            ...data,
            [field]: value
        }));
    }

    queryRouting() {
        
        this.clearLockedWorkOrdersCache();
        if (this.domain.queryData().workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.domain.queryData().workCenter);
        }
        // Preserve the existing header ONLY if it has a route code (set from route code find form)
        // Don't preserve if user is doing a manual query with dataObject criteria
        let existingHeader = this.domain.workInstructions().header;
        let preserveHeader = existingHeader && existingHeader.routeCode && this.domain.queryData().routeCode === existingHeader.routeCode;

        this.domain.workInstructions.set({
            header: preserveHeader ? lodash.cloneDeep(existingHeader) : {},
            selectedWo:{},
        });
        this.domain.workInstructions.update(wi => {
            wi.queryType = "routing";
            return wi;
        });
        this.domain.queryData.update(qd => {
            qd.routingTypeList = this.getQueryRoutingTypeList();
            return qd;
        });

        this.domain.selectedRouting = null;
        let params: any = {
            "businessUnit":         this.userData.businessUnit,
            "routeCode":            this.domain.queryData().routeCode ? this.domain.queryData().routeCode.toUpperCase() : "",
            "description":          this.domain.queryData().description,
            "routingNumber":        this.domain.queryData().routingNumber,
            "routingReleased":      this.domain.queryData().routingReleased === true ? 'T' : this.domain.queryData().routingReleased === false ? 'F' : null,
            "auditTrailRevision":   this.domain.queryData().auditTrailRevision,
            "routingRevision":      this.domain.queryData().routingRevision,
            "alternate":            this.domain.queryData().alternate,
            "hostOrganization":     this.domain.queryData().hostOrganization,
            "orgRouteCode":         this.domain.queryData().orgRouteCode,
            "ncNumber":             this.domain.queryData().ncNumber,
            "dateRevisedFrom":      this.domain.queryData().dateRevisedFrom ? dateToFrmtDate(this.domain.queryData().dateRevisedFrom) : null,
            "dateRevisedTo":        this.domain.queryData().dateRevisedTo ? dateToFrmtDate(this.domain.queryData().dateRevisedTo) : null,
            "whoModified":          this.domain.queryData().revisedBy,
            "routingTypeList":      this.domain.queryData().routingTypeList, //routeType
            "operationCode":        this.domain.queryData().operationCode,
            "workCenter":           this.domain.queryData().workCenter,
            "departmentCode":       this.domain.queryData().departmentCode,
            "processCode":          this.domain.queryData().processCode,
            "toolNumber":           this.domain.queryData().toolNumber,
            "skillLevel":           this.domain.queryData().skillLevel,
            "rStatus":              "A",
            "allowMaxRecordsLimit": true
        };
        this.angularDataService.getRoutingList(params).pipe(map(response => response.body))
            .subscribe(data => {
                if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                    this.domain.workInstructions.update(wi => {
                        wi.disallowApprove = true;
                        return wi;
                    });
                    this.warningMessage.set(this.getVariMessage(data.message));
                    showModal('#generalWorkInstructionQueryWarningModal');
                } else {
                    this.domain.workInstructions.update(wi => {
                        wi.routingList = data.routeList;
                        return wi;
                    });
                    this.domain.routeListGridData.set(data.routeList || []);
                    if (!this.domain.workInstructions().routingList || (this.domain.workInstructions().routingList && this.domain.workInstructions().routingList.length == 0)) {
                        this.domain.workInstructions.update(wi => {
                            wi.disallowApprove = true;
                            return wi;
                        });
                    }
                    if (!this.domain.workInstructions().header || !this.domain.workInstructions().header.routeCode) {
                        this.domain.workInstructions.update(wi => {
                            wi.header = {
                                routeCode: this.domain.queryData().routeCode || null,
                                partNumber: null,
                                partRevision: null,
                                workOrder: null,
                                routingSequenceId: null,
                                routingNumber: null
                            };
                            return wi;
                        });
                    }
                    this.navigateToListTab();
                }
            });
    }

    clearRouting() {
        this.domain.queryData.set({});
        this.queryRouteType.set({});
    }

    queryRouteTypeChange(type) {
        if (type == 'primary') {
            this.queryRouteType.update(val => {
                return { ...val, standard: false, rework: false, other: false };
            });
            if (this.queryRouteType().primary == true) {
                this.domain.queryData.update(qd => {
                    qd.routeType = "P";
                    return qd;
                });
            } else {
                this.queryRouteType.set(null);
                this.domain.queryData.update(qd => {
                    qd.routeType = undefined;
                    return qd;
                });
            }
        } else if (type == 'standard') {
            this.queryRouteType.update(val => {
                return { ...val, primary: false, rework: false, other: false };
            });
            if (this.queryRouteType().standard == true) {
                this.domain.queryData.update(qd => {
                    qd.routeType = "S";
                    return qd;
                });
            } else {
                this.queryRouteType.set(null);
                this.domain.queryData.update(qd => {
                    qd.routeType = undefined;
                    return qd;
                });
            }
        } else if (type == 'rework') {
            this.queryRouteType.update(val => {
                return { ...val, primary: false, standard: false, other: false };
            });
            if (this.queryRouteType().rework == true) {
                this.domain.queryData.update(qd => {
                    qd.routeType = "R";
                    return qd;
                });
            } else {
                this.queryRouteType.set(null);
                this.domain.queryData.update(qd => {
                    qd.routeType = undefined;
                    return qd;
                });
            }
        } else if (type == 'other') {
            this.queryRouteType.update(val => {
                return { ...val, primary: false, rework: false, standard: false };
            });
            if (this.queryRouteType().other == true) {
                this.domain.queryData.update(qd => {
                    qd.routeType = "O";
                    return qd;
                });
            } else {
                this.queryRouteType.set(null);
                this.domain.queryData.update(qd => {
                    qd.routeType = undefined;
                    return qd;
                });
            }
        } else {
            this.queryRouteType.set({});
            this.domain.queryData.update(qd => {
                qd.routeType = undefined;
                return qd;
            });
        }
    }

    clearAllFields() {
        this.domain.dataObject.update(dObj => {
            dObj.mdWorkOrder = "";
            dObj.mdWOStatus = "";
            dObj.mdWOType = "";
            dObj.mdPartNumber = "";
            dObj.mdPartRevision = "";
            dObj.mdSNPatternFormat = "";
            dObj.mdDateAddedToSystemFrom = undefined;
            dObj.mdDateAddedToSystemTo = undefined;
            dObj.mdSubJobNumber = "";
            dObj.mdCustomerNumber = "";
            dObj.mdOrderQty = undefined;
            // date released
            dObj.mdDateCompletionScheduledFrom = undefined;
            dObj.mdDateCompletionScheduledTo = undefined;
            dObj.mdContract = undefined;
            dObj.mdWOPriority = undefined;
            dObj.mdWOOffset = undefined;
            dObj.mdPlanner = "";
            dObj.mdProject = "";
            dObj.mdBOMConfigID = "";
            dObj.mdProductGroup = "";
            dObj.mdProdSubGroup = "";
            dObj.mdAcctClassCode = "";
            dObj.mdRepairNum = "";
            dObj.mdWorkSupervisor = "";
            dObj.mdFracasIdentifier = "";
            dObj.mdWareHouse = "";
            //Serial Number
            //Current SN Assigment only
            dObj.mdPartStandardCost = undefined;
            dObj.mdActualCost = undefined;
            dObj.mdTotalIncurCost = undefined;
            dObj.mdTemplateRouteCodeUsed = "";
            dObj.mdRoutingTemplateRev = undefined;
            dObj.mdRoutingNum = undefined;
            dObj.mdRoutingRev = "";  // TFS-2506384: Renamed from mdMRPRev
            dObj.mdWOTemplateUsed = "";
            dObj.mdWOTemplateRev = undefined;
            dObj.mdRoutingType = "";
            dObj.mdDateReleasedFrom = undefined;
            dObj.mdDateReleasedTo = undefined;
            dObj.mdSerialNumber = "";
            dObj.currentSNAssignment = undefined;
            dObj.routingReleased = undefined;
            dObj.fromHost = undefined;
            return dObj;
        });
        this.domain.queryData.update(qd => {
            qd.changeEventParent = undefined;
            return qd;
        });
    }

    queryApply() {
        // Preserve the existing header ONLY if it has a work order (set from work order find form)
        // Don't preserve if user is doing a manual query with dataObject criteria
        let existingHeader = this.domain.workInstructions().header;
        let preserveHeader = existingHeader && existingHeader.workOrder && this.domain.dataObject().mdWorkOrder === existingHeader.workOrder;

        this.domain.workInstructions.set({
            header: preserveHeader ? lodash.cloneDeep(existingHeader) : {},
            selectedWo:{},
        });
        this.domain.workInstructions.update(wi => {
            wi.queryType = "workOrder";
            return wi;
        });
        this.domain.selectedRouting = null;
        let params: any = this.setBaseParams();

        //isFromDashBoard
        if (this.stateParam && this.stateParam.data) {
            params.dashboardBU = this.stateParam.data.params.businessUnit;
            params.isFromDashboard = true;
            params.dashboardSelectedGroup = this.stateParam.data.params.approvalGroup ? this.stateParam.data.params.approvalGroup : "";
        }

        if (this.domain.dataObject().mdWorkOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.dataObject().mdWorkOrder);
        }
        if (this.domain.dataObject().mdPartNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.dataObject().mdPartNumber);
        }
        if (this.domain.dataObject().mdCustomerNumber) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.dataObject().mdCustomerNumber);
        }

        this.angularDataService.getWOQueryResult( params ).pipe(map(response => response.body)).subscribe( data => {
            if ( data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.domain.workInstructions.update(wi => {
                    wi.disallowApprove = true;
                    return wi;
                });
                this.warningMessage.set(this.getVariMessage( data.message ));
                showModal( '#generalWorkInstructionQueryWarningModal' );
            } else {
                this.domain.workInstructions.update(wi => {
                    wi.workOrderList = data.workOrderQueryResult;
                    return wi;
                });
                this.domain.woListGridData.set(data.workOrderQueryResult || []);
                if (!this.domain.workInstructions().workOrderList || (this.domain.workInstructions().workOrderList && this.domain.workInstructions().workOrderList.length == 0)) {
                    this.domain.workInstructions.update(wi => {
                        wi.disallowApprove = true;
                        return wi;
                    });
                }
                if (!this.domain.workInstructions().header || !this.domain.workInstructions().header.workOrder) {
                    this.domain.workInstructions.update(wi => {
                        wi.header = {
                            workOrder: this.domain.dataObject().mdWorkOrder || null,
                            partNumber: this.domain.dataObject().mdPartNumber || null,
                            partRevision: this.domain.dataObject().mdPartRevision || null,
                            routeCode: null,
                            routingSequenceId: null,
                            routingNumber: null
                        };
                        return wi;
                    });
                }
                this.navigateToListTab();
            }
        } );
    }

    setBaseParams() {
        const dataObj = this.domain.dataObject();
        const queryData = this.domain.queryData();
        return {
            "loginId":                 this.userData.loginId ? this.userData.loginId : null,
            "businessUnit":            this.userData.businessUnit ? this.userData.businessUnit : null,
            "RStatus":                  "A",
            "workOrder":               dataObj.mdWorkOrder ? dataObj.mdWorkOrder.toUpperCase() : null,
            "workOrderStatus":         dataObj.mdWOStatus ? Array(dataObj.mdWOStatus) : [],
            "workOrderType":           dataObj.mdWOType ? dataObj.mdWOType : null,
            "partNumber":              dataObj.mdPartNumber ? dataObj.mdPartNumber : null,
            "partRevision":            dataObj.mdPartRevision ? dataObj.mdPartRevision : null,
            "snPattern":               dataObj.mdSNPatternFormat ? dataObj.mdSNPatternFormat : null,
            "adddateFrom":             dataObj.mdDateAddedToSystemFrom ? dateToFrmtDate(dataObj.mdDateAddedToSystemFrom) : null,
            "adddateTo":               dataObj.mdDateAddedToSystemTo ? dateToFrmtDate(dataObj.mdDateAddedToSystemTo) : null,
            "subjobNum":               dataObj.mdSubJobNumber ? dataObj.mdSubJobNumber : null,
            "customerId":              dataObj.mdCustomerNumber ? dataObj.mdCustomerNumber : null,
            "orderQty":                dataObj.mdOrderQty ? dataObj.mdOrderQty : null,
            // date released
            "dateReleasedFrom":        dataObj.mdDateReleasedFrom ? dateToFrmtDate(dataObj.mdDateReleasedFrom) : null,
            "dateReleasedTo":          dataObj.mdDateReleasedTo ? dateToFrmtDate(dataObj.mdDateReleasedTo) : null,
            "schCompleteDateFrom":     dataObj.mdDateCompletionScheduledFrom ? dateToFrmtDate(dataObj.mdDateCompletionScheduledFrom) : null,
            "schCompleteDateTo":       dataObj.mdDateCompletionScheduledTo ? dateToFrmtDate(dataObj.mdDateCompletionScheduledTo) : null,
            "contract":                dataObj.mdContract ? dataObj.mdContract : null,
            "woPriority":              dataObj.mdWOPriority ? dataObj.mdWOPriority : null,
            "woOffset":                dataObj.mdWOOffset ? dataObj.mdWOOffset : null,
            "planner":                 dataObj.mdPlanner ? dataObj.mdPlanner : null,
            "project":                 dataObj.mdProject ? dataObj.mdProject : null,
            "bomConfigId":             dataObj.mdBOMConfigID ? dataObj.mdBOMConfigID : null,
            "productGroup":            dataObj.mdProductGroup ? dataObj.mdProductGroup : null,
            "productSubgroup":         dataObj.mdProdSubGroup ? dataObj.mdProdSubGroup : null,
            "acctClassCode":           dataObj.mdAcctClassCode ? dataObj.mdAcctClassCode : null,
            "repairNumber":            dataObj.mdRepairNum ? dataObj.mdRepairNum : null,
            "workSupervisor":          dataObj.mdWorkSupervisor ? dataObj.mdWorkSupervisor : null,
            "fracasIdentifier":        dataObj.mdFracasIdentifier ? dataObj.mdFracasIdentifier : null,
            "warehouse":               dataObj.mdWareHouse ? dataObj.mdWareHouse : null,
            "serialNmber":             dataObj.mdSerialNumber ? dataObj.mdSerialNumber : null,
            "currentSNAssignment":     dataObj.currentSNAssignment == true ? 'T' : (dataObj.currentSNAssignment == false ? 'F' : dataObj.currentSNAssignment),
            "partStdCost":             dataObj.mdPartStandardCost ? dataObj.mdPartStandardCost : null,
            "actualCost":              dataObj.mdActualCost ? dataObj.mdActualCost : null,
            "totalIncurredCost":       dataObj.mdTotalIncurCost ? dataObj.mdTotalIncurCost : null,
            "templateRouteCodeUsed":   dataObj.mdTemplateRouteCodeUsed ? dataObj.mdTemplateRouteCodeUsed : null,
            "templateRouteRevUsed":    dataObj.mdRoutingTemplateRev ? dataObj.mdRoutingTemplateRev : null,
            "templateRouteNumberUsed": dataObj.mdRoutingNum ? dataObj.mdRoutingNum : null,
            "routingRevision":         dataObj.mdRoutingRev ? dataObj.mdRoutingRev : null,  // TFS-2506384: Renamed from mdMRPRev
            "routeReleased":           dataObj.routingReleased == true ? 'T' : (dataObj.routingReleased == false ? 'F' : dataObj.routingReleased),
            "routingFromHost":         dataObj.fromHost == true ? 'T' : (dataObj.fromHost == false ? 'F' : dataObj.fromHost),
            "workOrderTemplateUsed":   dataObj.mdWOTemplateUsed ? dataObj.mdWOTemplateUsed : null,  // TFS-2506375: Renamed from woRoutingTemplate
            "woRoutingTemplateRev":    dataObj.mdWOTemplateRev ? dataObj.mdWOTemplateRev : null,
            "routeType":               dataObj.mdRoutingType ? dataObj.mdRoutingType : null,
            "changeEventParent":       this.isNullOrUndefined(queryData.changeEventParent) ? null : (queryData.changeEventParent ? "T" : "F"),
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
        this.domain.dataObject.update(dObj => {
            dObj.mdPartNumber = selectedRow[0].partNumber;
            dObj.mdPartRevision = selectedRow[0].partRevision;
            return dObj;
        });
    }

    openContractFindForm() {
        this.contractFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    contractFindFormGridClickOK(selectedRow: ContractFindFormEvent): void {
        this.domain.dataObject.update(dObj => {
            dObj.mdContract = selectedRow[0].contract;
            return dObj;
        });
    }

    openProjectFindForm() {
        this.projectFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    projectFindFormGridClickOK(rowData: ProjectFindFormEvent): void {
        this.domain.dataObject.update(dObj => {
            dObj.mdProject = rowData[0].project;
            dObj.mdContract = rowData[0].contract;
            dObj.mdWOPriority = rowData[0].priorityRating;
            return dObj;
        });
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
        this.domain.dataObject.update(dObj => {
            dObj.mdProdSubGroup = selectedRow[0].productSubgroup;
            return dObj;
        });
    }

    productGroupFindFormGridClickOK(selectedRow: ProductGroupFindFormEvent): void {
        this.domain.dataObject.update(dObj => {
            dObj.mdProductGroup = selectedRow[0].productGroup;
            return dObj;
        });
    }

    openCustomerFindForm() {
        this.customerFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent): void {
        this.domain.dataObject.update(dObj => {
            dObj.mdCustomerNumber = selectedRow[0].customer;
            return dObj;
        });
    }

    openRouteCode() {
        this.routeCodeFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    routeCodeFindFormGridClickOK(routeCodeSelectedRow) {
        this.domain.dataObject.update(dObj => {
            dObj.mdTemplateRouteCodeUsed = routeCodeSelectedRow.routeCode;
            return dObj;
        });
    }

    drilldownPlanner() {
        this.viewInfoDrilldown(this.domain.dataObject().mdPlanner as string, this.lang().PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    drilldownSupervisor() {
        this.viewInfoDrilldown(this.domain.dataObject().mdWorkSupervisor as string, this.lang().WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.SUPERVISOR);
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
        this.domain.queryData.update(qd => {
            qd.ncNumber = rowData.ncnumber;
            return qd;
        });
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
        this.domain.queryData.update(qd => {
            qd.operationCode = rowData[0].operationCode;
            return qd;
        });
    }

    openWorkCenter() {
        this.workCenterFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    workCenterFindFormGridClickOK(rowData) {
        this.domain.queryData.update(qd => {
            qd.workCenter = rowData[0].workCenter;
            return qd;
        });
    }

    openDepartmentCode() {
        this.departmentFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    departmentFindFormGridClickOK(rowData: DepartmentFindFormEvent): void {
        this.domain.queryData.update(qd => {
            qd.departmentCode = rowData[0].deptCode;
            return qd;
        });
    }

    openProcessCode() {
        this.processFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    processCodeFindFormGridClickOK(rowData: ProcessFindFormEvent): void {
        this.domain.queryData.update(qd => {
            qd.processCode = rowData[0].processCode;
            return qd;
        });
    }

    selectWorkOrderFind ( row ) {
        if (row) {
            if (this.isFromWo()) {
                this.domain.dataObject.update(dObj => {
                    dObj.mdWorkOrder = row.workOrder;
                    return dObj;
                });
                this.isFromWo.set(false);
            } else {
                this.domain.dataObject.update(dObj => {
                    dObj.mdWOTemplateUsed = row.workOrder;
                    return dObj;
                });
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
        this.domain.queryData.update(qd => {
            qd.toolNumber = data[0].toolNum;
            return qd;
        });
    }

    findSkillLevel() {
        this.skillLevelFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    skillLevelFindFormGridClickOK(result) {
        this.domain.queryData.update(qd => {
            qd.skillLevel = result.skillLevel;
            return qd;
        });
    }

    openLoginFindForm() {
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(data) {
        this.domain.dataObject.update(dObj => {
            dObj.mdWorkSupervisor = data[0].loginId;
            return dObj;
        });
    }

    findRepairOrder() {
        this.repairOrderFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    repairOrderFindFormGridClickOK(data) {
        if (data && data.repairNumber) {
            this.domain.dataObject.update(dObj => {
                dObj.mdRepairNum = data.repairNumber;
                return dObj;
            });
        }
    }

    openWorkOrderTypeFindForm() {
        this.workOrderTypeFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    selectWorkOrderTypeFind(data) {
        if (data && data[0] && data[0].workOrderType) {
            this.domain.dataObject.update(dObj => {
                dObj.mdWOType = data[0].workOrderType;
                return dObj;
            });
        }
    }

    getQueryRoutingTypeList() {
        let queryRouteType: string[] = [];
        const queryData = this.domain.queryData();
        let primary = queryData.primary;
        let standard = queryData.standard;
        let rework = queryData.rework;
        let other = queryData.other;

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
