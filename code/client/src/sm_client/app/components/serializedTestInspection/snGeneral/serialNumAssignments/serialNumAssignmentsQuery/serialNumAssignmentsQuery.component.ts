import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { SerialNumAssignmentsQueryService } from "./serialNumAssignmentsQuery.service";
import { SerialNumAssignmentsDomain } from "../serialNumAssignments.domain";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { OperationFindFormComponent, OperationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
import { LocationFindFormComponent, LocationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import { CustomerFindFormComponent, CustomerFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component";
import { ModelNumberFindFormComponent, ModelNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/modelNumberFindForm/modelNumberFindForm.component";
import { SerialAssignFindFormComponent, SerialAssignFindFormEventType } from "src/sm_client/app/components/common/findFormAngular/serialAssignFindForm/serialAssignFindForm.component";
import { PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { WorkOrderRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model';
import { FindFormProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model';
import { SerialNumAssignmentsCommonController } from '../serialNumAssignmentsCommon.controller';
import { SerialNumAssignmentsService } from '../serialNumAssignments.service';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'serial-num-assignments-query',
    templateUrl: './serialNumAssignmentsQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        LoginIdFindFormComponent,
        OperationFindFormComponent,
        LocationFindFormComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        CustomerFindFormComponent,
        ModelNumberFindFormComponent,
        SerialAssignFindFormComponent,
        TipAttributeDirectivesModule
    ]
})
export class SerialNumAssignmentsQuery extends SerialNumAssignmentsCommonController implements OnInit, OnDestroy {
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    customerNumberMRUValues: string[];
    operationFindFormParams: {[key: string]: any;};
    
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(element);
    }
    projectFindForm = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindForm.componentSetter(element);
    }
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindForm.componentSetter(element);
    }
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(element);
    }
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(element);
    }
    modelNumberFindForm = new LazyLoadedChildHelper<ModelNumberFindFormComponent>();
    @ViewChild(ModelNumberFindFormComponent) set modelNumberFindFormInit(element: ModelNumberFindFormComponent) {
        this.modelNumberFindForm.componentSetter(element);
    }
    serialAssignFindForm = new LazyLoadedChildHelper<SerialAssignFindFormComponent>();
    @ViewChild(SerialAssignFindFormComponent) set serialAssignFindFormInit(element: SerialAssignFindFormComponent) {
        this.serialAssignFindForm.componentSetter(element);
    }

    constructor(serialNumAssignmentsService: SerialNumAssignmentsService, private serialNumAssignmentsQueryService: SerialNumAssignmentsQueryService, serialNumAssignmentsDomain: SerialNumAssignmentsDomain, tipSharedService: TipSharedService, router: Router) {
            super("serialNumAssignmentsQuery", serialNumAssignmentsService, serialNumAssignmentsDomain, tipSharedService, router);

    }

    ngOnInit(): void {
        super.onInit();
        if (this.tipSharedService.navigationService.getCurrentParams() && this.tipSharedService.navigationService.getCurrentParams().accessType) {
            this.domain.accessType = this.tipSharedService.navigationService.getCurrentParams().accessType;
        }
        this.userData = this.angularDataService.getUser().getUserData();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
        });

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes('serialnumassignments')) {
            this.initializeVariables();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initializeVariables(): void {
        this.domain.queryObject.operator = "";
        this.domain.queryObject.internalSerialNumber = "";
        this.domain.queryObject.assignRevision = "";
        this.domain.queryObject.partNumber = "";
        this.domain.queryObject.endUsePartModelNumber = "";
        this.domain.queryObject.workOrder = "";
        this.domain.queryObject.customerSerialNumber = "";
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
        this.domain.queryObject.stepOrder = null;
        this.domain.queryObject.subStepOrder = null;
        this.domain.queryObject.itemTypeE = "F";
        this.domain.queryObject.itemTypeM = "F";
        this.domain.queryObject.itemTypeP = "F";
    }

    performQuery(): void {
        if (this.domain.queryObject.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.domain.queryObject.workOrder);
        }
        if (this.domain.queryObject.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.domain.queryObject.partNumber);
        }
        if (this.domain.queryObject.customer) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.domain.queryObject.customer);
        }
        let params = {
            "businessUnit":          this.userData.businessUnit,
            "operator":              this.domain.queryObject.operator,
            "internalSerialNumber":  this.domain.queryObject.internalSerialNumber,
            "assignRevision":        this.domain.queryObject.assignRevision,
            "partNumber":            this.domain.queryObject.partNumber,
            "endUsePartModelNumber": this.domain.queryObject.endUsePartModelNumber,
            "workOrder":             this.domain.queryObject.workOrder,
            "customerSerialNumber":  this.domain.queryObject.customerSerialNumber,
            "assetIdentifier":       this.domain.queryObject.assetIdentifier,
            "assetNumber":           this.domain.queryObject.assetNumber,
            "project":               this.domain.queryObject.project,
            "contract":              this.domain.queryObject.contract,
            "contractLine":          this.domain.queryObject.contractLine,
            "customer":              this.domain.queryObject.customer,
            "lastOperation":         this.domain.queryObject.lastOperation,
            "locationCode":          this.domain.queryObject.locationCode,
            "stepOrder":             this.domain.queryObject.stepOrder,
            "subStepOrder":          this.domain.queryObject.subStepOrder,
            "dateOfOperationFrom":   this.domain.queryObject.dateOfOperationFrom ? dateToFrmtDate(this.domain.queryObject.dateOfOperationFrom) : this.domain.queryObject.dateOfOperationFrom,
            "dateOfOperationTo":     this.domain.queryObject.dateOfOperationTo ? dateToFrmtDate(this.domain.queryObject.dateOfOperationTo) : this.domain.queryObject.dateOfOperationTo,
            "itemTypeE":             this.domain.queryObject.itemTypeE,
            "itemTypeM":             this.domain.queryObject.itemTypeM,
            "itemTypeP":             this.domain.queryObject.itemTypeP,
        };
        this.serialNumAssignmentsQueryService.getSerialNumberAssignmentsQueryResult(params).subscribe(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clearRecords();
                this.domain.serialNumAssignmentsGridData = data.serialNumberAssignmentList || [];
                this.domain.currentSerialNumAssignmentsRecordIndex = -1;
                for (let serialAssign of this.domain.serialNumAssignmentsGridData) {
                    serialAssign.opdatetime = frmtDateToDate(serialAssign.opdatetime);
                }
                this.navigate(['/app/serialnumassignments/serialnumassignmentslist'], {});
            }
        });
    }

    clearScreen(): void {
        this.initializeVariables();
    }

    openPartNumberFindFormModal(): void {
        this.domain.partNumberFindFormGridClickOK = this.partNumberFindFormGridClickOK.bind(this);
        this.domain.partNumberFindForm.loadComponent().then(element => element.showFindForm());
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.partNumber = selectedRows[0].partNumber;
        }
    }

    openModelNumberFindFormModal(): void {
        this.modelNumberFindForm.loadComponent().then(element => element.showFindForm());
    }

    modelNumberFindFormGridClickOK(selectedListRow: ModelNumberFindFormEvent): void {
        if (selectedListRow) {
            this.domain.queryObject.endUsePartModelNumber = selectedListRow[0].modelNumber;
        }
    }

    openWorkOrderFindFormModal(): void {
        this.domain.selectWorkOrderFind = this.selectWorkOrderFind.bind(this);
        this.domain.workOrderFindForm.loadComponent().then(element => element.showFindForm());
    }

    selectWorkOrderFind(selectedListRow: WorkOrderFindFormEvent): void {
        if (selectedListRow) {
            this.domain.queryObject.workOrder = selectedListRow.workOrder;
            this.populateWorkOrderFields();
        }
    }

    populateWorkOrderFields(): void {
        let params: WorkOrderRequestDTO = {
            "workOrder":    this.domain.queryObject.workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.serialNumAssignmentsQueryService.getWorkOrder(params).subscribe(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.workOrder) {
                    this.domain.queryObject.partNumber = data.workOrder.partNumber;
                    this.domain.queryObject.contract = data.workOrder.contract;
                    this.domain.queryObject.project = data.workOrder.project;
                }
            }
        });
    }

    openOperationFindFormModal(): void {
        this.operationFindFormParams = {
            "appliesTo": []
        };
        this.operationFindForm.loadComponent().then(element => element.showFindForm());
    }

    selectOperationFind(selectedListRows: OperationFindFormEvent): void {
        if (selectedListRows && selectedListRows.length > 0) {
            this.domain.queryObject.lastOperation = selectedListRows[0].operationCode;
        }
    }

    openLocationFindFormModal(): void {
        this.locationFindForm.loadComponent().then(element => element.showFindForm());
    }

    locationFindFormGridClickOK(selectedRows: LocationFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.locationCode = selectedRows[0].locateCode;
        }
    }

    openSerialAssignFindFormModal(): void {
        this.serialAssignFindForm.loadComponent().then(element => element.showFindForm());
    }

    serialAssignFindFormGridClickOK(selectedListRow: SerialAssignFindFormEventType): void {
        if (selectedListRow) {
            this.domain.queryObject.internalSerialNumber = selectedListRow[0].serialnum;
        }
    }

    openProjectFindFormModal(): void {
        this.projectFindForm.loadComponent().then(element => element.showFindForm());
    }

    projectFindFormGridClickOK(selectedRows: ProjectFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.project = selectedRows[0].project;
            this.domain.queryObject.contract = selectedRows[0].contract;
            this.domain.queryObject.priorityRating = selectedRows[0].priorityRating;
        }
    }

    populateContract(): void {
        let params: FindFormProjectListRequestDTO = {
            "project":      this.domain.queryObject.project,
            "businessUnit": this.userData.businessUnit,
        };
        this.angularDataService.getProjectList(params).subscribe(data =>{
            if (!data.message && data.projectList && data.projectList.length > 0) {
                this.domain.queryObject.contract = data.projectList[0].contract;
            }
        });
    }

    openContractFindFormModal(): void {
        this.contractFindForm.loadComponent().then(element => element.showFindForm());
    }

    contractFindFormGridClickOK(selectedRows: ContractFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.contract = selectedRows[0].contract;
            this.domain.queryObject.project = selectedRows[0].project;
        }
    }

    openCustomerFindFormModal(): void {
        this.customerFindForm.loadComponent().then(element => element.showFindForm());
    }

    customerFindFormGridClickOK(selectedRows: CustomerFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.customer = selectedRows[0].customer;
        }
    }

    openLoginIdFindFormModal(): void {
        this.loginIdFindForm.loadComponent().then(element => element.showFindForm());
    }

    loginIdFindFormGridClickOK(selectedRowData: LoginIdFindFormEvent): void {
        if (selectedRowData && selectedRowData[0].loginId) {
            this.domain.queryObject.operator = selectedRowData[0].loginId;
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (this.domain.dataChanged && !transitionInfo.goingToState.includes("serialnumassignments")) {
                    doLogout = false;
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
