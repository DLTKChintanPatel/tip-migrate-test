// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

import { NavigationService } from '../../../../../services/navigation.service';
import {NcReportsHistoryService} from './ncReportsHistory.service';

import { NcReportsCommonController } from '../ncReportsCommon.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { NcReportsDomain } from '../ncReports.domain';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { CommodityFindFormComponent, CommodityFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { DefectLocationFindFormComponent, DefectLocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/defectLocationFindForm/defectLocationFindForm.component';
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { ReceiverFindFormComponent, ReceiverFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import * as lodash from 'lodash';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { NcHistoryReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncHistoryReportRequestDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
	selector: 'nc-reports-history',
    templateUrl: './ncReportsHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        LoginIdFindFormComponent,
        ContractFindFormComponent,
        CustomerFindFormComponent,
        DefectLocationFindFormComponent,
        DepartmentFindFormComponent,
        FactoryFindFormComponent,
        LocationFindFormComponent,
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
export class NcReportsHistory extends NcReportsCommonController implements OnInit, OnDestroy{
    ncReportsHistoryService: NcReportsHistoryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    locationFindFormComponent = new LazyLoadedChildHelper<LocationFindFormComponent>();
    record: NcHistoryReportRequestDTO;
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

    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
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

    workCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindFormComponent.componentSetter(element);
    }

    defectLocationFindFormComponent = new LazyLoadedChildHelper<DefectLocationFindFormComponent>();
    @ViewChild(DefectLocationFindFormComponent) set defectLocationFindFormInit(element: DefectLocationFindFormComponent) {
        this.defectLocationFindFormComponent.componentSetter(element);
    }

    constructor(ncReportsHistoryService: NcReportsHistoryService, angularDataService: AngularDataService,
        ncReportsDomain: NcReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("ncReportsHistory", ncReportsHistoryService, angularDataService, messageDialogBoxService, navigationService, ncReportsDomain, tipSharedService);

        this.domain = ncReportsDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.ncReportsHistoryService = ncReportsHistoryService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.record = {};
        this.setupReport();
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
        if (this.record.includeInactive) {
            this.ncTypes = this.domain.allNcTypes;
            this.record.ncType = lodash.cloneDeep(this.ncTypes);
        } else {
            this.ncTypes = this.domain.activeNcTypes;
            this.record.ncType = lodash.cloneDeep(this.ncTypes);
        }
    }

    getDownloadOptions() {
        var options = [
            { 'value': 'PDF', 'text': this.vari[0].PDF_FILE },
            { 'value': 'EXCEL', 'text': this.vari[0].EXCEL_FILE }
        ];
        return options;
    }

    triggerReport() {
        fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        let dateDifference = this.validateDateRange(this.record.dateCreatedFrom, this.record.dateCreatedTo);
        if (dateDifference >= 0) {
            this.chooseDownloadReportType();
        } else {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, MESSAGE_DIALOG_BOX.OK);
        }
    }

    chooseDownloadReportType() {
        let status: string[] = [];
        let ncStatusLength = this.record.ncStatus != undefined ? this.record.ncStatus.length : 0;
        for (let i = 0; i < ncStatusLength; i++) {
            status.push(this.record.ncStatus[i]);
        }
        
        if (!this.record.ncType || this.record.ncType.length == 0 || status.length == 0) {
            this.warningMessage = this.getVariMessage("PLEASE_ENTER_A_RECORD_STATUS_OR_NC_TYPE_BEFORE_CONTINUING");
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        
        showModal('#downloadCommentsModel');
        this.domain.downloadParams = {method: "PUT", name: 'nc/report/history', fields: this.prepParamsForReport(status)};
    }

    prepParamsForReport (status: string[]) {
        if (this.record.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.record.workOrder);
        }
        if (this.record.ncPn) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.record.ncPn);
        }
        if (this.record.ncCommodity) {
            this.angularDataService.addMRUEntry('commodityCodeMRU', this.record.ncCommodity);
        }
        if (this.record.ncRecNum) {
            this.angularDataService.addMRUEntry('receiverNumberMRU', this.record.ncRecNum);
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
            "ncTypes":              this.record.ncType,
            "dateCreatedFrom":      this.record.dateCreatedFrom ? dateToFrmtDate(this.record.dateCreatedFrom) : null,
            "dateCreatedTo":        this.record.dateCreatedTo ? dateToFrmtDate(this.record.dateCreatedTo) : null,
            "ncNumber":             this.record.ncNumber != undefined ? this.record.ncNumber : "",
            "ncPn":                 this.record.ncPn != undefined ? this.record.ncPn : "",
            "ncCommodity":          this.record.ncCommodity != undefined ? this.record.ncCommodity : "",
            "ncLocation":           this.record.ncLocation != undefined ? this.record.ncLocation : "",
            "ncWhoResp":            this.record.whoModified != undefined ? this.record.whoModified : "",
            "ncDeptResp":           this.record.ncDeptResp != undefined ? this.record.ncDeptResp : "",
            "ncRecNum":             this.record.ncRecNum != undefined ? this.record.ncRecNum : "",
            "ncPo":                 this.record.ncPo != undefined ? this.record.ncPo : "",
            "ncLn":                 this.record.ncLn != undefined ? this.record.ncLn : "",
            "ncSupplier":           this.record.ncSupplier != undefined ? this.record.ncSupplier : "",
            "ncFactoryCode":        this.record.ncFactoryCode != undefined ? this.record.ncFactoryCode : "",
            "customerNumber":       this.record.customerNumber != undefined ? this.record.customerNumber : "",
            "ncContract":           this.record.ncContract != undefined ? this.record.ncContract : "",
            "ncProject":            this.record.ncProject != undefined ? this.record.ncProject : "",
            "ncPriority":           this.record.ncPriority != undefined ? this.record.ncPriority : "",
            "ncProgramcode":        this.record.ncProgramcode != undefined ? this.record.ncProgramcode : "",
            "workOrder":            this.record.workOrder != undefined ? this.record.workOrder : "",
            "workCenter":           this.record.workCenter != undefined ? this.record.workCenter : "",
            "ncStatus":             status,
            "groupBy":              this.record.groupBy,
            "includeInactiveTypes": this.record.includeInactive,
            "isReportTypePDF":      this.domain.reportType.value == "EXCEL" ? false : true,
            "showSqlQuery":         this.record.showSqlQuery,
            "businessUnit":         this.userData.businessUnit,
            "supplierSiteCodeMap":  this.userData.supplierSiteCodeMap
        };

        return params;
    }

    resetFields() {
        this.record.ncNumber = null;
        this.record.ncPn = null;
        this.record.ncCommodity = null;
        this.record.ncLocation = null;
        this.record.whoModified = null;
        this.record.ncDeptResp = null;
        this.record.ncRecNum = null;
        this.record.ncPo = null;
        this.record.ncLn = null;
        this.record.ncSupplier = null;
        this.record.ncFactoryCode = null;
        this.record.customerNumber = null;
        this.record.ncContract = null;
        this.record.ncProject = null;
        this.record.ncPriority = null;
        this.record.ncProgramcode = null;
        this.record.workOrder = null;
        this.record.workCenter = null;
        this.record.ncStatus = null;
        this.record.paretoOption = null;
        this.record.groupBy = null;
        this.hasSetNcStatus = false;
        this.record.includeInactive = null;
        this.record.showSqlQuery = null;
        this.setupReport();
        this.setNcStatus();
    }

    setupReport() {
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.record.groupBy = "partNumber";
        this.record.includeInactive = false;
        this.record.showSqlQuery = false;
        this.domain.reportType = { 'value': 'PDF', 'text': this.vari[0].PDF_FILE };
        if (this.userData.restrictCustomer) {
            this.record.customerNumber = this.userData.restrictCustomer;
        }
        this.includeInactiveChanged();
    }

    setNcStatus() {
        this.hasSetNcStatus = true;
        this.record.ncStatus = ['NEW', 'SPR', 'WCA', 'WPD', 'WD', 'WA', 'WCL'];
    }

    clearNcStatus() {
        this.hasSetNcStatus = false;
        this.record.ncStatus = null;
    }

    openLocationFindForm() {
        let findFormParams : any = {};
        findFormParams.moduleType = "NC";
        this.locationFindFormComponent.loadComponent()
        .then( component => {
            component.showFindForm(findFormParams)
        })
    }

    locationFindFormGridClickOK(data : LocationFindFormEvent) {
        this.record.ncLocation = data[0].locateCode;
    }

    openPartFind () {
        this.partNumberFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK ( rowData : PartNumberFindFormEvent) {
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

    programFindFormGridClickOK ( selectedRow : ProgramFindFormEvent) {
        this.record.ncProgramcode = selectedRow[0].programCode;
    }

    openFactoryFindForm () {
        this.factoryFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    factoryFindFormGridClickOK ( selectedRow : FactoryFindFormEvent) {
        this.record.ncFactoryCode = selectedRow[0].factoryCode;
    }

    openProjectFindForm () {
        this.projectFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    projectFindFormGridClickOK ( selectedRow : ProjectFindFormEvent) {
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

    contractFindFormGridClickOK ( selectedRow : ContractFindFormEvent ) {
        this.record.ncContract = selectedRow[0].contract;
    }

    openCommodityFindForm () {
        this.commodityFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    commodityFindFormGridClickOK ( selectedRow : CommodityFindFormEvent) {
        this.record.ncCommodity = selectedRow[0].commRefNum;
    }

    openReceiverFindForm () {
        this.receiverFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    receiverFindFormGridClickOK ( selectedRow : ReceiverFindFormEvent) {
        this.record.ncRecNum = selectedRow ? selectedRow[0].receiverNum : "";
    }

    openDepartmentFindForm () {
        this.departmentFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    departmentFindFormGridClickOK ( selectedRow : DepartmentFindFormEvent) {
        this.record.ncDeptResp = selectedRow[0].deptNumber;
    }

    openPoNumberFindForm () {
        this.poNumberFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    poNumberFindFormGridClickOK ( selectedRow : PoNumberFindFormEvent) {
        this.record.ncPo = selectedRow[0].poNumber;
    }

    openSupplierFindForm () {
        this.supplierFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    supplierFindFormGridClickOK ( selectedRow : SupplierFindFormEvent) {
        this.record.ncSupplier = selectedRow[0].supplierNumber;
    }

    openCustomerFindForm () {
        this.customerFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    customerFindFormGridClickOK ( selectedRow : CustomerFindFormEvent ) {
        this.record.customerNumber = selectedRow[0].customer;
    }

    openWorkOrderFindForm () {
        this.workOrderFindForm.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    selectWorkOrderFind ( selectedRow : WorkOrderFindFormEvent ) {
        this.record.workOrder = selectedRow.workOrder;
    }

    openWorkCenterFindForm () {
        this.workCenterFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    workCenterFindFormGridClickOK ( selectedRow : WorkCenterFindFormEvent) {
        this.record.workCenter = selectedRow[0].workCenter;
    }

    openDefectLocationFindForm () {
        this.defectLocationFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    defectLocationFindFormGridClickOK ( selectedRow : DefectLocationFindFormEvent ) {
        this.record.lineDefectLocation = selectedRow[0].defectLocation;
    }

    trackTabBy(obj: any) {
		return obj.value;
	}

    openLoginIdForm() {
        this.loginIdFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRowsData: LoginIdFindFormEvent) {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.record.whoModified = selectedRowsData[0].loginId;
        }
    }
}
