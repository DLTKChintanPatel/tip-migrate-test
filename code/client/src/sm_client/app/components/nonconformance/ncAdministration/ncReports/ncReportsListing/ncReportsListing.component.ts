// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

import { NavigationService } from '../../../../../services/navigation.service';
import {NcReportsListingService} from './ncReportsListing.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { CommodityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { ContractFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { CustomerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { DepartmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { FactoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PoNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { ProgramFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { ProjectFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { ReceiverFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { WorkCenterFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { WorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { NcReportsDomain } from '../ncReports.domain';
import { NcReportsCommonController } from '../ncReportsCommon.controller';
import * as lodash from 'lodash';
import { NcListingReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncListingReportRequestDTO.model';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
	selector: 'nc-reports-listing',
    templateUrl: './ncReportsListing.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        LoginIdFindFormComponent,
        CommodityFindFormComponent,
        ContractFindFormComponent,
        CustomerFindFormComponent,
        DepartmentFindFormComponent,
        FactoryFindFormComponent,
        LocationFindFormComponent,
        OperationFindFormComponent,
        PartNumberFindFormComponent,
        PoNumberFindFormComponent,
        ProgramFindFormComponent,
        ProjectFindFormComponent,
        ReceiverFindFormComponent,
        SupplierFindFormComponent,
        WorkCenterFindFormComponent,
        WorkOrderFindFormComponent
    ],    
  })
export class NcReportsListing extends NcReportsCommonController implements OnInit, OnDestroy{
    ncReportsListingService: NcReportsListingService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: NcListingReportRequestDTO;
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    commodityCodeMRUValues: string[];
    receiverNumberMRUValues: string[];
    supplierMRUValues: string[];
    workCenterMRUValues: string[];
    customerNumberMRUValues: string[];
    ncNumberMRUValues: string[];
    ncTypes: string[];
    hasSetNcStatus: boolean;
    operationParams: { appliesTo: string; };
    locationFindFormComponent = new LazyLoadedChildHelper<LocationFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.locationFindFormComponent.componentSetter(element);
    }

    partNumberFindFormComponent = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindFormComponent.componentSetter(element);
    }

    programFindFormComponent = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    @ViewChild(ProgramFindFormComponent) set programFindFormInit(element: ProgramFindFormComponent) {
        this.programFindFormComponent.componentSetter(element);
    }

    factoryFindFormComponent = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        this.factoryFindFormComponent.componentSetter(element);
    }

    projectFindFormComponent = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        this.projectFindFormComponent.componentSetter(element);
    }

    commodityFindFormComponent = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    @ViewChild(CommodityFindFormComponent) set commodityFindFormInit(element: CommodityFindFormComponent) {
        this.commodityFindFormComponent.componentSetter(element);
    }

    contractFindFormComponent = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindFormComponent.componentSetter(element);
    }

    receiverFindFormComponent = new LazyLoadedChildHelper<ReceiverFindFormComponent>();
    @ViewChild(ReceiverFindFormComponent) set receiverFindFormInit(element: ReceiverFindFormComponent) {
        this.receiverFindFormComponent.componentSetter(element);
    }

    departmentFindFormComponent = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    @ViewChild(DepartmentFindFormComponent) set departmentFindFormInit(element: DepartmentFindFormComponent) {
        this.departmentFindFormComponent.componentSetter(element);
    }

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }

    poNumberFindFormComponent = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(element: PoNumberFindFormComponent) {
        this.poNumberFindFormComponent.componentSetter(element);
    }

    supplierFindFormComponent = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        this.supplierFindFormComponent.componentSetter(element);
    }

    customerFindFormComponent = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindFormComponent.componentSetter(element);
    }

    operationFindFormComponent = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.operationFindFormComponent.componentSetter(element);
    }

    workCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindFormComponent.componentSetter(element);
    }

    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }

    constructor(ncReportsListingService: NcReportsListingService, angularDataService: AngularDataService,
        ncReportsDomain: NcReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("ncReportsListing", ncReportsListingService, angularDataService, messageDialogBoxService ,navigationService, ncReportsDomain, tipSharedService);

        this.domain = ncReportsDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.ncReportsListingService = ncReportsListingService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit(): void {
        this.setupReport('init');
        this.activate();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.commodityCodeMRUValues = this.angularDataService.getMRUList("commodityCodeMRU");
        this.receiverNumberMRUValues = this.angularDataService.getMRUList("receiverNumberMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.workCenterMRUValues = this.angularDataService.getMRUList("workCenterMRU");
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        this.ncNumberMRUValues = this.angularDataService.getMRUList("ncNumberMRU");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.ncTypes = [];
        this.setNcStatus();
        this.getNcTypes().then(() => {
            this.ncTypes = this.domain.activeNcTypes;
            this.record.ncType = lodash.cloneDeep(this.ncTypes);
        });
    }

    includeInactiveChanged() {
        if (this.record.includeInactiveTypes) {
            this.ncTypes = this.domain.allNcTypes;
            this.record.ncType = lodash.cloneDeep(this.ncTypes);
        } else {
            this.ncTypes = this.domain.activeNcTypes;
            this.record.ncType = lodash.cloneDeep(this.ncTypes);
        }
    }

    isValid(record) {
        if (this.validateDateRange(record.dateCreatedFrom,record.dateCreatedTo) < 0) {
            return false;
        }
        return true;
    }

    prepParamsForReport () {
        let status = [];
        for (let i = 0; i < this.record.ncStatus.length; i++) {
            status.push(this.record.ncStatus[i]);
        }

        if (this.record.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.record.workOrder);
        }
        if (this.record.ncPn) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.record.ncPn);
        }
        if (this.record.ncCommodity) {
            this.angularDataService.addMRUEntry('commodityCodeMRU', this.record.ncCommodity);
        }
        if (this.record.ncReceivernumber) {
            this.angularDataService.addMRUEntry('receiverNumberMRU', this.record.ncReceivernumber);
        }
        if (this.record.ncSupplier) {
            this.angularDataService.addMRUEntry('supplierMRU', this.record.ncSupplier);
        }
        if (this.record.workCenter) {
            this.angularDataService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
        if (this.record.customerNumber) {
            this.angularDataService.addMRUEntry('customerNumberMRU', this.record.customerNumber);
        }
        if (this.record.ncNumber) {
            this.angularDataService.addMRUEntry('ncNumberMRU', this.record.ncNumber);
        }

        let params = {
            "ncTypes":             this.record.ncType,
            "dateCreatedFrom":     this.record.dateCreatedFrom,
            "dateCreatedTo":       this.record.dateCreatedTo,
            // dateCreatedFrom: this.record.dateCreatedFrom ? this.dateToFrmtDate(this.record.dateCreatedFrom) : null,
            // dateCreatedTo: this.record.dateCreatedTo ? this.dateToFrmtDate(this.record.dateCreatedTo) : null,
            "ncNumber":            this.record.ncNumber != undefined ? this.record.ncNumber : "",
            "ncPn":                this.record.ncPn != undefined ? this.record.ncPn : "",
            "ncCommodity":         this.record.ncCommodity != undefined ? this.record.ncCommodity : "",
            "ncLocation":          this.record.ncLocation != undefined ? this.record.ncLocation : "",
            "ncWhoResp":           this.record.ncWhoResp != undefined ? this.record.ncWhoResp : "",
            "ncDeptResp":          this.record.ncDeptResp != undefined ? this.record.ncDeptResp : "",
            "ncReceivernumber":    this.record.ncReceivernumber != undefined ? this.record.ncReceivernumber : "",
            "ncPo":                this.record.ncPo != undefined ? this.record.ncPo : "",
            //ncLn: this.record.ncLn != undefined ? this.record.ncLn : null,
            "ncSupplier":          this.record.ncSupplier != undefined ? this.record.ncSupplier : "",
            "ncFactoryCode":       this.record.ncFactoryCode != undefined ? this.record.ncFactoryCode : "",
            "customerNumber":      this.record.customerNumber != undefined ? this.record.customerNumber : "",
            "ncContract":          this.record.ncContract != undefined ? this.record.ncContract : "",
            "ncProject":           this.record.ncProject != undefined ? this.record.ncProject : "",
            "ncPriority":          this.record.ncPriority != undefined ? this.record.ncPriority : "",
            "ncProgramcode":       this.record.ncProgramcode != undefined ? this.record.ncProgramcode : "",
            "workOrder":           this.record.workOrder != undefined ? this.record.workOrder : "",
            "workCenter":          this.record.workCenter != undefined ? this.record.workCenter : "",
            "ncStatus":            status,
            "groupBy":             this.record.groupBy,
            "businessUnit":        this.userData.businessUnit,
            "ncLn":                this.record.ncLn ? this.record.ncLn : "",
            "showSqlQuery":        this.record.showSqlQuery === true ? true : false,
            "withInactiveTypes":   this.record.includeInactiveTypes === true ? true : false,
            "withLineAndDesc":     this.record.includeLineNumber === true ? true : false,
            "isReportTypePDF":     this.domain.reportType.value == "PDF" ? true : false,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };

        return params;
    }

    chooseDownloadReportType() {
        if (this.record.dateCreatedFrom && this.record.dateCreatedTo && !this.isValid(this.record)) {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK);
            return ;
        }
        if (!(this.record.ncStatus && this.record.ncStatus.length > 0 && this.record.ncType && this.record.ncType.length > 0)) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_A_RECORD_STATUS_OR_NC_TYPE_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.domain.downloadParams = {method: "PUT", name: 'nc/report/listing', fields: this.prepParamsForReport()};
        showModal('#downloadCommentsModel');
    }

    resetFields() {
        this.record.ncNumber = null;
        this.record.ncPn = null;
        this.record.ncCommodity = null;
        this.record.ncLocation = null;
        this.record.ncWhoResp = null;
        this.record.ncDeptResp = null;
        this.record.ncReceivernumber = null;
        this.record.ncPo = null;
        this.record.ncLn = null;
        this.record.ncSupplier = null;
        this.record.ncFactoryCode = null;
        this.record.customerNumber = null;
        this.record.operationCode = null;
        this.record.ncContract = null;
        this.record.ncProject = null;
        this.record.ncPriority = null;
        this.record.ncProgramcode = null;
        this.record.workOrder = null;
        this.record.workCenter = null;
        this.record.includeInactive = false;
        this.record.ncStatus = null;
        this.record.groupBy = null;
        this.record.showBlank = null;
        this.hasSetNcStatus = false;
        this.record.showSqlQuery = false;
        this.record.includeLineNumber = false;
        this.setupReport(null);
        this.setNcStatus();
    }

    setupReport(flag) {
        this.record = {};
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.domain.reportType = { 'value': 'PDF', 'text': this.vari[0].PDF_FILE };
        this.record.groupBy = "partNumber";
        this.record.showBlank = true;
        if (this.userData.restrictCustomer) {
            this.record.customerNumber = this.userData.restrictCustomer;
        }
        this.includeInactiveChanged();
        if (flag !== 'init') {
            this.record.ncType = [];
        }
    }

    openLocationFindForm() {
        let findFormParams : any = {};
        findFormParams.moduleType = "NC";
        this.locationFindFormComponent.loadComponent()
        .then( component => {
            component.showFindForm(findFormParams)
        })
    }

    locationFindFormGridClickOK(data) {
        this.record.ncLocation = data[0].locateCode;
    }

    openPartFind () {
        this.partNumberFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK ( rowData ) {
        if (rowData && rowData[0].partNumber) {
            this.record.ncPn = rowData[0].partNumber;
        }
    }

    openProgramFindForm () {
        this.programFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    programFindFormGridClickOK ( selectedRow ) {
        this.record.ncProgramcode = selectedRow[0].programCode;
    }

    openFactoryFindForm () {
        this.factoryFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        this.record.ncFactoryCode = selectedRow[0].factoryCode;
    }

    openProjectFindForm () {
        this.projectFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    projectFindFormGridClickOK ( selectedRow ) {
        this.record.ncProject = selectedRow[0].project;
        this.record.ncContract = selectedRow[0].contract;
        this.record.ncPriority = selectedRow[0].priorityRating;
    }

    openContractFindForm () {
        this.contractFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    contractFindFormGridClickOK ( selectedRow ) {
        this.record.ncContract = selectedRow[0].contract;
    }

    openCommodityFindForm () {
        this.commodityFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    commodityFindFormGridClickOK ( selectedRow ) {
        this.record.ncCommodity = selectedRow[0].commRefNum;
    }

    openReceiverFindForm () {
        this.receiverFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    receiverFindFormGridClickOK ( selectedRow ) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.ncRecNum = selectedRow[0].receiverNum;
        }
    }

    openDepartmentFindForm () {
        this.departmentFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    departmentFindFormGridClickOK ( selectedRow ) {
        this.record.ncDeptResp = selectedRow[0].deptNumber;
    }

    openPoNumberFindForm () {
        this.poNumberFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    poNumberFindFormGridClickOK ( selectedRow ) {
        this.record.ncPo = selectedRow[0].poNumber;
    }

    openSupplierFindForm () {
        this.supplierFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.ncSupplier = selectedRow[0].supplierNumber;
        }
    }

    openCustomerFindForm () {
        this.customerFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    customerFindFormGridClickOK ( selectedRow ) {
        this.record.customerNumber = selectedRow[0].customer;
    }

    openOperationFindForm () {
      
        this.operationParams = {
            "appliesTo": "NC"
        };
        this.operationFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });

    }

    openWorkOrderFindForm () {
        this.workOrderFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    selectWorkOrderFind ( selectedRow ) {
        this.record.workOrder = selectedRow.workOrder;
    }

    openWorkCenterFindForm () {
        this.workCenterFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    workCenterFindFormGridClickOK ( selectedRow ) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.workCenter = selectedRow[0].workCenter;
        }
    }

    openLoginIdForm() {
        this.loginIdFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRowsData) {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.record.whoModified = selectedRowsData[0].loginId;
        }
    }

    setNcStatus() {
        this.hasSetNcStatus = true;
        this.record.ncStatus = ['NEW','SPR','WCA','WPD','WD','WA','WCL'];
    }

    clearNcStatus() {
        this.hasSetNcStatus = false;
        this.record.ncStatus = null;
    }
    trackTabBy(obj: any) {
		return obj.value;
	}
}
