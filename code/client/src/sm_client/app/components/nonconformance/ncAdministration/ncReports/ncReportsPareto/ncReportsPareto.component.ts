// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import {NcReportsParetoService} from './ncReportsPareto.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { NcReportsDomain } from '../ncReports.domain';
import { NcReportsCommonController } from '../ncReportsCommon.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { LocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ProgramFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { FactoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { ProjectFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { ContractFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { WorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { CommodityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { ReceiverFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.component';
import { DepartmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { PoNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { ProcessFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component';
import { ComplaintCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/complaintCodeFindForm/complaintCodeFindForm.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { CauseCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/causeCodeFindForm/causeCodeFindForm.component';
import { DispositionCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.component';
import { DefectLocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/defectLocationFindForm/defectLocationFindForm.component';
import { DefectCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.component';
import { WorkCenterFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { CustomerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import * as lodash from 'lodash';
import { NcParetoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncParetoRequestDTO.model';
import { NcTypeExtDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
	selector: 'nc-reports-pareto',
    templateUrl: './ncReportsPareto.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        LocationFindFormComponent,
        LoginIdFindFormComponent,
        PartNumberFindFormComponent,
        ProgramFindFormComponent,
        FactoryFindFormComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        WorkOrderFindFormComponent,
        CommodityFindFormComponent,
        ReceiverFindFormComponent,
        DepartmentFindFormComponent,
        PoNumberFindFormComponent,
        ProcessFindFormComponent,
        ComplaintCodeFindFormComponent,
        CauseCodeFindFormComponent,
        DispositionCodeFindFormComponent,
        DefectLocationFindFormComponent,
        DefectCodeFindFormComponent,
        WorkCenterFindFormComponent,
        OperationFindFormComponent,
        CustomerFindFormComponent,
        SupplierFindFormComponent
    ],    
  })
export class NcReportsPareto extends NcReportsCommonController implements OnInit, OnDestroy{
    ncReportsParetoService: NcReportsParetoService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	
    record: NcParetoRequestDTO;
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    commodityCodeMRUValues: string[];
    receiverNumberMRUValues: string[];
    supplierMRUValues: string[];
    workCenterMRUValues: string[];
    customerNumberMRUValues: string[];
    ncNumberMRUValues: string[];
    allOpenStatusSelected: boolean;
    toggleBtn: string;
    ncTypes: string[];
    processCodeFieldLevel: string;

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

    defectCodeFindFormComponent = new LazyLoadedChildHelper<DefectCodeFindFormComponent>();
    @ViewChild(DefectCodeFindFormComponent) set defectCodeFindFormInit(element: DefectCodeFindFormComponent) {
        this.defectCodeFindFormComponent.componentSetter(element);
    }

    defectLocationFindFormComponent = new LazyLoadedChildHelper<DefectLocationFindFormComponent>();
    @ViewChild(DefectLocationFindFormComponent) set defectLocationFindFormInit(element: DefectLocationFindFormComponent) {
        this.defectLocationFindFormComponent.componentSetter(element);
    }

    dispositionCodeFindFormComponent = new LazyLoadedChildHelper<DispositionCodeFindFormComponent>();
    @ViewChild(DispositionCodeFindFormComponent) set dispositionCodeFindFormInit(element: DispositionCodeFindFormComponent) {
        this.dispositionCodeFindFormComponent.componentSetter(element);
    }

    causeCodeFindFormComponent = new LazyLoadedChildHelper<CauseCodeFindFormComponent>();
    @ViewChild(CauseCodeFindFormComponent) set causeCodeFindFormInit(element: CauseCodeFindFormComponent) {
        this.causeCodeFindFormComponent.componentSetter(element);
    }

    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }

    complaintCodeFindFormComponent = new LazyLoadedChildHelper<ComplaintCodeFindFormComponent>();
    @ViewChild(ComplaintCodeFindFormComponent) set complaintCodeFindFormInit(element: ComplaintCodeFindFormComponent) {
        this.complaintCodeFindFormComponent.componentSetter(element);
    }

    processFindFormComponent = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    @ViewChild(ProcessFindFormComponent) set processFindFormInit(element: ProcessFindFormComponent) {
        this.processFindFormComponent.componentSetter(element);
    }

    constructor(ncReportsParetoService: NcReportsParetoService, angularDataService: AngularDataService,
        ncReportsDomain: NcReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("ncReportsPareto", ncReportsParetoService, angularDataService, messageDialogBoxService, navigationService, ncReportsDomain, tipSharedService);

        this.domain = ncReportsDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.ncReportsParetoService = ncReportsParetoService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
        this.record = {};
        this.messageDialogBoxService = messageDialogBoxService;
        this.setupReport();
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.commodityCodeMRUValues = this.angularDataService.getMRUList("commodityCodeMRU");
        this.receiverNumberMRUValues = this.angularDataService.getMRUList("receiverNumberMRU");
        this.supplierMRUValues = this.angularDataService.getMRUList("supplierMRU");
        this.workCenterMRUValues = this.angularDataService.getMRUList("workCenterMRU");
        this.customerNumberMRUValues = this.angularDataService.getMRUList("customerNumberMRU");
        this.ncNumberMRUValues = this.angularDataService.getMRUList("ncNumberMRU");
        this.activate();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;
        this.ncTypes = [];

        this.getNcTypes().then(() => {
            this.ncTypes = this.domain.activeNcTypes;
            this.record.ncType = lodash.cloneDeep(this.ncTypes);
        });
    }

    isValid(record) {
        if (this.validateDateRange(record.dateCreatedFrom,record.dateCreatedTo) < 0) {
            return false;
        }
        return true;
    }

    triggerReport() {
        fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        if (this.record.dateCreatedFrom && this.record.dateCreatedTo && !this.isValid(this.record)) {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK);
            return ;
        }
        this.domain.downloadParams = {method: "PUT", name: 'nc/pareto', fields: this.prepParamsForReport()};
        this.downloadReport();
    }

    downloadReport () {
        this.domain.tipDownloadFileComponent
        .downloadFileFromServer(this.domain.downloadParams);
    }

    prepParamsForReport () {
        let status = [];
        for (let i = 0; i < this.record.ncStatus.length; i++) {
            status.push(this.record.ncStatus[i]);
        }

        let type = [];
        for (let i = 0; i < this.record.ncType.length; i++) {
            type.push(this.record.ncType[i]);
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
            "ncType":              type,
            "dateCreatedFrom":     this.record.dateCreatedFrom ? dateToFrmtDate(this.record.dateCreatedFrom) : null,
            "dateCreatedTo":       this.record.dateCreatedTo ? dateToFrmtDate(this.record.dateCreatedTo) : null,
            "ncNumber":            this.record.ncNumber != undefined ? this.record.ncNumber : "",
            "ncPn":                this.record.ncPn != undefined ? this.record.ncPn : "",
            "ncCommodity":         this.record.ncCommodity != undefined ? this.record.ncCommodity : "",
            "ncLocation":          this.record.ncLocation != undefined ? this.record.ncLocation : "",
            "whoModified":         this.record.whoModified != undefined ? this.record.whoModified : "",
            "ncDeptResp":          this.record.ncDeptResp != undefined ? this.record.ncDeptResp : "",
            "ncRecNum":            this.record.ncRecNum != undefined ? this.record.ncRecNum : "",
            "ncPo":                this.record.ncPo != undefined ? this.record.ncPo : "",
            "ncLn":                this.record.ncLn != undefined ? this.record.ncLn : null,
            "ncSupplier":          this.record.ncSupplier != undefined ? this.record.ncSupplier : "",
            "ncFactoryCode":       this.record.ncFactoryCode != undefined ? this.record.ncFactoryCode : "",
            "customerNumber":      this.record.customerNumber != undefined ? this.record.customerNumber : "",
            "operationCode":       this.record.operationCode != undefined ? this.record.operationCode : "",
            "minPareto":           this.record.minPareto,
            "ncContract":          this.record.ncContract != undefined ? this.record.ncContract : "",
            "ncProject":           this.record.ncProject != undefined ? this.record.ncProject : "",
            "ncPriority":          this.record.ncPriority != undefined ? this.record.ncPriority : "",
            "ncProgramcode":       this.record.ncProgramcode != undefined ? this.record.ncProgramcode : "",
            "workOrder":           this.record.workOrder != undefined ? this.record.workOrder : "",
            "workCenter":          this.record.workCenter != undefined ? this.record.workCenter : "",
            "processCode":         this.record.processCode != undefined ? this.record.processCode : "",
            "ncStatus":            status,
            "lineDefectCode":      this.record.lineDefectCode != undefined ? this.record.lineDefectCode : "",
            "lineDefectLocation":  this.record.lineDefectLocation != undefined ? this.record.lineDefectLocation : "",
            "lineDispositionCode": this.record.lineDispositionCode != undefined ? this.record.lineDispositionCode : "",
            "lineCauseCode":       this.record.lineCauseCode != undefined ? this.record.lineCauseCode : "",
            "lineComplaintCode":   this.record.lineComplaintCode != undefined ? this.record.lineComplaintCode : "",
            "lineProcessCode":     this.record.lineProcessCode != undefined ? this.record.lineProcessCode : "",
            "lineSubassy":         this.record.lineSubassy != undefined ? this.record.lineSubassy : "",
            "reportOption":        this.record.reportOption,
            "reportStyle":         this.record.reportStyle,
            "paretoOption":        this.record.paretoOption,
            "groupBy":             this.record.groupBy,
            "showBlank":           this.record.showBlank,
            "businessUnit":        this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };

        return params;
    }

    getNcStatus() {
        return [{'value': 'NEW', 'text':this.vari[0].NEW_MULTI_SELECT},{'value': 'SPR', 'text':this.vari[0].SPR_STATUS_MULTI_SELECT},{'value': 'WCA', 'text':this.vari[0].WCA_MULTI_SELECT},{'value': 'WPD', 'text':this.vari[0].WPD_MULTI_SELECT},{'value': 'WD', 'text':this.vari[0].WD_MULTI_SELECT},{'value': 'WA', 'text':this.vari[0].WA_MULTI_SELECT},{'value': 'WCL', 'text':this.vari[0].WCL_MULTI_SELECT},{'value': 'CLS', 'text':this.vari[0].CLS_MULTI_SELECT},{'value': 'VD', 'text':this.vari[0].VD_MULTI_SELECT}];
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
        this.record.operationCode = null;
        this.record.ncContract = null;
        this.record.ncProject = null;
        this.record.ncPriority = null;
        this.record.ncProgramcode = null;
        this.record.workOrder = null;
        this.record.workCenter = null;
        this.record.processCode = null;
        this.record.lineDefectCode = null;
        this.record.lineDefectLocation = null;
        this.record.lineDispositionCode = null;
        this.record.lineCauseCode = null;
        this.record.lineComplaintCode = null;
        this.record.lineProcessCode = null;
        this.record.lineSubassy = null;

        this.record.ncStatus = null;
        this.record.lineSubassy = null;
        this.record.reportStyle = null;
        this.record.paretoOption = null;
        this.record.groupBy = null;
        this.record.minPareto = null;
        this.record.reportOption = null;
        this.record.showBlank = null;
        this.setupReport();
    }

    setupReport() {
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.record.reportStyle = "R";
        this.record.paretoOption = "N";
        this.record.groupBy = "partNumber";
        this.record.minPareto = 0;
        this.record.reportOption = "D";
        this.record.showBlank = true;
        this.record.ncStatus = [
             'NEW' ,
             'SPR' ,
             'WCA' ,
             'WPD' ,
             'WD' ,
             'WA' ,
             'WCL' 
    ];
        if (this.userData.restrictCustomer) {
            this.record.customerNumber = this.userData.restrictCustomer;
        }
    }

    minQuantity() {
        if (!this.record.minPareto) {
            this.record.minPareto = 0;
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

    operationFindFormGridClickOK ( selectedRow ) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.operationCode = selectedRow[0].operationCode;
        }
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

    openProcessCodeFindForm (fieldLevel : string) {
        this.processCodeFieldLevel = fieldLevel;
        this.processFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    processCodeFindFormGridClickOK ( selectedRow ) {
        if (selectedRow && selectedRow.length > 0) {
            if (this.processCodeFieldLevel) {
                if (this.processCodeFieldLevel == 'mainLevel') {
                    this.record.processCode = selectedRow[0].processCode;
                } else {
                    this.record.lineProcessCode = selectedRow[0].processCode;
                }
            }
        }
        
    }

    openDefectCodeFindForm () {
        this.defectCodeFindFormComponent.loadComponent()
        .then(component => {
            let findFormParams = {
                moduleType: "NC"
            };
            component.showFindForm(false, findFormParams);
        });
    }

    defectCodeFindFormGridClickOK ( selectedRow ) {
        this.record.lineDefectCode = selectedRow[0].defectCode;
    }

    openDefectLocationFindForm () {
        this.defectLocationFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    defectLocationFindFormGridClickOK ( selectedRow ) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.lineDefectLocation = selectedRow[0].defectLocation;
        }
    }

    openDispositionCodeFindForm () {
        this.dispositionCodeFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    dispositionCodeFindFormGridClickOK ( selectedRow ) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.lineDispositionCode = selectedRow[0].disCode;
        }
    }

    openCauseCodeFindForm () {
        this.causeCodeFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    causeCodeFindFormGridClickOK ( selectedRow ) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.lineCauseCode = selectedRow[0].causeCode;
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

    openComplaintCodeForm() {
        this.complaintCodeFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    complaintFindFormGridClickOK(selectedRow) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.lineComplaintCode = selectedRow[0].complaintCode;
        }
    }

    selectAllOpenStatus() {
        if (!this.allOpenStatusSelected) {
            this.record.ncStatus = [ 'NEW', 
                'SPR', 
                'WCA', 
                'WPD', 
                'WD', 
                'WA', 
                'WCL'
    ];
            this.allOpenStatusSelected = true;
            this.toggleBtn = this.vari[0].CLEAR;
        } else {
            this.record.ncStatus = [];
            this.toggleBtn = this.vari[0].ALL_OPEN;
            this.allOpenStatusSelected = false;
        }
    }

    trackTabBy(obj: any) {
		return obj.value;
	}
}
