// LINT_TAG 75C341C45349941E286B02DD816D26C03808B686F4DA515D69CD1C9297ABA929
'use strict';
import $log from 'hlog';
import {AfterViewInit, Component, OnDestroy, OnInit, ViewChild} from "@angular/core";
import BaseComponentController from "../../../../baseComponent.controller";

import {InternalCustSerialNumRelDomain} from "../internalCustSerialNumRel.domain";
import {InternalCustSerialNumRelQueryService} from "./internalCustSerialNumRelQuery.service";
import {TipSharedService} from "../../../../../sharedTools/tipSharedService.service";
import {InternalCustSerialNumRelQueryRequestDTO} from "../../../../../common/dataservice/dto/internalCustSerialNumRelQueryRequestDTO.model";
import {LazyLoadedChildHelper} from "../../../../../sharedTools/LazyLoadedChildHelper";
import {OperationFindFormComponent} from "../../../../common/findFormAngular/operationFindForm/operationFindForm.component";
import {PartNumberFindFormComponent} from "../../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {WorkOrderFindFormComponent} from "../../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import {ModelNumberFindFormComponent} from "../../../../common/findFormAngular/modelNumberFindForm/modelNumberFindForm.component";
import {LocationFindFormComponent} from "../../../../common/findFormAngular/locationFindForm/locationFindForm.component";
import {SerialAssignFindFormComponent} from "../../../../common/findFormAngular/serialAssignFindForm/serialAssignFindForm.component";
import {ProjectFindFormComponent} from "../../../../common/findFormAngular/projectFindForm/projectFindForm.component";
import {ContractFindFormComponent} from "../../../../common/findFormAngular/contractFindForm/contractFindForm.component";
import {CustomerFindFormComponent} from "../../../../common/findFormAngular/customerFindForm/customerFindForm.component";
import {dateToFrmtDate} from "../../../../../utils/dateUtils";
import {InternalCustSerialNumRelCommonController} from "../internalCustSerialNumRelCommonController";
@Component({
    selector: 'internal-cust-serial-num-rel-query',
    templateUrl: './internalCustSerialNumRelQuery.html'
})
export class InternalCustSerialNumRelQuery extends InternalCustSerialNumRelCommonController implements OnInit, OnDestroy, AfterViewInit {
    internalCustSerialNumRelQueryService: InternalCustSerialNumRelQueryService;
    domain: InternalCustSerialNumRelDomain;
    findFormLoaded: any;
    fromModule: string;
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    findFormParams: any = {
        appliesTo: []
    };
    customerNumberMRUValues:any;
    workOrderMRUValues: any;
    partNumberMRUValues: any;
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
    @ViewChild(CustomerFindFormComponent) set CustomerFindFormInit(e: CustomerFindFormComponent) {
        this.CustomerFindForm.componentSetter(e);
    }


    constructor(internalCustSerialNumRelQueryService: InternalCustSerialNumRelQueryService,  internalcustserialnumreldomain: InternalCustSerialNumRelDomain, public tipSharedService: TipSharedService ) {
        super('internalCustSerialNumRelQuery', tipSharedService.tipHelpModalService.dataService, tipSharedService.uiRouter,internalcustserialnumreldomain, tipSharedService );

        this.domain = internalcustserialnumreldomain;
        this.internalCustSerialNumRelQueryService = internalCustSerialNumRelQueryService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.setCurrentGridResults(this.domain.internalCustSerialNumRelGridData);
        this.domain.accessType = this.userData?.menuAccessMap?.SNfrmSNInternal5?.accessType;
        this.fromModule = "SN";
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.findFormLoaded = {};
        if (!this.tipSharedService.rootScope.previousState.includes('internalcustserialnumrel')) {
            this.initializeVariables();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {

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
        // if (this.domain.queryObject.workOrder) {
        //     this.dataService.addMRUEntry('workOrderMRU', this.domain.queryObject.workOrder);
        // }
        // if (this.domain.queryObject.partNumber) {
        //     this.dataService.addMRUEntry('partNumberMRU', this.domain.queryObject.partNumber);
        // }
        // if (this.domain.queryObject.customer) {
        //     this.dataService.addMRUEntry('customerNumberMRU', this.domain.queryObject.customer);
        // }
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
                this.tipSharedService.uiRouter.stateService.go( 'app.internalcustserialnumrel.internalcustserialnumrellist' );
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
                element.showFindForm(true);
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
            this.domain.queryObject.endUsePartModelNumber = selectedListRow.modelNumber;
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
            this.domain.queryObject.workOrder = selectedListRow[0].workOrder;
        }
    }

    openOperationFindFormModal() {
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

    // cleanup ( eventType, event ) {
    //     $log.info( "cleanup eventType =" + eventType );
    //     var doLogout = true;
    //     switch ( eventType ) {
    //         case "stateChange":
    //             super.cleanup();
    //             $log.info( "goingtostate=", super.getGoingToState() );
    //             if (this.domain.dataChanged && !super.getGoingToState().includes("internalcustserialnumrel") ) {
    //                 event.preventDefault();
    //                 this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 angular.element( '#warningMessInternalCustSerialNumRelQueryModal' ).modal( 'show' );
    //             }
    //             doLogout = false;
    //             break;
    //         case "tip:download":
    //             doLogout = false;
    //             break;
    //         case "unloadHandler":
    //             super.cleanup("unloadHandler");
    //             break;
    //         case "tip:logout":
    //             $log.info( "unloadHandler" );
    //             doLogout = false;
    //             break;
    //     }
    //     return doLogout;
    // }


}

