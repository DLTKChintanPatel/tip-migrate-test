import { Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, viewChild, ChangeDetectorRef, effect } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { QueryType, MdWorkOrderDomain } from "../mdWorkOrder.domain";
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProductSubGroupFindFormComponent, ProductSubGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { RouteCodeFindFormComponent, RouteCodeFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { WOQueryService } from "./woQuery.service";
import { WorkOrderQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderQueryRequestDTO.model";
import { WorkOrderQueryResult } from "src/sm_client/app/common/dataservice/dto/workOrderQueryResult.model";
import { InfoDrilldownRequestDTO, InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import { MdWorkOrderCommonController } from "../mdWorkOrderCommon.controller";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

@Component({
    selector: 'work-order-query',
    templateUrl: './woQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxCheckBoxModule,
        FormsModule,
        CapitalizeDirective,
        ValidateNumber,
        WorkOrderFindFormComponent,
        PartNumberFindFormComponent,
        ContractFindFormComponent,
        ProjectFindFormComponent,
        ProductGroupFindFormComponent,
        ProductSubGroupFindFormComponent,
        CustomerFindFormComponent,
        RouteCodeFindFormComponent,
        LoginIdFindFormComponent,
        TipInfoDrilldownComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class  WOQueryComponent extends MdWorkOrderCommonController implements OnInit, OnDestroy {
    partNumberMRUValuesSignal = signal<string[]>([]);
    workOrderMRUValuesSignal = signal<string[]>([]);
    customerNumberMRUValuesSignal = signal<string[]>([]);
    allOpenStatusSelectedSignal = signal<boolean>(false);
    toggleBtnSignal = signal<string>("");
    dataObjectSignal = signal<QueryType>({});
    selectedWOStatusListSignal = signal<string[]>([]);
    workOrderQueryResultSignal = signal<WorkOrderQueryResult[]>([]);
    woFindFieldSignal = signal<string>("");

    // Backward-compatible getters and setters
    get partNumberMRUValues(): string[] { return this.partNumberMRUValuesSignal(); }
    set partNumberMRUValues(value: string[]) { this.partNumberMRUValuesSignal.set(value); this.cdr.markForCheck(); }

    get workOrderMRUValues(): string[] { return this.workOrderMRUValuesSignal(); }
    set workOrderMRUValues(value: string[]) { this.workOrderMRUValuesSignal.set(value); this.cdr.markForCheck(); }

    get customerNumberMRUValues(): string[] { return this.customerNumberMRUValuesSignal(); }
    set customerNumberMRUValues(value: string[]) { this.customerNumberMRUValuesSignal.set(value); this.cdr.markForCheck(); }

    get allOpenStatusSelected(): boolean { return this.allOpenStatusSelectedSignal(); }
    set allOpenStatusSelected(value: boolean) { this.allOpenStatusSelectedSignal.set(value); this.cdr.markForCheck(); }

    get toggleBtn(): string { return this.toggleBtnSignal(); }
    set toggleBtn(value: string) { this.toggleBtnSignal.set(value); this.cdr.markForCheck(); }

    get dataObject(): QueryType { return this.dataObjectSignal(); }
    set dataObject(value: QueryType) { this.dataObjectSignal.set(value); this.cdr.markForCheck(); }

    get selectedWOStatusList(): string[] { return this.selectedWOStatusListSignal(); }
    set selectedWOStatusList(value: string[]) { this.selectedWOStatusListSignal.set(value); this.cdr.markForCheck(); }

    get workOrderQueryResult(): WorkOrderQueryResult[] { return this.workOrderQueryResultSignal(); }
    set workOrderQueryResult(value: WorkOrderQueryResult[]) { this.workOrderQueryResultSignal.set(value); this.cdr.markForCheck(); }

    get woFindField(): string { return this.woFindFieldSignal(); }
    set woFindField(value: string) { this.woFindFieldSignal.set(value); this.cdr.markForCheck(); }

    // Signal-based ViewChild
    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    workOrderFindFormComponent = viewChild<WorkOrderFindFormComponent>(WorkOrderFindFormComponent);

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormComponent = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);

    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    contractFindFormComponent = viewChild<ContractFindFormComponent>(ContractFindFormComponent);

    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    projectFindFormComponent = viewChild<ProjectFindFormComponent>(ProjectFindFormComponent);

    productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    productGroupFindFormComponent = viewChild<ProductGroupFindFormComponent>(ProductGroupFindFormComponent);

    productSubGroupFindForm = new LazyLoadedChildHelper<ProductSubGroupFindFormComponent>();
    productSubGroupFindFormComponent = viewChild<ProductSubGroupFindFormComponent>(ProductSubGroupFindFormComponent);

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    customerFindFormComponent = viewChild<CustomerFindFormComponent>(CustomerFindFormComponent);

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    routeCodeFindFormComponent = viewChild<RouteCodeFindFormComponent>(RouteCodeFindFormComponent);

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    loginIdFindFormComponent = viewChild<LoginIdFindFormComponent>(LoginIdFindFormComponent);

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    infoDrillDownComponent = viewChild<TipInfoDrilldownComponent>(TipInfoDrilldownComponent);

    constructor(
        public readonly woQueryService: WOQueryService,
        public readonly domain: MdWorkOrderDomain,
        readonly tipSharedService: TipSharedService,
        protected readonly router: Router,
        private readonly cdr: ChangeDetectorRef
    ) {
        super('workOrderQuery', domain, tipSharedService, router);

        // Effects needed for LazyLoadedChildHelper pattern
        effect(() => {
            const element = this.workOrderFindFormComponent();
            if (element) this.workOrderFindForm.componentSetter(element);
        });
        effect(() => {
            const element = this.partNumberFindFormComponent();
            if (element) this.partNumberFindForm.componentSetter(element);
        });
        effect(() => {
            const element = this.contractFindFormComponent();
            if (element) this.contractFindForm.componentSetter(element);
        });
        effect(() => {
            const element = this.projectFindFormComponent();
            if (element) this.projectFindForm.componentSetter(element);
        });
        effect(() => {
            const element = this.productGroupFindFormComponent();
            if (element) this.productGroupFindForm.componentSetter(element);
        });
        effect(() => {
            const element = this.productSubGroupFindFormComponent();
            if (element) this.productSubGroupFindForm.componentSetter(element);
        });
        effect(() => {
            const element = this.customerFindFormComponent();
            if (element) this.customerFindForm.componentSetter(element);
        });
        effect(() => {
            const element = this.routeCodeFindFormComponent();
            if (element) this.routeCodeFindForm.componentSetter(element);
        });
        effect(() => {
            const element = this.loginIdFindFormComponent();
            if (element) this.loginIdFindForm.componentSetter(element);
        });
        effect(() => {
            const element = this.infoDrillDownComponent();
            if (element) this.infoDrillDown.componentSetter(element);
        });
    }

    // Helper functions for signal-based updates
    onQueryDataChange(property: string, event: any, isCheckbox: boolean = false): void {
        if (isCheckbox) {
            this.checkBoxToggled(event);
            this.updateQueryDataProperty(property, event.value);
        } else {
            this.updateQueryDataProperty(property, event);
        }
    }

    updateQueryDataProperty(property: string, value: any): void {
        this.dataObjectSignal.update(q => {
            q[property] = value;
            return q;
        });
        this.cdr.markForCheck();
    }

    updateActiveStatus(value: boolean): void {
        this.dataObjectSignal.update(q => {
            q.mdActive = value;
            return q;
        });
        this.cdr.markForCheck();
    }

    updateSelectedWOStatusList(value: string[]): void {
        this.selectedWOStatusListSignal.set(value);
        this.cdr.markForCheck();
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {

        if (this.domain.userData && this.domain.userData != null) {
            //blank for now
        } else {
            this.initMiscProperties();
        }

        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues = this.angularDataService.getMRUList('partNumberMRU');
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.customerNumberMRUValues = this.angularDataService.getMRUList('customerNumberMRU');
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.lang().CLEAR;

        let module = this.tipSharedService.navigationService.getCurrentParams().module;
        if (module == "sfeWoPriority" || this.appDomain.currentScreenName === "Work Order Priority") {
            this.domain.fromSfeWoPriorty = true;
            this.domain.screenIsViewOnly = true;
            this.domain.isReadOnlyFromSfeWoPriority = true;
            if (this.userData.menuAccessMap.SFEfrmWorkOrderPriority822.accessType == "E") {
                this.domain.isReadOnlyFromSfeWoPriority = false;
            }
        }

        if (module == "MD") { 
            this.domain.screenIsViewOnly = false;
            if (this.domain.accessType == "V") {
                this.domain.screenIsViewOnly = true;
            }
        }

        if (module == "SFE") { 
            this.domain.screenIsViewOnly = false;
            if (this.domain.accessType == "V") {
                this.domain.screenIsViewOnly = true;
            }
        }

        if(module === "MD" || module === "SFE") {
            this.domain.fromSfeWoPriorty = false;
            this.domain.isReadOnlyFromSfeWoPriority = true;
        }

        if (this.domain.userData && this.domain.userData != null) {
            this.dataObject = this.domain.userData;
        } else {
            this.loadPreQueryData();
        }

        this.initializeWorkOrderStatuseLists();
        this.initiateWorkOrderStatusList();

    }

    initializeWorkOrderStatuseLists(): void {
        this.workOrderStatusList = [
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
        ];

    }

    initMiscProperties(): void {
        this.dataObject = {};
        this.userData = {};
    }

    loadPreQueryData(): void {
        this.dataObject.mdWOStatus = [ "REL", "WIP" ];

        this.dataObject.mdActive = true;
        this.dataObject.mdCurrentSNAssignment = true;
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.woQueryService.getPreWOQueryData(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let gFracasIdentifierList = [];
                    let gWarehouseList = [];
                    if (data.gFracasIdentifierList) {
                        for (let i = 0; i < data.gFracasIdentifierList.length; i++) {
                            gFracasIdentifierList.push(data.gFracasIdentifierList[i].fracasIdentifier);
                        }
                        this.domain.fracasIdentifierList = gFracasIdentifierList;
                    }
                    if (data.gWarehouseList) {
                        for (let i = 0; i < data.gWarehouseList.length; i++) {
                            gWarehouseList.push(data.gWarehouseList[i].warehouse);
                        }
                        this.domain.gWarehouseList = gWarehouseList;
                    }
                    this.domain.userData = this.dataObject;
                }
            });
    }

    convertDates( elem ): void {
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

    initiateWorkOrderStatusList(): void {
    
        this.selectedWOStatusList = [ "REL", "WIP"];
    }

    queryApply(): void {
        if (this.dataObject.mdWorkOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.dataObject.mdWorkOrder);
        }
        if (this.dataObject.mdPartNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.dataObject.mdPartNumber);
        }
        if (this.dataObject.mdCustomerNumber) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.dataObject.mdCustomerNumber);
        }
        this.dataObject.mdWOStatus = this.selectedWOStatusList.length > 0 ? this.selectedWOStatusList : [];
        this.domain.userData = this.dataObject;
        this.domain.active = this.dataObject.mdActive;
        this.domain.currentWoRecordIndex = 0;
        this.domain.selectedListRow = {};
        let params: WorkOrderQueryRequestDTO = this.setBaseParams();
        this.domain.query = params;
        this.navigate(['/app/masterdata/mdworkorder/wolist']);
        this.domain.initGridStateInfo();
        this.domain.gridStateInfo.listQueryInitiated = true;
    
    }

    queryWorkOrder(woFindField: string): void {
        this.woFindField = woFindField;
        this.workOrderFindForm.loadComponent().then(element => {
                element.showFindForm();
        })
    }

    selectWorkOrderFind (data: WorkOrderFindFormEvent): void {
        this.dataObject[this.woFindField] = data.workOrder;
    }

    insertPartNumber(): void {
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent): void {
        this.dataObject.mdPartNumber = selectedRow[0].partNumber;
        this.dataObject.mdPartRevision = selectedRow[0].partRevision;
    }

    openContractFindForm(): void {

        this.contractFindForm.loadComponent().then(element => {
            element.showFindForm();
        })

    }

    contractFindFormGridClickOK(selectedRow: ContractFindFormEvent): void {
        this.dataObject.mdContract = selectedRow[0].contract;
    }

    openProjectFindForm(): void {
        this.projectFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    projectFindFormGridClickOK(rowData: ProjectFindFormEvent): void {
        this.dataObject.mdProject = rowData[0].project;
        this.dataObject.mdContract = rowData[0].contract;
        this.dataObject.projectPriorityRating = rowData[0].priorityRating;
    }

    queryProductGroup(): void {
        this.productGroupFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    productGroupFindFormGridClickOK(selectedRow: ProductGroupFindFormEvent): void {
        this.dataObject.mdProductGroup = selectedRow[0].productGroup;
    }

    openProductSubGroupFindForm(): void {
        this.productSubGroupFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    productSubGroupFindFormGridClickOK(selectedRow: ProductSubGroupFindFormEvent): void {
        this.dataObject.mdProdSubGroup = selectedRow[0].productSubgroup;
    }

    openCustomerFindForm(): void {
        this.customerFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    customerFindFormGridClickOK(selectedRow: CustomerFindFormEvent): void {
        this.dataObject.mdCustomerNumber = selectedRow[0].customer;
    }

    openRouteCode(): void { 
      
        this.routeCodeFindForm.loadComponent().then(element => {
            element.showFindForm(null);
        })
    }

    routeCodeFindFormGridClickOK(routeCodeSelectedRow: RouteCodeFindFormEvent): void {
        //this.dataObject.mdRoutingTemplateUsed = routeCodeSelectedRow[0].routeCode;
        this.dataObject.mdTemplateRouteCodeUsed = routeCodeSelectedRow[0].routeCode;
    }

    openLoginFindForm(): void {
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    loginIdFindFormGridClickOK(data: LoginIdFindFormEvent): void {
        this.dataObject.mdWorkSupervisor = data[0].loginId;
    }

    drilldownPlanner(): void {
        this.viewInfoDrilldown(this.dataObject.mdPlanner, this.lang().PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    drilldownSupervisor(): void {
        this.viewInfoDrilldown(this.dataObject.mdWorkSupervisor, this.lang().WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.SUPERVISOR);
    }

    viewInfoDrilldown(value: string, caption: string, type: InfoDrillDownType): void {
        //caption is the title for said drilldown
        if (!isNullOrEmpty(value) && type != null) {
            let userData = this.angularDataService.getUser().getUserData();
            let params: InfoDrilldownRequestDTO = {
                "drilldownValue": value,
                "businessUnit":   userData.businessUnit,
                "drilldownType":  type
            };
            this.infoDrillDown.loadComponent().then(element => {
                element.showInfoDrilldown(caption, params);
            })
        }
    }

    setBaseParams(): WorkOrderQueryRequestDTO {
        return {
            "businessUnit":            this.userData.businessUnit ? this.userData.businessUnit : null,
            "RStatus":                 this.dataObject.mdActive ? 'A' : 'I',
            "workOrder":               this.dataObject.mdWorkOrder ? this.dataObject.mdWorkOrder : null,
            "workOrderStatus":         this.dataObject.mdWOStatus ? this.dataObject.mdWOStatus : [],
            "workOrderType":           this.dataObject.mdWOType ? this.dataObject.mdWOType : null,
            "partNumber":              this.dataObject.mdPartNumber ? this.dataObject.mdPartNumber : null,
            "partRevision":            this.dataObject.mdPartRevision ? this.dataObject.mdPartRevision : null,
            "snPattern":               this.dataObject.mdSNPatternFormat ? this.dataObject.mdSNPatternFormat : null,
            "adddateFrom":             this.dataObject.mdDateAddedToSystemFrom ? dateToFrmtDate(this.dataObject.mdDateAddedToSystemFrom) : null,
            "adddateTo":               this.dataObject.mdDateAddedToSystemTo ? dateToFrmtDate(this.dataObject.mdDateAddedToSystemTo) : null,
            "subjobNum":               this.dataObject.mdSubJobNumber ? this.dataObject.mdSubJobNumber : null,
            "customerId":              this.dataObject.mdCustomerNumber ? this.dataObject.mdCustomerNumber : null,
            "orderQty":                this.dataObject.mdOrderQty ? this.dataObject.mdOrderQty : null,
            // date released
            "dateReleasedFrom":        this.dataObject.mdDateReleasedFrom ? dateToFrmtDate(this.dataObject.mdDateReleasedFrom) : null,
            "dateReleasedTo":          this.dataObject.mdDateReleasedTo ? dateToFrmtDate(this.dataObject.mdDateReleasedTo) : null,
            "schCompleteDateFrom":     this.dataObject.mdDateCompletionScheduledFrom ? dateToFrmtDate(this.dataObject.mdDateCompletionScheduledFrom) : null,
            "schCompleteDateTo":       this.dataObject.mdDateCompletionScheduledTo ? dateToFrmtDate(this.dataObject.mdDateCompletionScheduledTo) : null,
            "contract":                this.dataObject.mdContract ? this.dataObject.mdContract : null,
            "woPriority":              this.dataObject.mdWOPriority ? this.dataObject.mdWOPriority : null,
            "woOffset":                this.dataObject.mdWOOffset ? this.dataObject.mdWOOffset : null,
            "planner":                 this.dataObject.mdPlanner ? this.dataObject.mdPlanner : null,
            "project":                 this.dataObject.mdProject ? this.dataObject.mdProject : null,
            "bomConfigId":             this.dataObject.mdBOMConfigID ? this.dataObject.mdBOMConfigID : null,
            "productGroup":            this.dataObject.mdProductGroup ? this.dataObject.mdProductGroup : null,
            "productSubgroup":         this.dataObject.mdProdSubGroup ? this.dataObject.mdProdSubGroup : null,
            "acctClassCode":           this.dataObject.mdAcctClassCode ? this.dataObject.mdAcctClassCode : null,
            "repairNumber":            this.dataObject.mdRepairNum ? this.dataObject.mdRepairNum : null,
            "workSupervisor":          this.dataObject.mdWorkSupervisor ? this.dataObject.mdWorkSupervisor : null,
            "fracasIdentifier":        this.dataObject.mdFracasIdentifier ? this.dataObject.mdFracasIdentifier : null,
            "serialNmber":             this.dataObject.mdSerialNumber ? this.dataObject.mdSerialNumber : null,
            "warehouse":               this.dataObject.mdWareHouse ? this.dataObject.mdWareHouse : null,
            "partStdCost":             this.dataObject.mdPartStandardCost ? this.dataObject.mdPartStandardCost : null,
            "actualCost":              this.dataObject.mdActualCost ? this.dataObject.mdActualCost : null,
            "totalIncurredCost":       this.dataObject.mdTotalIncurCost ? this.dataObject.mdTotalIncurCost : null,
            //"templateRouteCodeUsed":   this.dataObject.mdRoutingTemplateUsed ? this.dataObject.mdRoutingTemplateUsed : null,
            "templateRouteCodeUsed":   this.dataObject.mdTemplateRouteCodeUsed ? this.dataObject.mdTemplateRouteCodeUsed : null,
            "templateRouteRevUsed":    this.dataObject.mdRoutingTemplateRev ? this.dataObject.mdRoutingTemplateRev : null,
            "templateRouteNumberUsed": this.dataObject.mdRoutingNum ? this.dataObject.mdRoutingNum : null,
            "routingRevision":         this.dataObject.mdRoutingRev ? this.dataObject.mdRoutingRev : null,  // TFS-2506375: Renamed from mrpRouteRev
            "routeReleased":           this.dataObject.routingReleased == true ? 'T' : (this.dataObject.routingReleased == false ? 'F' : this.dataObject.routingReleased),
            "routingFromHost":         this.dataObject.fromHost == true ? 'T' : (this.dataObject.fromHost == false ? 'F' : this.dataObject.fromHost),
            "workOrderTemplateUsed":   this.dataObject.mdWOTemplateUsed ? this.dataObject.mdWOTemplateUsed : null,  // TFS-2506375: Renamed from woRoutingTemplate
            "woRoutingTemplateRev":    this.dataObject.mdWOTemplateRev ? this.dataObject.mdWOTemplateRev : null,
            "routeType":               this.dataObject.mdRoutingType ? this.dataObject.mdRoutingType : null,
            'planNumber':              this.dataObject.planNumber,
            'planRevision':            this.dataObject.planRevision,
            'alternate':               this.dataObject.alternate,
            'priority':                this.dataObject.priority,
            'taskName':                this.dataObject.taskName || null,
            'planningGroup':           this.dataObject.planningGroup || null,
            'lotCode':                 this.dataObject.lotCode ? this.dataObject.lotCode : null,
            'projectPriorityRating':   this.dataObject.projectPriorityRating || null,
            'prioritySequence':        this.dataObject.prioritySequence || null,
            'hostWorkOrderPriority':   this.dataObject.hostWorkOrderPriority || null,
            'groupNumber':             this.dataObject.groupNumber ? this.dataObject.groupNumber : null,
            'defaultBuildTo':          this.dataObject.defaultBuildTo ? this.dataObject.defaultBuildTo : null,
            'subassembly':             this.dataObject.subassembly ? this.dataObject.subassembly : null,
            'rawMaterial':             this.dataObject.rawMaterial ? this.dataObject.rawMaterial : null,
            'commonStock':             this.dataObject.commonStock ? this.dataObject.commonStock : null,
            'projAbbrev':              this.dataObject.projAbbrev ? this.dataObject.projAbbrev : null,
            'currentSNAssignment':     this.dataObject.mdCurrentSNAssignment == true ? 'T' : (this.dataObject.mdCurrentSNAssignment == false ? 'F' : this.dataObject.mdCurrentSNAssignment)
        };
    }

    clearAllFields(): void {
        this.dataObject.mdWorkOrder = "";
        this.selectedWOStatusList = [];
        this.dataObject.mdWOType = "";
        this.dataObject.mdPartNumber = "";
        this.dataObject.mdPartRevision = "";
        this.dataObject.mdSNPatternFormat = "";
        this.dataObject.mdDateAddedToSystem = "";
        this.dataObject.mdSubJobNumber = "";
        this.dataObject.mdCustomerNumber = "";
        this.dataObject.mdOrderQty = null;
        // date released
        this.dataObject.mdDateCompletionScheduled = "";
        this.dataObject.mdContract = "";
        this.dataObject.mdWOPriority = null;
        this.dataObject.mdWOOffset = null;
        this.dataObject.mdPlanner = "";
        this.dataObject.mdProject = "";
        this.dataObject.mdBOMConfigID = "";
        this.dataObject.mdProductGroup = "";
        this.dataObject.mdProdSubGroup = "";
        this.dataObject.mdAcctClassCode = "";
        this.dataObject.mdRepairNum = "";
        this.dataObject.mdWorkSupervisor = "";
        this.dataObject.mdFracasIdentifier = "";
        this.dataObject.mdWareHouse = "";
        this.dataObject.mdSerialNumber = "";
        this.dataObject.mdCurrentSNAssignment = undefined;
        this.dataObject.mdPartStandardCost = null;
        this.dataObject.mdActualCost = null;
        this.dataObject.mdTotalIncurCost = null;
        //this.dataObject.mdRoutingTemplateUsed = "";
        this.dataObject.mdTemplateRouteCodeUsed = "";
        this.dataObject.mdRoutingTemplateRev = null;
        this.dataObject.mdRoutingNum = null;
        this.dataObject.mdRoutingRev = "";
        this.dataObject.routingReleased = undefined;
        this.dataObject.fromHost = undefined;
        this.dataObject.mdWOTemplateUsed = "";
        this.dataObject.mdWOTemplateRev = null;
        this.dataObject.mdRoutingType = "";
        this.dataObject.mdDateReleasedFrom = null;
        this.dataObject.mdDateReleasedTo = null;
        this.dataObject.mdDateCompletionScheduledFrom = null;
        this.dataObject.mdDateCompletionScheduledTo = null;
        this.dataObject.mdDateAddedToSystemFrom = null;
        this.dataObject.mdDateAddedToSystemTo = null;
        this.dataObject.planNumber = null;
        this.dataObject.planRevision = null;
        this.dataObject.alternate = "";
        this.dataObject.taskName = "";
        this.dataObject.planningGroup = "";
        this.dataObject.lotCode = "";
        this.dataObject.groupNumber = "";
        this.dataObject.priority = "";
        this.dataObject.projectPriorityRating = "";
        this.dataObject.prioritySequence = null;
        this.dataObject.hostWorkOrderPriority = null;
        this.dataObject.mdActive = true;
        this.selectedWOStatusList = [ "REL", "WIP"];
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.lang().CLEAR;
        this.dataObject.subassembly = "";
        this.dataObject.projAbbrev = "";
        this.dataObject.rawMaterial = "";
        this.dataObject.defaultBuildTo = "";
        this.dataObject.commonStock = "";
    }

    selectAllOpenStatus(): void {
        if (!this.allOpenStatusSelected) {
            this.selectedWOStatusList = [ "REL", "WIP"];
            this.allOpenStatusSelected = true;
            this.toggleBtn = this.lang().CLEAR;
        } else {
            this.selectedWOStatusList = [];
            this.toggleBtn = this.lang().ALL_OPEN;
            this.allOpenStatusSelected = false;
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

}

type WoStatusType = {
    key: string,
    display: string;
}

