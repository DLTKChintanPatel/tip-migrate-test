// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {NcReportsParetoService} from './ncReportsPareto.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { NcReportsDomain } from '../ncReports.domain';
import { NcReportsCommonController } from '../ncReportsCommon.controller';
import $log from 'hlog';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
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
import lodash from 'lodash';
import { NcParetoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncParetoRequestDTO.model';
import { NcTypeExtDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model';


@Component({
	selector: 'nc-reports-pareto',
    templateUrl: './ncReportsPareto.html'
  })
export class NcReportsPareto extends NcReportsCommonController implements OnInit, OnDestroy{
    ncReportsParetoService: NcReportsParetoService;
    dataService: DataService;
    vari: any[];
    domain: NcReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
	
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
    ncTypes: (NcTypeExtDTO) [];

    findFormLoaded : {
        locationCode?: boolean,
        partNumber?: boolean,
        program?: boolean,
        factoryCode?: boolean,
        project?: boolean,
        contract?: boolean,
        commodity?: boolean,
        receiver?: boolean,
        department?: boolean,
        supplier?: boolean,
        poNumber?: boolean,
        customer?: boolean,
        operation?: boolean,
        workOrder?: boolean,
        workCenter?: boolean,
        defectCode?: boolean,
        defectLocation?: boolean,
        dispositionCode?: boolean,
        causeCode?: boolean,
        loginId?: boolean,
        complaintCode?: boolean,
        process?: boolean,
    } = {};

    locationFindFormComponent: LocationFindFormComponent;
    operationParams: { appliesTo: string; };
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        if(element && this.findFormLoaded.locationCode) {
            this.locationFindFormComponent = element;
            this.openLocationFindForm();
        }
    }

    partNumberFindFormComponent: PartNumberFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        if(element && this.findFormLoaded.partNumber) {
            this.partNumberFindFormComponent = element;
            this.openPartFind();
        }
    }

    programFindFormComponent: ProgramFindFormComponent;
    @ViewChild(ProgramFindFormComponent) set programFindFormInit(element: ProgramFindFormComponent) {
        if(element && this.findFormLoaded.program) {
            this.programFindFormComponent = element;
            this.openProgramFindForm();
        }
    }

    factoryFindFormComponent: FactoryFindFormComponent;
    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        if(element && this.findFormLoaded.workOrder) {
            this.factoryFindFormComponent = element;
            this.openFactoryFindForm();
        }
    }

    projectFindFormComponent: ProjectFindFormComponent;
    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        if(element && this.findFormLoaded.project) {
            this.projectFindFormComponent = element;
            this.openProjectFindForm();
        }
    }

    commodityFindFormComponent: CommodityFindFormComponent;
    @ViewChild(CommodityFindFormComponent) set commodityFindFormInit(element: CommodityFindFormComponent) {
        if(element && this.findFormLoaded.commodity) {
            this.commodityFindFormComponent = element;
            this.openCommodityFindForm();
        }
    }

    contractFindFormComponent: ContractFindFormComponent;
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        if(element && this.findFormLoaded.contract) {
            this.contractFindFormComponent = element;
            this.openContractFindForm();
        }
    }

    receiverFindFormComponent: ReceiverFindFormComponent;
    @ViewChild(ReceiverFindFormComponent) set receiverFindFormInit(element: ReceiverFindFormComponent) {
        if(element && this.findFormLoaded.receiver) {
            this.receiverFindFormComponent = element;
            this.openReceiverFindForm();
        }
    }

    departmentFindFormComponent: DepartmentFindFormComponent;
    @ViewChild(DepartmentFindFormComponent) set departmentFindFormInit(element: DepartmentFindFormComponent) {
        if(element && this.findFormLoaded.department) {
            this.departmentFindFormComponent = element;
            this.openDepartmentFindForm();
        }
    }

    workOrderFindForm: WorkOrderFindFormComponent;
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        if(element && this.findFormLoaded.workOrder) {
            this.workOrderFindForm = element;
            this.openWorkOrderFindForm();
        }
    }

    poNumberFindFormComponent: PoNumberFindFormComponent;
    @ViewChild(PoNumberFindFormComponent) set poNumberFindFormInit(element: PoNumberFindFormComponent) {
        if(element && this.findFormLoaded.poNumber) {
            this.poNumberFindFormComponent = element;
            this.openPoNumberFindForm();
        }
    }

    supplierFindFormComponent: SupplierFindFormComponent;
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        if(element && this.findFormLoaded.supplier) {
            this.supplierFindFormComponent = element;
            this.openSupplierFindForm();
        }
    }

    customerFindFormComponent: CustomerFindFormComponent;
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        if(element && this.findFormLoaded.customer) {
            this.customerFindFormComponent = element;
            this.openCustomerFindForm();
        }
    }

    operationFindFormComponent: OperationFindFormComponent;
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        if(element && this.findFormLoaded.operation) {
            this.operationFindFormComponent = element;
            this.openOperationFindForm();
        }
    }

    workCenterFindFormComponent: WorkCenterFindFormComponent;
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        if(element && this.findFormLoaded.workCenter) {
            this.workCenterFindFormComponent = element;
            this.openWorkCenterFindForm();
        }
    }

    defectCodeFindFormComponent: DefectCodeFindFormComponent;
    @ViewChild(DefectCodeFindFormComponent) set defectCodeFindFormInit(element: DefectCodeFindFormComponent) {
        if(element && this.findFormLoaded.defectCode) {
            this.defectCodeFindFormComponent = element;
            this.openDefectCodeFindForm();
        }
    }

    defectLocationFindFormComponent: DefectLocationFindFormComponent;
    @ViewChild(DefectLocationFindFormComponent) set defectLocationFindFormInit(element: DefectLocationFindFormComponent) {
        if(element && this.findFormLoaded.defectLocation) {
            this.defectLocationFindFormComponent = element;
            this.openDefectLocationFindForm();
        }
    }

    dispositionCodeFindFormComponent: DispositionCodeFindFormComponent;
    @ViewChild(DispositionCodeFindFormComponent) set dispositionCodeFindFormInit(element: DispositionCodeFindFormComponent) {
        if(element && this.findFormLoaded.dispositionCode) {
            this.dispositionCodeFindFormComponent = element;
            this.openDispositionCodeFindForm();
        }
    }

    causeCodeFindFormComponent: CauseCodeFindFormComponent;
    @ViewChild(CauseCodeFindFormComponent) set causeCodeFindFormInit(element: CauseCodeFindFormComponent) {
        if(element && this.findFormLoaded.causeCode) {
            this.causeCodeFindFormComponent = element;
            this.openCauseCodeFindForm();
        }
    }

    loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        if(element && this.findFormLoaded.loginId) {
            this.loginIdFindFormComponent = element;
            this.openLoginIdForm();
        }
    }

    complaintCodeFindFormComponent: ComplaintCodeFindFormComponent;
    @ViewChild(ComplaintCodeFindFormComponent) set complaintCodeFindFormInit(element: ComplaintCodeFindFormComponent) {
        if(element && this.findFormLoaded.complaintCode) {
            this.complaintCodeFindFormComponent = element;
            this.openComplaintCodeForm();
        }
    }

    processFindFormComponent: ProcessFindFormComponent;
    @ViewChild(ProcessFindFormComponent) set processFindFormInit(element: ProcessFindFormComponent) {
        if(element && this.findFormLoaded.process) {
            this.processFindFormComponent = element;
            this.openProcessCodeFindForm();
        }
    }

    constructor(ncReportsParetoService: NcReportsParetoService, dataService: DataService,
        ncReportsDomain: NcReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("ncReportsPareto", ncReportsParetoService, dataService, messageDialogBoxService, uiRouter, ncReportsDomain, tipSharedService);

        this.domain = ncReportsDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.ncReportsParetoService = ncReportsParetoService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
        this.record = {};
        this.messageDialogBoxService = messageDialogBoxService;
        this.setupReport();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
        this.receiverNumberMRUValues = this.dataService.getMRUList("receiverNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.ncNumberMRUValues = this.dataService.getMRUList("ncNumberMRU");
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
        let params: any = {
            'businessUnit': this.userData.businessUnit
        }
        this.ncReportsParetoService.getNcTypeList(params)
        .subscribe( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.ncTypes = data.ncTypeList;
                    this.record.ncType = lodash.get(data,"ncTypeList",[]).map((element) => element.typeCode);
                }
            } );
    }

    isValid(record) {
        if (this.validateDateRange(record.dateCreatedFrom,record.dateCreatedTo) < 0) {
            return false;
        }
        return true;
    }

    triggerReport() {
        if (this.record.dateCreatedFrom && this.record.dateCreatedTo && !this.isValid(this.record)) {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK);
            return ;
        }
        this.domain.downloadParams = {method: "PUT", name: 'nc/pareto', fields: this.prepParamsForReport()};
        this.downloadReport();
    }

    downloadReport () {
        this.tipDownloadFileComponent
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
            this.dataService.addMRUEntry('workOrderMRU', this.record.workOrder);
        }
        if (this.record.ncPn) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.ncPn);
        }
        if (this.record.ncCommodity) {
            this.dataService.addMRUEntry('commodityCodeMRU', this.record.ncCommodity);
        }
        if (this.record.ncRecNum) {
            this.dataService.addMRUEntry('receiverNumberMRU', this.record.ncRecNum);
        }
        if (this.record.ncSupplier) {
            this.dataService.addMRUEntry('supplierMRU', this.record.ncSupplier);
        }
        if (this.record.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
        if (this.record.customerNumber) {
            this.dataService.addMRUEntry('customerNumberMRU', this.record.customerNumber);
        }
        if (this.record.ncNumber) {
            this.dataService.addMRUEntry('ncNumberMRU', this.record.ncNumber);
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
            //ncLn: this.record.ncLn != undefined ? this.record.ncLn : null,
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
             'WCL' ,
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
        if (this.findFormLoaded.locationCode) {
            let findFormParams : any = {};
            findFormParams.moduleType = "NC";
            this.locationFindFormComponent.showFindForm(findFormParams);
        } else {
            this.findFormLoaded.locationCode = true;
        }
    }

    locationFindFormGridClickOK(data) {
        this.record.ncLocation = data[0].locateCode;
    }

    openPartFind () {
        if (this.findFormLoaded.partNumber) {
            this.partNumberFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.partNumber = true;
        }
    }

    partNumberFindFormGridClickOK ( rowData ) {
        if (rowData && rowData[0].partNumber) {
            this.record.ncPn = rowData[0].partNumber;
        }
    }

    openProgramFindForm () {
        if (this.findFormLoaded.program) {
            this.programFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.program = true;
        }
    }

    programFindFormGridClickOK ( selectedRow ) {
        this.record.ncProgramcode = selectedRow[0].programCode;
    }

    openFactoryFindForm () {
        if (this.findFormLoaded.factoryCode) {
            this.factoryFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.factoryCode = true;
        }
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        this.record.ncFactoryCode = selectedRow[0].factoryCode;
    }

    openProjectFindForm () {
        if (this.findFormLoaded.project) {
            this.projectFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.project = true;
        }
    }

    projectFindFormGridClickOK ( selectedRow ) {
        this.record.ncProject = selectedRow[0].project;
        this.record.ncContract = selectedRow[0].contract;
        this.record.ncPriority = selectedRow[0].priorityRating;
    }

    openContractFindForm () {
        if (this.findFormLoaded.contract) {
            this.contractFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.contract = true;
        }
    }

    contractFindFormGridClickOK ( selectedRow ) {
        this.record.ncContract = selectedRow[0].contract;
    }

    openCommodityFindForm () {
        if (this.findFormLoaded.commodity) {
            this.commodityFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.commodity = true;
        }
    }

    commodityFindFormGridClickOK ( selectedRow ) {
        this.record.ncCommodity = selectedRow[0].commRefNum;
    }

    openReceiverFindForm () {
        if (this.findFormLoaded.receiver) {
            this.receiverFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.receiver = true;
        }
    }

    receiverFindFormGridClickOK ( selectedRow ) {
        this.record.ncRecNum = selectedRow ? selectedRow.receiverNum : "";
    }

    openDepartmentFindForm () {
        if (this.findFormLoaded.department) {
            this.departmentFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.department = true;
        }
    }

    departmentFindFormGridClickOK ( selectedRow ) {
        this.record.ncDeptResp = selectedRow[0].deptNumber;
    }

    openPoNumberFindForm () {
        if (this.findFormLoaded.poNumber) {
            this.poNumberFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.poNumber = true;
        }
    }

    poNumberFindFormGridClickOK ( selectedRow ) {
        this.record.ncPo = selectedRow[0].poNumber;
    }

    openSupplierFindForm () {
        if (this.findFormLoaded.supplier) {
            this.supplierFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.supplier = true;
        }
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        this.record.ncSupplier = selectedRow.supplierNumber;
    }

    openCustomerFindForm () {
        if (this.findFormLoaded.customer) {
            this.customerFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.customer = true;
        }
    }

    customerFindFormGridClickOK ( selectedRow ) {
        this.record.customerNumber = selectedRow[0].customer;
    }

    openOperationFindForm () {
        if (this.findFormLoaded.operation) {
            this.operationParams = {
                "appliesTo": "NC"
            };
            this.operationFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.operation = true;
        }
    }

    operationFindFormGridClickOK ( selectedRow ) {
        this.record.operationCode = selectedRow[0].operationCode;
    }

    openWorkOrderFindForm () {
        if (this.findFormLoaded.workOrder) {
            this.workOrderFindForm.showFindForm();
        } else {
            this.findFormLoaded.workOrder = true;
        }
    }

    selectWorkOrderFind ( selectedRow ) {
        this.record.workOrder = selectedRow.workOrder;
    }

    openWorkCenterFindForm () {
        if (this.findFormLoaded.workCenter) {
            this.workCenterFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.workCenter = true;
        }
    }

    workCenterFindFormGridClickOK ( selectedRow ) {
        this.record.workCenter = selectedRow.workCenter;
    }

    openProcessCodeFindForm () {
        if (this.findFormLoaded.process) {
            this.processFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.process = true;
        }
    }

    processCodeFindFormGridClickOK ( selectedRow ) {
        this.record.processCode = selectedRow[0].processCode;
    }

    openDefectCodeFindForm () {
        if (this.findFormLoaded.defectCode) {
            this.defectCodeFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.defectCode = true;
        }
    }

    defectCodeFindFormGridClickOK ( selectedRow ) {
        this.record.lineDefectCode = selectedRow[0].defectCode;
    }

    openDefectLocationFindForm () {
        if (this.findFormLoaded.defectLocation) {
            this.defectLocationFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.defectLocation = true;
        }
    }

    defectLocationFindFormGridClickOK ( selectedRow ) {
        this.record.lineDefectLocation = selectedRow.defectLocation;
    }

    openDispositionCodeFindForm () {
        if (this.findFormLoaded.dispositionCode) {
            this.dispositionCodeFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.dispositionCode = true;
        }
    }

    dispositionCodeFindFormGridClickOK ( selectedRow ) {
        this.record.lineDispositionCode = selectedRow.disCode;
    }

    openCauseCodeFindForm () {
        if (this.findFormLoaded.causeCode) {
            this.causeCodeFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.causeCode = true;
        }
    }

    causeCodeFindFormGridClickOK ( selectedRow ) {
        this.record.lineCauseCode = selectedRow.causeCode;
    }

    openLoginIdForm() {
        if (this.findFormLoaded.loginId) {
            this.loginIdFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.loginId = true;
        }
    }

    loginIdFindFormGridClickOK(selectedRowsData) {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.record.whoModified = selectedRowsData[0].loginId;
        }
    }

    openComplaintCodeForm() {
        if (this.findFormLoaded.complaintCode) {
            this.complaintCodeFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.complaintCode = true;
        }
    }

    complaintFindFormGridClickOK(selectedRow) {
        if (selectedRow) {
            this.record.lineComplaintCode = selectedRow.complaintCode;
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
                'WCL', ];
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
