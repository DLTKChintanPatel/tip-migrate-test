'use strict';
import {Component, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {InternalCustSerialNumRelDomain} from "../internalCustSerialNumRel.domain";
import {InternalCustSerialNumRelQueryService} from "./internalCustSerialNumRelQuery.service";
import {TipSharedService} from "../../../../../sharedTools/tipSharedService.service";
import {InternalCustSerialNumRelQueryRequestDTO} from "src/sm_client/app/common/dataservice/dto/internalCustSerialNumRelQueryRequestDTO.model";
import {LazyLoadedChildHelper} from "../../../../../sharedTools/LazyLoadedChildHelper";
import {OperationFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
import {PartNumberFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {WorkOrderFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import {ModelNumberFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/modelNumberFindForm/modelNumberFindForm.component";
import {LocationFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import {SerialAssignFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/serialAssignFindForm/serialAssignFindForm.component";
import {ProjectFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import {ContractFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import {CustomerFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import {dateToFrmtDate} from "../../../../../utils/dateUtils";
import {InternalCustSerialNumRelCommonController} from "../internalCustSerialNumRelCommonController";
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { TipTrimSpaceDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.directive';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';
@Component({
    selector: 'internal-cust-serial-num-rel-query',
    templateUrl: './internalCustSerialNumRelQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldComponent,
        TipTrimSpaceDirective,
        CapitalizeDirective,
        ValidateNumber,
        FormsModule,
        PartNumberFindFormComponent,
        OperationFindFormComponent,
        WorkOrderFindFormComponent,
        ModelNumberFindFormComponent,
        LocationFindFormComponent,
        SerialAssignFindFormComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        CustomerFindFormComponent
    ]
})
export class InternalCustSerialNumRelQuery extends InternalCustSerialNumRelCommonController implements OnInit, OnDestroy {
    internalCustSerialNumRelQueryService: InternalCustSerialNumRelQueryService;
    domain: InternalCustSerialNumRelDomain;
    findFormLoaded: any;
    fromModule: string;
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    findFormParams: any = {};
    customerNumberMRUValues:string[];
    workOrderMRUValues: string [];
    partNumberMRUValues: string[];
    @ViewChild(PartNumberFindFormComponent) set PartNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    operationCodeFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set OperationCodeFindFormInit(e: OperationFindFormComponent) {
        this.operationCodeFindForm.componentSetter(e);
    }
    WorkOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set WorkOrderFindFormInit(e: WorkOrderFindFormComponent) {
        this.WorkOrderFindForm.componentSetter(e);
    }

    LocationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set LocationFindFormInit(e: LocationFindFormComponent) {
        this.LocationFindForm.componentSetter(e);
    }

    SerialAssignFindForm = new LazyLoadedChildHelper<SerialAssignFindFormComponent>();
    @ViewChild(SerialAssignFindFormComponent) set SerialAssignFindFormInit(e: SerialAssignFindFormComponent) {
        this.SerialAssignFindForm.componentSetter(e);
    }

    ModelNumberFindForm = new LazyLoadedChildHelper<ModelNumberFindFormComponent>();
    @ViewChild(ModelNumberFindFormComponent) set ModelNumberFindFormInit(e: ModelNumberFindFormComponent) {
        this.ModelNumberFindForm.componentSetter(e);
    }

    ProjectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set ProjectFindFormInit(e: ProjectFindFormComponent) {
        this.ProjectFindForm.componentSetter(e);
    }

    ContractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set ContractFindFormInit(e: ContractFindFormComponent) {
        this.ContractFindForm.componentSetter(e);
    }
    CustomerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(e: CustomerFindFormComponent) {
        this.CustomerFindForm.componentSetter(e);
    }

    constructor(internalCustSerialNumRelQueryService: InternalCustSerialNumRelQueryService, internalcustserialnumreldomain: InternalCustSerialNumRelDomain, public tipSharedService: TipSharedService, router: Router) {
        super('internalCustSerialNumRelQuery', internalcustserialnumreldomain, tipSharedService, router );

        this.domain = internalcustserialnumreldomain;
        this.internalCustSerialNumRelQueryService = internalCustSerialNumRelQueryService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.setCurrentGridResults(this.domain.internalCustSerialNumRelGridData);
        this.domain.accessType = this.userData?.menuAccessMap?.SNfrmSNInternal5?.accessType;
        this.fromModule = "SN";
        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        this.findFormLoaded = {};
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes('internalcustserialnumrel')) {
            this.initializeVariables();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initializeVariables() {
        this.domain.queryObject.operator = "";
        this.domain.queryObject.internalSerialNumber = "";
        this.domain.queryObject.assignRevision = "";
        this.domain.queryObject.partNumber = "";
        this.domain.queryObject.endUsePartModelNumber = "";
        this.domain.queryObject.workOrder = "";
        this.domain.queryObject.customerSerialNumber = "";
        this.domain.queryObject.salesOrderNumber = "";
        this.domain.queryObject.dateOfOperationFrom = null;
        this.domain.queryObject.dateOfOperationTo = null;
        this.domain.queryObject.assetIdentifier = "";
        this.domain.queryObject.assetNumber = "";
        this.domain.queryObject.project = "";
        this.domain.queryObject.contract = "";
        this.domain.queryObject.contractLine = null;
        this.domain.queryObject.customer = "";
        this.domain.queryObject.lastOperation = "";
        this.domain.queryObject.locationCode = "";
    }

    performQuery() {
        if (this.domain.queryObject.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.queryObject.workOrder);
        }
        if (this.domain.queryObject.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryObject.partNumber);
        }
        if (this.domain.queryObject.customer) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.queryObject.customer);
         }
        let params: InternalCustSerialNumRelQueryRequestDTO = {
            "businessUnit":          this.userData.businessUnit,
            "operator":              this.domain.queryObject.operator,
            "internalSerialNumber":  this.domain.queryObject.internalSerialNumber,
            "assignRevision":        this.domain.queryObject.assignRevision,
            "partNumber":            this.domain.queryObject.partNumber,
            "endUsePartModelNumber": this.domain.queryObject.endUsePartModelNumber,
            "workOrder":             this.domain.queryObject.workOrder,
            "customerSerialNumber":  this.domain.queryObject.customerSerialNumber,
            "salesOrderNumber":      this.domain.queryObject.salesOrderNumber,
            "assetIdentifier":       this.domain.queryObject.assetIdentifier,
            "assetNumber":           this.domain.queryObject.assetNumber,
            "project":               this.domain.queryObject.project,
            "contract":              this.domain.queryObject.contract,
            "contractLine":          this.domain.queryObject.contractLine,
            "customer":              this.domain.queryObject.customer,
            "lastOperation":         this.domain.queryObject.lastOperation,
            "locationCode":          this.domain.queryObject.locationCode,
            "dateOfOperationFrom":   this.domain.queryObject.dateOfOperationFrom ? dateToFrmtDate(this.domain.queryObject.dateOfOperationFrom) : this.domain.queryObject.dateOfOperationFrom,
            "dateOfOperationTo":     this.domain.queryObject.dateOfOperationTo ? dateToFrmtDate(this.domain.queryObject.dateOfOperationTo) : this.domain.queryObject.dateOfOperationTo,
        };
        this.internalCustSerialNumRelQueryService.getInternalCustSerialNumRelQueryResultList(params).subscribe(data =>{
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.warningMessage = data.message;
                this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clear();
                this.domain.internalCustSerialNumRelGridData = data.internalCustSnRelList || [];
                this.navigate(['/app/internalcustserialnumrel/internalcustserialnumrellist'], {});
            }
        });
    }

    clearScreen() {
        this.initializeVariables();
    }

    openPartNumberFindFormModal() {
        this.findFormLoaded.tipPartNumberFindForm = true;
        this.partNumberFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    partNumberFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.partNumber = selectedRows[0].partNumber;
        }
    }

    openModelNumberFindFormModal() {
        this.findFormLoaded.tipModelNumberFindForm = true;
        this.ModelNumberFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    modelNumberFindFormGridClickOK(selectedListRow) {
        if (selectedListRow) {
            this.domain.queryObject.endUsePartModelNumber = selectedListRow[0].modelNumber;
        }
    }

    openWorkOrderFindFormModal() {
        this.findFormLoaded.tipWorkOrderFindForm = true;
        this.WorkOrderFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            })
    }

    selectWorkOrderFind(selectedListRow) {
        if (selectedListRow) {
            this.domain.queryObject.workOrder = selectedListRow.workOrder;
        }
    }

    openOperationFindFormModal() {
        this.findFormParams.internalCustSerialNumRelQuery = 'T';
        this.findFormParams.unsetAll = true;
        this.findFormLoaded.tipOperationFindForm = true;
        this.operationCodeFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    selectOperationFind(selectedListRows) {
        if (selectedListRows && selectedListRows.length > 0) {
            this.domain.queryObject.lastOperation = selectedListRows[0].operationCode;
        }
    }

    openLocationFindFormModal() {
        this.findFormLoaded.tipLocationFindForm = true;
        this.LocationFindForm.loadComponent()
            .then(element => {
                element.showFindForm({ "moduleType": "SN" },false);
            });
    }

    locationFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.locationCode = selectedRows[0].locateCode;
        }
    }

    openSerialAssignFindFormModal() {
        this.findFormLoaded.tipSerialAssignFindForm = true;
        this.SerialAssignFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    serialAssignFindFormGridClickOK(selectedListRow) {
        if (selectedListRow) {
            this.domain.queryObject.internalSerialNumber = selectedListRow[0].serialnum;
        }
    }

    openProjectFindFormModal() {
        this.findFormLoaded.tipProjectFindForm = true;
        this.ProjectFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    projectFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.project = selectedRows[0].project;
            this.domain.queryObject.contract = selectedRows[0].contract;
            this.domain.queryObject.priorityRating = selectedRows[0].priorityRating;
        }
    }

    openContractFindFormModal() {
        this.findFormLoaded.tipContractFindForm = true;
        this.ContractFindForm.loadComponent()
            .then(element => {
                element.showFindForm(false);
            });
    }

    contractFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.contract = selectedRows[0].contract;
        }
    }

    openCustomerFindFormModal() {
        this.findFormLoaded.tipCustomerFindForm = true;
        this.CustomerFindForm.loadComponent()
            .then(element => {
                element.showFindForm();
            });
    }

    customerFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.customer = selectedRows[0].customer;
        }
    }

}

