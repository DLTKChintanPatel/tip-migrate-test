import { Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, viewChild, ChangeDetectorRef, effect } from "@angular/core";
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailed, dateToFrmtDateDetailedWithoutAmPm, dateToFrmtDateYyyyMmDd } from "src/sm_client/app/utils/dateUtils";
import { isNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { MdWorkOrderDomain, WorkOrderQueryResultMod } from "../mdWorkOrder.domain";
import { WorkOrderService } from "./workOrder.service";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProductSubGroupFindFormComponent, ProductSubGroupFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { RouteCodeFindFormComponent, RouteCodeFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { WorkOrderAssociatedPlanRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderAssociatedPlanRequestDTO.model";
import { WorkOrderCompleteRequest } from "src/sm_client/app/common/dataservice/dto/workOrderCompleteRequest.model";
import { SaveWorkOrderDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveWorkOrderDataRequestDTO.model";
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import { WorkOrderManufacturingDTO } from "src/sm_client/app/common/dataservice/dto/workOrderManufacturingDTO.model";
import { WoOpStepResultTextDTO } from "src/sm_client/app/common/dataservice/dto/woOpStepResultTextDTO.model";
import { InfoDrillDownType } from "src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model";
import { validatePartNumAndPopulateRequestDTO } from "src/sm_client/app/common/dataservice/dto/validatePartNumAndPopulateRequestDTO.model";
import { WoOpStepRelRequestDTO } from "src/sm_client/app/common/dataservice/dto/woOpStepRelRequestDTO.model";
import { MdWorkOrderCommonController } from "../mdWorkOrderCommon.controller";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import NonconformanceService from "../../../nonconformance/nonconformance.service";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'work-order-',
    templateUrl: './workOrder.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        DxCheckBoxModule,
        FormsModule,
        CapitalizeDirective,
        ValidateNumber,
        TipTrueFalseValueDirective,
        WorkOrderFindFormComponent,
        PartNumberFindFormComponent,
        ProductGroupFindFormComponent,
        ProductSubGroupFindFormComponent,
        CustomerFindFormComponent,
        RouteCodeFindFormComponent,
        LoginIdFindFormComponent,
        TipInfoDrilldownComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WorkOrderComponent extends MdWorkOrderCommonController implements OnInit, OnDestroy {

    workOrderDataSignal = signal<WorkOrderQueryResultMod>({});
    partNumberMRUValuesSignal = signal<string[]>([]);
    customerNumberMRUValuesSignal = signal<string[]>([]);
    workOrderMRUValuesSignal = signal<string[]>([]);
    isDataLoadingSignal = signal<boolean>(false);
    pnChangedSignal = signal<boolean>(false);
    isPnMessageFromSaveSignal = signal<boolean>(false);
    skipPartValidationSignal = signal<boolean>(false);
    duplicateWOSignal = signal<boolean>(false);
    isOrderQtyBlankSignal = signal<boolean>(false);
    skipSpecificRoutingSignal = signal<boolean>(false);
    mfgPlanSignal = signal<WorkOrderManufacturingDTO>(null);
    fracasIdentifierListSignal = signal<string[]>([]);
    gWarehouseListSignal = signal<string[]>([]);
    typeListSignal = signal<TypeList[]>([]);
    specificRoutingInitSignal = signal<boolean>(false);
    opStepListGridDataSignal = signal<WoOpStepResultTextDTO[]>([]);
    viewOnlyStateSignal = signal<boolean>(false);
    woStatusReadOnlySignal = signal<boolean>(false);
    useWorkOrderRoutingSignal = signal<boolean>(false);
    useRoutingTempSignal = signal<boolean>(false);
    useRoutingTemplateSignal = signal<boolean>(false);
    useWORoutingSignal = signal<boolean>(false);
    queryWOSignal = signal<boolean>(false);
    queryWOTemplateUsedSignal = signal<boolean>(false);
    dateModifiedRoutingSignal = signal<string>("");
    orderCloseValidationResultsListSignal = signal<string[]>([]);
    woCanCloseSignal = signal<string>("");

    // Getters for backward compatibility
    get workOrderData(): WorkOrderQueryResultMod { return this.workOrderDataSignal(); }
    set workOrderData(value: WorkOrderQueryResultMod) { this.workOrderDataSignal.set(value); }

    get partNumberMRUValues(): string[] { return this.partNumberMRUValuesSignal(); }
    set partNumberMRUValues(value: string[]) { this.partNumberMRUValuesSignal.set(value); }

    get customerNumberMRUValues(): string[] { return this.customerNumberMRUValuesSignal(); }
    set customerNumberMRUValues(value: string[]) { this.customerNumberMRUValuesSignal.set(value); }

    get workOrderMRUValues(): string[] { return this.workOrderMRUValuesSignal(); }
    set workOrderMRUValues(value: string[]) { this.workOrderMRUValuesSignal.set(value); }

    get isDataLoading(): boolean { return this.isDataLoadingSignal(); }
    set isDataLoading(value: boolean) { this.isDataLoadingSignal.set(value); }

    get pnChanged(): boolean { return this.pnChangedSignal(); }
    set pnChanged(value: boolean) { this.pnChangedSignal.set(value); }

    get isPnMessageFromSave(): boolean { return this.isPnMessageFromSaveSignal(); }
    set isPnMessageFromSave(value: boolean) { this.isPnMessageFromSaveSignal.set(value); }

    get skipPartValidation(): boolean { return this.skipPartValidationSignal(); }
    set skipPartValidation(value: boolean) { this.skipPartValidationSignal.set(value); }

    get duplicateWO(): boolean { return this.duplicateWOSignal(); }
    set duplicateWO(value: boolean) { this.duplicateWOSignal.set(value); }

    get isOrderQtyBlank(): boolean { return this.isOrderQtyBlankSignal(); }
    set isOrderQtyBlank(value: boolean) { this.isOrderQtyBlankSignal.set(value); }

    get skipSpecificRouting(): boolean { return this.skipSpecificRoutingSignal(); }
    set skipSpecificRouting(value: boolean) { this.skipSpecificRoutingSignal.set(value); }

    get mfgPlan(): WorkOrderManufacturingDTO { return this.mfgPlanSignal(); }
    set mfgPlan(value: WorkOrderManufacturingDTO) { this.mfgPlanSignal.set(value); }

    get fracasIdentifierList(): string[] { return this.fracasIdentifierListSignal(); }
    set fracasIdentifierList(value: string[]) { this.fracasIdentifierListSignal.set(value); }

    get gWarehouseList(): string[] { return this.gWarehouseListSignal(); }
    set gWarehouseList(value: string[]) { this.gWarehouseListSignal.set(value); }

    get typeList(): TypeList[] { return this.typeListSignal(); }
    set typeList(value: TypeList[]) { this.typeListSignal.set(value); }

    get specificRoutingInit(): boolean { return this.specificRoutingInitSignal(); }
    set specificRoutingInit(value: boolean) { this.specificRoutingInitSignal.set(value); }

    get opStepListGridData(): WoOpStepResultTextDTO[] { return this.opStepListGridDataSignal(); }
    set opStepListGridData(value: WoOpStepResultTextDTO[]) { this.opStepListGridDataSignal.set(value); }

    get viewOnlyState(): boolean { return this.viewOnlyStateSignal(); }
    set viewOnlyState(value: boolean) { this.viewOnlyStateSignal.set(value); }

    get woStatusReadOnly(): boolean { return this.woStatusReadOnlySignal(); }
    set woStatusReadOnly(value: boolean) { this.woStatusReadOnlySignal.set(value); }

    get useWorkOrderRouting(): boolean { return this.useWorkOrderRoutingSignal(); }
    set useWorkOrderRouting(value: boolean) { this.useWorkOrderRoutingSignal.set(value); }

    get useRoutingTemp(): boolean { return this.useRoutingTempSignal(); }
    set useRoutingTemp(value: boolean) { this.useRoutingTempSignal.set(value); }

    get useRoutingTemplate(): boolean { return this.useRoutingTemplateSignal(); }
    set useRoutingTemplate(value: boolean) { this.useRoutingTemplateSignal.set(value); }

    get useWORouting(): boolean { return this.useWORoutingSignal(); }
    set useWORouting(value: boolean) { this.useWORoutingSignal.set(value); }

    get queryWO(): boolean { return this.queryWOSignal(); }
    set queryWO(value: boolean) { this.queryWOSignal.set(value); }

    get queryWOTemplateUsed(): boolean { return this.queryWOTemplateUsedSignal(); }
    set queryWOTemplateUsed(value: boolean) { this.queryWOTemplateUsedSignal.set(value); }

    get dateModifiedRouting(): string { return this.dateModifiedRoutingSignal(); }
    set dateModifiedRouting(value: string) { this.dateModifiedRoutingSignal.set(value); }

    get orderCloseValidationResultsList(): string[] { return this.orderCloseValidationResultsListSignal(); }
    set orderCloseValidationResultsList(value: string[]) { this.orderCloseValidationResultsListSignal.set(value); }

    get woCanClose(): string { return this.woCanCloseSignal(); }
    set woCanClose(value: string) { this.woCanCloseSignal.set(value); }

    // Signal-based ViewChild
    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    workOrderFindFormComponent = viewChild<WorkOrderFindFormComponent>(WorkOrderFindFormComponent);

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormComponent = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);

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
        private readonly workOrderService: WorkOrderService,
        readonly domain: MdWorkOrderDomain,
        readonly tipSharedService: TipSharedService,
        readonly nonconformanceService: NonconformanceService,
        readonly router: Router,
        private readonly cdr: ChangeDetectorRef
    ) {
        super('workOrder', domain, tipSharedService, router);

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

    // Helper method for updating workOrderData properties
    onWorkOrderDataChange(property: string, value: any): void {
        this.workOrderDataSignal.update(d => {
            d[property] = value;
            return d;
        });
        this.dataChanged();
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor()
        this.subscribeToEventQueueService(this.domain, "WO_RECORD_CHANGED", () => {
            this.loadWorkOrder();
        })

        this.subscribeToEventQueueService(this.domain, "WORK_ORDER_SAVE", () => {
            this.saveRecord();
        })

        this.subscribeToEventQueueService(this.domain, "WORK_ORDER_CHANGED", () => {
            this.domain.newRecord = false;
            this.loadWorkOrder();
        })

        this.subscribeToEventQueueService(this.domain, "WORK_ORDER_CREATE", () => {
            this.loadWorkOrder();
        })
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {
      
        this.workOrderData = {};
        this.partNumberMRUValues = this.angularDataService.getMRUList('partNumberMRU');
        this.customerNumberMRUValues = this.angularDataService.getMRUList('customerNumberMRU');
        this.workOrderMRUValues = this.angularDataService.getMRUList('workOrderMRU');

        this.loadWorkOrder();
        let partNumTemp = document.getElementById("partNumber");
        if (partNumTemp) {
            partNumTemp.onchange = () => {
                if (!this.isDataLoading) {
                    this.pnChanged = true;
                    this.isPnMessageFromSave = false;
                    this.skipPartValidation = false;
                }
                this.dataChanged();
            };
        }
    }

    loadWorkOrder(): void {
        this.isDataLoading = true;
        if (this.domain.selectedListRow && !this.domain.newRecord) {
            this.workOrderData = lodash.cloneDeep(this.domain.selectedListRow);
        } else if (this.domain.newRecord) {
            this.domain.selectedListRow.planApprovalStatus = "APPROVED";
            this.workOrderData = {};
            this.workOrderData.whoModifiedRouting = this.userData.loginId;
            this.workOrderData.planApprovalStatus = "APPROVED";
            this.workOrderData.routeNumber = 1;
            let currentDate = dateToFrmtDateDetailedWithoutAmPm(new Date());
            this.workOrderData.dateModifiedRouting = currentDate;
        }
        this.getWoStepRelationData();
        this.loadDefaultData();
        this.convertDate();
        this.convertDates(this.workOrderData);
        this.checkViewOnlyState();
        this.duplicateWO = false;
        this.isOrderQtyBlank = false;
        this.skipSpecificRouting = true;
        this.isPnMessageFromSave = false;
        this.pnChanged = false;
        this.mfgPlan = null;
        if (this.domain.newRecord) {
            this.populateFields();
        }
        setTimeout(() => {
            this.isDataLoading = false;
        }, 600);
        this.getWorkOrderAssociatedPlan();
    }

    dataChanged(): void {
        if (!this.isDataLoading) {
            this.domain.recordEdited = true;
        }
    }

    loadDefaultData(): void {
        this.workOrderStatusList = [
            { "id": "REL", "name": this.lang().RELEASED },
            { "id": "WIP", "name": this.lang().STARTED },
            // { "id": "CLS", "name": this.lang().CANCELLED, "disabled": true },
            { "id": "CLS", "name": this.lang().CANCELLED },
            { "id": "CMP", "name": this.lang().COMPLETE }
        ];
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.workOrderService.getPreWOQueryData(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("getPreWOQueryData: ", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.okClick();
                })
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
                if (data.typeList) {
                    let tempList = [];
                    if (data.typeList.length && !this.workOrderData.workOrderType) {
                        this.workOrderData.workOrderType = data.typeList[0].workOrderType;
                    }
                    data.typeList.forEach( (item) => {
                        let obj: StatusType = {};
                        obj.id = item.workOrderType;
                        obj.name = item.workOrderType + (item.workOrderTypeDesc ? " - " + item.workOrderTypeDesc : "");
                        tempList.push(obj);
                    });
                    this.typeList = tempList.sort((a, b) => (a.name > b.name) ? 1 : -1);
                }
            }
        });
    }

    populateFields(): void {
        if (!this.workOrderData.workOrderStatus) {
            this.workOrderData.workOrderStatus = 'REL';
        }
    }

    completeWO(): void {
        this.orderCloseValidation(true);
    }

    saveRecord(): void {
        if (this.isManufacturingPlanRequired() && this.isNullOrEmpty(this.workOrderData.partRevision)) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('PARTREV_REQUIRED'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.setFieldFocus("partRevision");
            });
        } else if (this.isManufacturingPlanRequired() && this.isNullOrEmpty(this.workOrderData.routingRevision)) {  // TFS-2506375
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('ENTER_ROUTING_REVISION'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.setFieldFocus("routingRevision");  // TFS-2506375
            });
        } else if ((!this.workOrderData.orderQty && this.workOrderData.orderQty !== 0) || this.workOrderData.orderQty == 0) {
            let warningMessage = this.lang().ENTER_ORDER_QTY;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            this.okClick();
            })
            this.isOrderQtyBlank = true;
        } else if (this.workOrderData.orderQty < 0) {
            let warningMessage = this.lang().ENTER_POSITIVE_ORDER_QTY;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.okClick();
            })
            this.isOrderQtyBlank = true;
        } else if (!this.skipPartValidation && this.pnChanged && !this.isPnMessageFromSave) {
            this.isPnMessageFromSave = true;
            let warningMessage = this.lang().YES_NO_PART_NUMBER;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.partNumValidateYes();
                } else {
                    this.partNumValidateNo();
                }
            })
        } else {
            let params: SaveWorkOrderDataRequestDTO = {
                "businessUnit":         this.userData.businessUnit,
                "isNew":                this.domain.newRecord,
                "specificRoutingInit":  this.specificRoutingInit,
                "skipSpecificRouting":  this.skipSpecificRouting,
                "workOrderRecord":      this.convertDatesForServer(this.workOrderData), 
                "woOperationStepsList": this.opStepListGridData,
                "priority":             this.workOrderData.priority
            };
            if (this.domain.newRecord && this.workOrderData.workOrder) {
                this.angularDataService.addMRUEntry('workOrderMRU', this.workOrderData.workOrder);
            }
            if (this.workOrderData.partNumber) {
                this.angularDataService.addMRUEntry('partNumberMRU', this.workOrderData.partNumber);
            }
            if (this.workOrderData.customerId) {
                this.angularDataService.addMRUEntry('customerNumberMRU', this.workOrderData.customerId);
            }
            this.workOrderService.saveOrUpdateWorkOrderData(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info('woList: ', data);
                if (data.message) {
                    if (data.message == "DUPLICATE_WORK_ORDER") {
                        let warningMessage = this.lang().DUPLICATE_WORK_ORDER_EXISTS;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.okClick();
                        })
                        this.duplicateWO = true;
                    } else if (data.message == "WANT_TO_CREATE_WO_SPECIFIC_ROUTING_USING_ROUTE_CODE") {
                        let routeCode = data.routeCodeSn;
                        let warningMessage = this.lang().WANT_TO_CREATE_WO_SPECIFIC_ROUTING_USING_ROUTE_CODE;
                        warningMessage = warningMessage.replace("%1%", routeCode);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
                            if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.createSpecificRoutingYes();
                            } else {
                                this.createSpecificRoutingNo();
                            }
                        })
                        this.specificRoutingInit = false;
                        this.skipSpecificRouting = true;
                    } else if (data.message == "ROUTE_ASSOCIATED_WITH_ITEM_MASTER_NOT_FOUND") {
                        let routeCode = data.routeCodeSn;
                        let warningMessage = this.getVariMessage(data.message);
                        warningMessage = warningMessage.replace("%1%", routeCode);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.okClick();
                        })
                    } else {
                        let warningMessage = this.getVariMessage(data.message);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.okClick();
                        })
                    }
                } else {
                    if (data.workOrderManufacturingPlan && data.workOrderManufacturingPlan.message) {
                        let warningMessage = this.getVariMessage(data.workOrderManufacturingPlan.message);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.okClick();
                        })
                    }

                    let params1: WorkOrderRequestDTO = {
                        "businessUnit": this.userData.businessUnit,
                        "workOrder":    this.workOrderData.workOrder
                    };
                    this.workOrderService.getWorkOrder(params1).subscribe(data1 => {
                        if (data1.message) {
                            let warningMessage = this.lang()[data1.message] ? this.lang()[data1.message] : data1.message;
                            this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.okClick();
                            })
                        } else {
                            this.isDataLoading = true;
                            if (this.domain.selectedListRow == null) {
                                this.domain.selectedListRow = {};
                            }
                            if (data1.workOrder == null) {
                                data1.workOrder = {};
                            }
                            this.domain.selectedListRow = {
                                ...this.workOrderData,
                                ...data1.workOrder
                            };
                            if (this.domain.newRecord == true) {
                                this.domain.currentGridResults.push(lodash.cloneDeep(this.domain.selectedListRow));
                                this.domain.currentWoRecordIndex = (this.domain.currentGridResults.length - 1);
                            } else {
                                this.domain.currentGridResults[this.domain.currentWoRecordIndex] = lodash.cloneDeep(this.domain.selectedListRow);
                            }
                            this.domain.selectedListRow.priority = params.priority;
                            // Bug 2715533: sync the saved row into the list grid's page cache so it
                            // survives record navigation (super.convertDates restores the grid's
                            // Date-object format). Same post-save pattern as gtMaster/assetTransaction.
                            if (!this.domain.newRecord) {
                                const gridRow = lodash.cloneDeep(this.domain.selectedListRow);
                                super.convertDates(gridRow);
                                this.domain.updateSelectedHeaderRowData(gridRow);
                            }
                            this.workOrderData = lodash.cloneDeep(this.domain.selectedListRow);
                            this.convertDate();
                            this.convertDates(this.workOrderData);
                            this.opStepListGridData = data.woOperationStepsList;
                            this.domain.newRecord = false;
                            this.domain.recordEdited = false;
                            this.skipSpecificRouting = true;
                            this.specificRoutingInit = false;
                            this.checkViewOnlyState();
                            setTimeout(() => {
                                this.isDataLoading = false;
                            }, 600);
                        }
                    });
                }
            });
        }
    }

    convertDates( elem ): void {
        if ( elem.adddate ) {
            elem.adddate = dateToFrmtDateYyyyMmDd(new Date(elem.adddate));
        }
        if ( elem.jobdate ) {
            elem.jobdate = dateToFrmtDateYyyyMmDd(new Date(elem.jobdate));
        }
        if ( elem.schCompleteDate ) {
            elem.schCompleteDate = dateToFrmtDateYyyyMmDd(new Date(elem.schCompleteDate));
        }
        if ( elem.configEffDate ) {
            elem.configEffDate = dateToFrmtDateYyyyMmDd(new Date(elem.configEffDate));
        }
        if ( elem.dateModifiedRouting ) {
            elem.dateModifiedRouting = dateToFrmtDateYyyyMmDd(new Date(elem.dateModifiedRouting));
        }
        if ( elem.hostLastImportDate ) {
            elem.hostLastImportDate = new Date(elem.hostLastImportDate);
        }
    }

    checkViewOnlyState(): void {
        this.viewOnlyState = this.domain.screenIsViewOnly ||
            objectIsEmpty(this.workOrderData) ||
            (this.workOrderData.businessUnit &&
                this.workOrderData.businessUnit != this.userData.businessUnit) ||
            this.checkWorkOrderCancelled(this.workOrderData);

        this.woStatusReadOnly = this.domain.screenIsViewOnly ||
            objectIsEmpty(this.workOrderData) ||
            (this.workOrderData.businessUnit &&
                this.workOrderData.businessUnit != this.userData.businessUnit);

        if (!this.domain.active && !this.domain.newRecord) {
            this.viewOnlyState = true;
            this.woStatusReadOnly = true;
        }
        if (this.workOrderData.changeEventNum > 0 && this.workOrderData.planApprovalStatus != 'APPROVED') {
            this.viewOnlyState = true;
            this.woStatusReadOnly = true;
        }
    }

    checkWorkOrderCancelled(workOrder): boolean {
        return objectIsEmpty(workOrder) || workOrder.workOrderStatus == "CLS";
    }

    okClick(): void {

        if (this.duplicateWO) {
            this.setFieldFocus("workOrder");
        } else if (this.isOrderQtyBlank) {
            this.setFieldFocus("orderQty");
        }
    }

    setFieldFocus(fieldId: string): void {
       this.doFocus("#" + fieldId);
    }

    createSpecificRoutingYes(): void {
        this.skipSpecificRouting = false;
        this.saveRecord();
    }

    createSpecificRoutingNo(): void {
        this.skipSpecificRouting = true;
        this.saveRecord();
    }

    validateAndPopulatePartNumData(): void {
      setTimeout(() => {
        if (this.workOrderData.partNumber && this.workOrderData.partNumber != "") {
            this.workOrderData.partNumber = this.workOrderData.partNumber.toUpperCase();
            if (!this.skipPartValidation && this.pnChanged) {
                this.validatePartNumAndPopulateData();
            }
        } else {
            this.mfgPlan = null;
            this.clearPartAssociatedData();
        }
      }, 300)
    }

    useRoutingTmplt(): void {
        this.useWorkOrderRouting = false;
        this.useRoutingTemp = true;
        let warningMessage = this.lang().ROUTING_ALREADY_EXISTS;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
            if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.createRoutingYes();
            } else {
                this.createRoutingNo();
            }
        })
    }

    useWorkOrderRoutingTmplt(): void {
        this.useRoutingTemplate = false;
        this.useWORouting = true;
        let warningMessage = this.lang().ROUTING_ALREADY_EXISTS;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
            if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.createRoutingYes();
            } else {
                this.createRoutingNo();
            }
        })
    }

    createRoutingYes(): void {
        if (this.useRoutingTemp) {
            this.openRouteCode();
            this.useRoutingTemp = false;
        } else if (this.useWORouting) {
            this.queryWorkOrderRouting();
            this.useWORouting = false;
        }
    }

    createRoutingNo(): void {
       
        this.useRoutingTemp = false;
        this.useWORouting = false;
    }

    populatePartData(pn): void {
        // TODO: Fix hlog usage - $log.info("populatePartData: ", pn);
        this.workOrderData.partRevision = pn.partRevision;
        if ( pn.snPattern ) {
            this.workOrderData.snPattern = pn.snPattern;
        }
        this.workOrderData.partStdCost = pn.partStdCost;
        this.workOrderData.planner = pn.partPlanner;
        this.workOrderData.productGroup = pn.prodGroup;
        this.workOrderData.productSubgroup = pn.productSubgroup;
        this.workOrderData.routeCodeSn = pn.routeCodeSn;
        if (pn.fracasIdentifier) {
            this.workOrderData.fracasIdentifier = pn.fracasIdentifier;
        }
        this.skipPartValidation = true;
        this.specificRoutingInit = true;
        this.workOrderData.manufacturingPlanRequired = lodash.get(pn, 'manufacturingPlanRequired', 'F');
        this.getWorkOrderAssociatedPlan();
    }

    validatePartNumAndPopulateData(): void {
        let params: validatePartNumAndPopulateRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "partNumber":   this.workOrderData.partNumber ? this.workOrderData.partNumber.toUpperCase() : "",
            "workOrder":    this.workOrderData.workOrder ? this.workOrderData.workOrder.toUpperCase() : ""
        };
        this.workOrderService.validatePartNumAndPopulateData(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('partValidateAndData: ', data);
            if (data.message) {
                let warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.okClick();
                })
            } else {
                if (data.isValid == false) {
                    let warningMessage = this.lang().YES_NO_PART_NUMBER;
                    this.skipPartValidation = false;
                    this.mfgPlan = null;
                    // this. validPnQuestionAsked = true;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then((response) => {
                        if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.partNumValidateYes();
                        } else {
                            this.partNumValidateNo();
                        }
                    })
                } else {
                    this.populatePartData(data);
                }
            }
        });
    }

    clearPartAssociatedData(): void {
        this.workOrderData.partRevision = "";
        this.workOrderData.snPattern = "";
        this.workOrderData.partStdCost = null;
        this.workOrderData.planner = "";
        this.workOrderData.productGroup = "";
        this.workOrderData.productSubgroup = "";
        this.workOrderData.fracasIdentifier = "";
        this.specificRoutingInit = false;
    }

    partNumValidateYes(): void {
        this.skipPartValidation = true;
        if (this.isPnMessageFromSave) {
            this.saveRecord();
        }
    }

    partNumValidateNo(): void {
        this.skipPartValidation = false;
        this.doFocus("#partNumber");
    }

    //Start Find Forms
    queryWorkOrder(): void {
       
        this.queryWO = true;
        this.workOrderFindForm.loadComponent().
        then(element => element.showFindForm());
    }

    queryWorkOrderTemplateUsed(): void {

        this.queryWO = false;
        this.queryWOTemplateUsed = true;
        this.workOrderFindForm.loadComponent().
        then(element => element.showFindForm());
    }

    queryWorkOrderRouting(): void {
      
        this.queryWO = false;
        this.queryWOTemplateUsed = false;
        this.workOrderFindForm.loadComponent().
        then(element => element.showFindForm());
    }

    selectWorkOrderFind(row: WorkOrderFindFormEvent): void {
        let data = row;
        if (this.queryWO) {
            this.domain.currentWorkOrderData.workOrder = data.workOrder;
        } else if (this.queryWOTemplateUsed) {
            this.domain.currentWorkOrderData.workOrderTemplateUsed = data.workOrder;  // TFS-2506375: Renamed from woRoutingTemplate
        } else {
            if (data.workOrder) {
                let params: WorkOrderRequestDTO = {
                    "workOrder":    data.workOrder,
                    "businessUnit": this.userData.businessUnit
                };
                this.workOrderService.getWorkOrder(params).subscribe(data => {
                    if (data.message) {
                        let warningMessage = this.getVariMessage(data.message);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.okClick();
                        })
                    } else if (data.workOrder) {
                        let woData = data.workOrder;
                        this.domain.currentWorkOrderData.workOrderTemplateUsed = woData.workOrder;  // TFS-2506375: Renamed from woRoutingTemplate
                        let warningMessage = this.lang().OPERATION_STEP_APPLIED_WO;
                        warningMessage = warningMessage.replace("%1%", woData.workOrder);
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.okClick();
                        })
                        this.workOrderData.workOrderTemplateUsed = woData.workOrder;  // TFS-2506375: Renamed from woRoutingTemplate
                        this.workOrderData.woRoutingTemplateRev = woData.auditTrailRevision;
                        this.workOrderData.templateRoutingSeqIdUsed = null;
                        this.workOrderData.templateRouteCodeUsed = "";
                        this.workOrderData.templateRouteRevUsed = null;
                        this.workOrderData.templateRouteNumberUsed = null;
                        this.workOrderData.routingRevision = woData.routingRevision || "";  // TFS-2506375: Auto-populate Routing Revision from Work Order if exists
                        this.workOrderData.planNumber = woData.planNumber;  // TFS-2506375: Auto-populate Plan Number from Work Order
                        this.workOrderData.planRevision = woData.planRevision;  // TFS-2506375: Auto-populate Plan Revision from Work Order
                        // Bug 2715533: the assignments above mutate the signal's object in place, which
                        // leaves its reference unchanged and never notifies the OnPush view. Re-set the
                        // signal with a new reference so the routing fields render immediately.
                        this.workOrderDataSignal.set({ ...this.workOrderData });
                        this.skipSpecificRouting = false;
                        this.domain.recordEdited = true;
                        this.getWorkOrderAssociatedPlan();
                    }
                });
            }
        }
    }

    insertPartNumber(): void {

        this.partNumberFindForm.loadComponent().then(
            (element) => {
                element.showFindForm();
            }
        )
    }

    partNumberFindFormGridClickOK(data: PartNumberFindFormEvent): void {
        this.workOrderData.partNumber = data[0].partNumber;
        this.populatePartData(data[0]);
        this.dataChanged();
        // this.validateAndPopulatePartNumData();
    }

    queryProductGroup(): void {
        this.productGroupFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    productGroupFindFormGridClickOK(data: ProductGroupFindFormEvent): void {
        this.workOrderData.productGroup = data[0].productGroup;
        this.dataChanged();
    }

    openProductSubGroupFindForm(): void {
    
        this.productSubGroupFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    productSubGroupFindFormGridClickOK(data: ProductSubGroupFindFormEvent): void {
        this.workOrderData.productSubgroup = data[0].productSubgroup;
        this.dataChanged();
    }

    openCustomerFindForm(): void {
  
        this.customerFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    customerFindFormGridClickOK(data: CustomerFindFormEvent): void {
        this.workOrderData.customerId = data[0].customer;
        this.dataChanged();
    }

    openRouteCode(): void {

        this.routeCodeFindForm.loadComponent().then(element => {
            element.showFindForm();
        }) 
    }

    routeCodeFindFormGridClickOK(rows: RouteCodeFindFormEvent): void {
        let request: NonconformanceGetRequestDTO = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "workOrder":      this.workOrderData.workOrder,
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
                    this.tipSharedService.messageDialogBoxService.show(this.lang().NC_RECORDS_ASSOCIATED_SO_ROUTE_CODE_CANNOT_BE_CHANGED, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let routeCodeRowData = rows[0];
                    let warningMessage = this.lang().ROUTING_TEMPLATE_APPLIED_WO;
                    warningMessage = warningMessage.replace("%1%", routeCodeRowData.routeCode);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.okClick();
                    })
                    this.workOrderData.templateRouteCodeUsed = routeCodeRowData.routeCode;
                    this.workOrderData.templateRouteRevUsed = routeCodeRowData.auditTrailRevision;// May be it's a counter.
                    this.workOrderData.templateRouteNumberUsed = routeCodeRowData.routeNumber;
                    this.workOrderData.templateRoutingSeqIdUsed = routeCodeRowData.routingSequenceId;
                     this.workOrderData.routingRevision = routeCodeRowData.routingRevision;  // TFS-2506375 Obtain Routing Revision from Route Code
                    this.workOrderData.planNumber = routeCodeRowData.planNumber;
                    this.workOrderData.planRevision = routeCodeRowData.planRevision;
                    this.workOrderData.workOrderTemplateUsed = "";  // TFS-2506375: Renamed from woRoutingTemplate
                    this.workOrderData.woRoutingTemplateRev = null;
                    // Bug 2715533: the assignments above mutate the signal's object in place, which
                    // leaves its reference unchanged and never notifies the OnPush view. Re-set the
                    // signal with a new reference so 'Template Route Code Used' renders immediately.
                    this.workOrderDataSignal.set({ ...this.workOrderData });
                    this.skipSpecificRouting = false;
                    this.domain.recordEdited = true;
                    this.dataChanged();
                    this.getWorkOrderAssociatedPlan();
                }
            });  
    }

    // End Find Form

    convertDate(): void {
        this.dateModifiedRouting = dateToFrmtDateDetailed(this.workOrderData.dateModifiedRouting);
    }

    drilldownSupervisor(): void {
        this.viewInfoDrilldown(this.workOrderData.workSupervisor, this.lang().WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.SUPERVISOR);
    }

    drilldownPlanner(): void {
        this.viewInfoDrilldown(this.workOrderData.planner, this.lang().PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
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

    getWoStepRelationData(): void {
        this.opStepListGridData = [];
        if (this.domain.selectedListRow && this.domain.selectedListRow.workOrder) {
            let params: WoOpStepRelRequestDTO = {
                "workOrder":    this.domain.selectedListRow.workOrder,
                "auditTrailRevision":     this.domain.selectedListRow.auditTrailRevision,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            this.workOrderService.getWoOpStepRel(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('operationList: ', data);
                    if (data.message) {
                        let warningMessage = data.message;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.okClick();
                        })
                    } else {
                        this.opStepListGridData = data.woOpStepList;
                    }
                });
        }
    }

    orderCloseValidation(completeWorkOrder?: boolean): void {
        let params: WorkOrderCompleteRequest = {
            "orderNum":     this.domain.selectedListRow.workOrder,
            "businessUnit": this.domain.selectedListRow.businessUnit
        };

        this.workOrderService.woCloseValidation(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('operationList: ', data);
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.okClick();
                    })
                } else {
                    this.orderCloseValidationResultsList = data.results;
                    this.woCanClose = data.canClose;

                    if (this.woCanClose == "N" &&  this.orderCloseValidationResultsList.length > 0) {
                        let message;
                        let finalMessage = "";
                        for (let i = 0; i < this.orderCloseValidationResultsList.length; i++) {
                            message = this.orderCloseValidationResultsList[i];
                            finalMessage = finalMessage + "\n" + message;
                        }
                        let warningMessage = finalMessage;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.okClick();
                        })
                    } else if (completeWorkOrder && this.woCanClose != "N") {
                        this.workOrderData.workOrderStatus = "CMP";
                        this.saveRecord();
                    } else if (!completeWorkOrder && this.woCanClose == "Y") {
                        let warningMessage = this.lang().WORK_ORDER_CAN_BE_CLOSED;
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.okClick();
                        })
                    }
                }
            });
    }

    openLoginIdFindForm(): void {    
       this.loginIdFindForm.loadComponent().
        then(element => element.showFindForm());
    }

    loginIdFindFormGridClickOK(selectedRows: LoginIdFindFormEvent): void {
        if (selectedRows && selectedRows[0] && selectedRows[0].loginId) {
            this.workOrderData.workSupervisor = selectedRows[0].loginId;
            this.dataChanged();
        }
    }

    isManufacturingPlanRequired(): boolean {
        return lodash.get(this, 'workOrderData.manufacturingPlanRequired', 'F') === 'T';
    }

    enableRoutingTemplateAndWoRoutingBtn(): boolean {
        return (
            (this.workOrderData.workOrder && !this.isManufacturingPlanRequired()) ||
            (this.isManufacturingPlanRequired() && this.mfgPlan && this.mfgPlan.planApprovalStatus === 'APPROVED') ||
            (this.isManufacturingPlanRequired() && this.mfgPlan && this.mfgPlan.planApprovalStatus !== 'APPROVED' && this.mfgPlan.priorPlanOnHold !== 'T')
        );
    }

    disableRoutingTemplateAndWoRoutingBtn(): boolean {
        return (
            this.viewOnlyState ||
            this.domain.newRecord ||
            !this.workOrderData.workOrder ||
            (this.isManufacturingPlanRequired() && this.mfgPlan && this.mfgPlan.planApprovalStatus !== 'APPROVED' && this.mfgPlan.priorPlanOnHold === 'T') ||
            !this.enableRoutingTemplateAndWoRoutingBtn()
        );
    }

    getWorkOrderAssociatedPlan(): void {

        if (this.domain.newRecord || isNullOrEmpty(this.workOrderData.partNumber)) {
            return;
        }

        let params: WorkOrderAssociatedPlanRequestDTO = {
            "partNumber":   this.workOrderData.partNumber,
            "partRevision": this.workOrderData.partRevision,
            "alternate":    this.workOrderData.alternate,
            "routingRevision":  this.workOrderData.routingRevision,  // TFS-2506375: Renamed from mrpRouteRev
            "routeNumber":  lodash.get(this, "workOrderData.routeNumber", 1),
            "businessUnit": this.userData.businessUnit
        };
        this.workOrderService.getWorkOrderAssociatedPlan(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.mfgPlan = data.mfgPlan;
            }
        });
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
}

type TypeList = {
    id?: number,
    name?: string
}

type StatusType = {
    id?: string,
    name?: string,
    disabled?: boolean
}
