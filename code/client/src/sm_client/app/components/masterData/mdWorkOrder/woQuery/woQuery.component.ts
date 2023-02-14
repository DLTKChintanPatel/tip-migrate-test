import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import lodash from "lodash";
import { MdWorkOrderDomain } from "../mdWorkOrder.domain";
import  $log from 'hlog';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "../../../common/findFormAngular/contractFindForm/contractFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "../../../common/findFormAngular/projectFindForm/projectFindForm.component";
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from "../../../common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProductSubGroupFindFormComponent, ProductSubGroupFindFormEvent } from "../../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "../../../common/findFormAngular/customerFindForm/customerFindForm.component";
import { RouteCodeFindFormComponent, RouteCodeFindFormEvent } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { TipInfoDrilldownComponent } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { WOQueryService } from "./woQuery.service";
import BaseComponentController from "../../../baseComponent.controller";
import { WorkOrderQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderQueryRequestDTO.model";
import { WorkOrderQueryResult } from "src/sm_client/app/common/dataservice/dto/workOrderQueryResult.model";
import { InfoDrilldownRequestDTO, InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";



@Component({
    selector: 'work-order-query',
    templateUrl: './woQuery.html'
})
export class  WOQueryComponent extends BaseComponentController implements OnInit, OnDestroy {
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    customerNumberMRUValues: string[];
    allOpenStatusSelected: boolean;
    toggleBtn: string;
    dataObject: any;
    fracasIdentifierList: string[];
    selectedWOStatusList: WoStatusType[];
    workOrderQueryResult: WorkOrderQueryResult[];
    woFindField: string;
    gWarehouseList: string[];
    workOrderStatusList: WoStatusType[];
    workOrderStatusListWithEmptyString: WoStatusType[];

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

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    constructor(public woQueryService: WOQueryService, public domain: MdWorkOrderDomain, tipSharedService: TipSharedService) {
        super('workOrderQuery', tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {

        if (this.domain.queryData && this.domain.queryData != null) {
            //blank for now
        } else {
            this.initMiscProperties();
        }


        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList('customerNumberMRU');
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;

        let module = this.tipSharedService.uiRouter.globals.params.module;
        if (module == "sfeWoPriority") {
            this.domain.fromSfeWoPriorty = true;
            this.domain.screenIsViewOnly = true;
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


        if (this.domain.queryData && this.domain.queryData != null) {
            this.dataObject = this.domain.queryData;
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

        this.workOrderStatusListWithEmptyString = [
            {
                "key":     "",
                "display": ""
            },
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
                        this.fracasIdentifierList = gFracasIdentifierList;
                    }
                    if (data.gWarehouseList) {
                        for (let i = 0; i < data.gWarehouseList.length; i++) {
                            gWarehouseList.push(data.gWarehouseList[i].warehouse);
                        }
                        this.gWarehouseList = gWarehouseList;
                    }
                    this.domain.queryData = this.dataObject;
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
        this.selectedWOStatusList = [
            {
                "key":     "REL",
                "display": "Released"
            },
            {
                "key":     "WIP",
                "display": "Started"
            }
        ];
    }

    queryApply(): void {
        if (this.dataObject.mdWorkOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.dataObject.mdWorkOrder);
        }
        if (this.dataObject.mdPartNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.dataObject.mdPartNumber);
        }
        if (this.dataObject.mdCustomerNumber) {
            this.dataService.addMRUEntry('customerNumberMRU', this.dataObject.mdCustomerNumber);
        }
        this.dataObject.mdWOStatus = [];
        lodash.forEach(this.selectedWOStatusList, (record) => {
            this.dataObject.mdWOStatus.push(record.key);
        });
        this.domain.queryData = this.dataObject;
        this.domain.active = this.dataObject.mdActive;
        this.domain.currentWoRecordIndex = 0;
        this.domain.selectedListRow = {};
        let params: WorkOrderQueryRequestDTO = this.setBaseParams();
    
        this.woQueryService.getWOQueryResult( params ).subscribe( data => {
            $log.info("getWOQueryResult: ", data);
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                let warningMessage = this.getVariMessage( data.message );
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

            } else {
                this.workOrderQueryResult = data.workOrderQueryResult;
                this.workOrderQueryResult.forEach( (elem) => {
                    this.convertDates(elem);
                } ); 
                this.domain.setOriginalGridData(this.workOrderQueryResult);
                this.domain.setCurrentGridResults(lodash.cloneDeep(this.workOrderQueryResult));
                this.domain.setIsWoUpdating(false);
                this.domain.setIsWoCreating(false);
                this.domain.active = this.dataObject.mdActive;
                this.tipSharedService.uiRouter.stateService.go("app.masterdata.mdworkorder.wolist");
            }
        } );
    }

    queryWorkOrder(woFindField: string): void {
        this.woFindField = woFindField;
        this.workOrderFindForm.loadComponent().then(element => {
                element.showFindForm();
        })
    }

    selectWorkOrderFind (data: WorkOrderFindFormEvent) {
        this.dataObject[this.woFindField] = data.workOrder;
    }

    insertPartNumber(): void {
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    partNumberFindFormGridClickOK(selectedRow: PartNumberFindFormEvent) {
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
        this.dataObject.mdRoutingTemplateUsed = routeCodeSelectedRow[0].routeCode;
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
        this.viewInfoDrilldown(this.dataObject.mdPlanner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    drilldownSupervisor(): void {
        this.viewInfoDrilldown(this.dataObject.mdWorkSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.SUPERVISOR);
    }

    viewInfoDrilldown(value: string, caption: string, type: InfoDrillDownType): void {
        //caption is the title for said drilldown
        if (!isNullOrEmpty(value) && type != null) {
            let userData = this.dataService.getUser().getUserData();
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

    setBaseParams(): any {
        return {
            "loginId":                 this.userData.loginId ? this.userData.loginId : null, 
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
            "mdCurrentSNAssignment":   this.dataObject.mdCurrentSNAssignment == true ? 'T' : (this.dataObject.mdCurrentSNAssignment == false ? 'F' : this.dataObject.mdCurrentSNAssignment),
            "partStdCost":             this.dataObject.mdPartStandardCost ? this.dataObject.mdPartStandardCost : null,
            "actualCost":              this.dataObject.mdActualCost ? this.dataObject.mdActualCost : null,
            "totalIncurredCost":       this.dataObject.mdTotalIncurCost ? this.dataObject.mdTotalIncurCost : null,
            "templateRouteCodeUsed":   this.dataObject.mdRoutingTemplateUsed ? this.dataObject.mdRoutingTemplateUsed : null,
            "templateRouteRevUsed":    this.dataObject.mdRoutingTemplateRev ? this.dataObject.mdRoutingTemplateRev : null,
            "templateRouteNumberUsed": this.dataObject.mdRoutingNum ? this.dataObject.mdRoutingNum : null,
            "mrpRouteRev":             this.dataObject.mdMRPRev ? this.dataObject.mdMRPRev : null,
            "routeReleased":           this.dataObject.routingReleased == true ? 'T' : (this.dataObject.routingReleased == false ? 'F' : this.dataObject.routingReleased),
            "routingFromHost":         this.dataObject.fromHost == true ? 'T' : (this.dataObject.fromHost == false ? 'F' : this.dataObject.fromHost),
            "woRoutingTemplate":       this.dataObject.mdWOTemplateUsed ? this.dataObject.mdWOTemplateUsed : null,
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
        this.dataObject.mdOrderQty = "";
        // date released
        this.dataObject.mdDateCompletionScheduled = "";
        this.dataObject.mdContract = "";
        this.dataObject.mdWOPriority = "";
        this.dataObject.mdWOOffset = "";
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
        this.dataObject.mdPartStandardCost = "";
        this.dataObject.mdActualCost = "";
        this.dataObject.mdTotalIncurCost = "";
        this.dataObject.mdRoutingTemplateUsed = "";
        this.dataObject.mdRoutingTemplateRev = "";
        this.dataObject.mdRoutingNum = "";
        this.dataObject.mdMRPRev = "";
        this.dataObject.routingReleased = undefined;
        this.dataObject.fromHost = undefined;
        this.dataObject.mdWOTemplateUsed = "";
        this.dataObject.mdWOTemplateRev = "";
        this.dataObject.mdRoutingType = "";
        this.dataObject.mdDateReleasedFrom = null;
        this.dataObject.mdDateReleasedTo = null;
        this.dataObject.mdDateCompletionScheduledFrom = null;
        this.dataObject.mdDateCompletionScheduledTo = null;
        this.dataObject.mdDateAddedToSystemFrom = null;
        this.dataObject.mdDateAddedToSystemTo = null;
        this.dataObject.planNumber = "";
        this.dataObject.planRevision = "";
        this.dataObject.alternate = "";
        this.dataObject.taskName = "";
        this.dataObject.planningGroup = "";
        this.dataObject.lotCode = "";
        this.dataObject.groupNumber = "";
        this.dataObject.priority = "";
        this.dataObject.projectPriorityRating = "";
        this.dataObject.prioritySequence = "";
        this.dataObject.hostWorkOrderPriority = "";
        this.dataObject.mdActive = true;
    }

    selectAllOpenStatus(): void {
        if (!this.allOpenStatusSelected) {
            this.selectedWOStatusList = [
                {
                    "key":     "REL",
                    "display": "Released"
                },
                {
                    "key":     "WIP",
                    "display": "Started"
                }
            ];
            this.allOpenStatusSelected = true;
            this.toggleBtn = this.vari[0].CLEAR;
        } else {
            this.selectedWOStatusList = [];
            this.toggleBtn = this.vari[0].ALL_OPEN;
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


interface WorkOrderQueryRequestDTOMru extends WorkOrderQueryRequestDTO {

}
