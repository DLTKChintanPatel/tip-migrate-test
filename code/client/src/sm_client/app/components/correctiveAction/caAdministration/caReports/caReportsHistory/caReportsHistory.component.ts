'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import {CaReportsHistoryService} from './caReportsHistory.service';
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {CaReportsCommonController} from "../caReportsCommon.controller";
import {CaReportsService} from "../caReports.service";
import {CaReportsDomain} from "../caReports.domain";
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDate } from "../../../../../utils/dateUtils";
import * as lodash from 'lodash';
import { fillUpFromToDatesIfNull } from '../../../../../utils/tipElementUtils';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { CommodityFindFormComponent, CommodityFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { CaHistoryReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caHistoryReportRequestDTO.model';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'ca-reports-history',
    templateUrl: './caReportsHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipDownloadFileComponent,
        LocationFindFormComponent,
        PartNumberFindFormComponent,
        ProgramFindFormComponent,
        FactoryFindFormComponent,
        ProjectFindFormComponent,
        ContractFindFormComponent,
        CommodityFindFormComponent,
        PoNumberFindFormComponent,
        SupplierFindFormComponent,
        CustomerFindFormComponent,
        WorkCenterFindFormComponent,
        ReassigneeFindFormComponent,
        TipAttributeDirectivesModule
    ],    
  })
export class CaReportsHistory extends CaReportsCommonController implements OnInit, OnDestroy {
    findFormLoaded: {
        contract?: boolean;
        location?: boolean;
        partNumber?: boolean;
        program?: boolean;
        factory?: boolean;
        project?: boolean;
        commodity?: boolean;
        poNumber?: boolean;
        supplier?: boolean;
        customer?: boolean;
        workCenter?: boolean;
        reassignee?: boolean;
    } = {};
    vari: any[];
    domain: CaReportsDomain;
    caNumberMRUValues: string[];
    partNumberMRUValues: string[];
    commodityCodeMRUValues: string[];
    locationMRUValues: string[];
    supplierMRUValues: string[];
    customerNumberMRUValues: string[];
    poNumberMRUValues: string[];
    contractMRUValues: string[];
    factoryCodeMRUValues: string[];
    assignedToMRUValues: string[];
    projectMRUValues: string[];
    workCenterMRUValues: string[];
    programCodeMRUValues: string[];
    caTypes: string[];
    record: QueryValues = {};
    caStatusList: (CaStatus) [];

    locationFindFormComponent: LocationFindFormComponent;
    @ViewChild(LocationFindFormComponent) set  locationFindFormInit(element: LocationFindFormComponent) {
        if (element && this.findFormLoaded.location) {
            this.locationFindFormComponent = element;
            this.openLocationFindForm();
        }
    }
    partNumberFindFormComponent: PartNumberFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) set  partNumberFindFormInit(element: PartNumberFindFormComponent) {
        if (element && this.findFormLoaded.partNumber) {
            this.partNumberFindFormComponent = element;
            this.openPartFind();
        }
    }
    programFindFormComponent: ProgramFindFormComponent;
    @ViewChild(ProgramFindFormComponent) set  programFindFormInit(element: ProgramFindFormComponent) {
        if (element && this.findFormLoaded.program) {
            this.programFindFormComponent = element;
            this.openProgramFindForm();
        }
    }
    factoryFindFormComponent: FactoryFindFormComponent;
    @ViewChild(FactoryFindFormComponent) set  factoryFindFormInit(element: FactoryFindFormComponent) {
        if (element && this.findFormLoaded.factory) {
            this.factoryFindFormComponent = element;
            this.openFactoryFindForm();
        }
    }
    projectFindFormComponent: ProjectFindFormComponent;
    @ViewChild(ProjectFindFormComponent) set  projectFindFormInit(element: ProjectFindFormComponent) {
        if (element && this.findFormLoaded.project) {
            this.projectFindFormComponent = element;
            this.openProjectFindForm();
        }
    }
    contractFindFormComponent: ContractFindFormComponent;
    @ViewChild(ContractFindFormComponent) set  contractFindFormInit(element: ContractFindFormComponent) {
        if (element && this.findFormLoaded.contract) {
            this.contractFindFormComponent = element;
            this.openContractFindForm();
        }
    }
    commodityFindFormComponent: CommodityFindFormComponent;
    @ViewChild(CommodityFindFormComponent) set  commodityFindFormInit(element: CommodityFindFormComponent) {
        if (element && this.findFormLoaded.commodity) {
            this.commodityFindFormComponent = element;
            this.openCommodityFindForm();
        }
    }
    poNumberFindFormComponent: PoNumberFindFormComponent;
    @ViewChild(PoNumberFindFormComponent) set  poNumberFindFormInit(element: PoNumberFindFormComponent) {
        if (element && this.findFormLoaded.poNumber) {
            this.poNumberFindFormComponent = element;
            this.openPoNumberFindForm();
        }
    }
    supplierFindFormComponent: SupplierFindFormComponent;
    @ViewChild(SupplierFindFormComponent) set  supplierFindFormInit(element: SupplierFindFormComponent) {
        if (element && this.findFormLoaded.supplier) {
            this.supplierFindFormComponent = element;
            this.openSupplierFindForm();
        }
    }
    customerFindFormComponent: CustomerFindFormComponent;
    @ViewChild(CustomerFindFormComponent) set  customerFindFormInit(element: CustomerFindFormComponent) {
        if (element && this.findFormLoaded.customer) {
            this.customerFindFormComponent = element;
            this.openCustomerFindForm();
        }
    }
    workCenterFindFormComponent: WorkCenterFindFormComponent;
    @ViewChild(WorkCenterFindFormComponent) set  workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        if (element && this.findFormLoaded.workCenter) {
            this.workCenterFindFormComponent = element;
            this.openWorkCenterFindForm();
        }
    }
    reassigneeFindFormComponent: ReassigneeFindFormComponent;
    @ViewChild(ReassigneeFindFormComponent) set  reassigneeFindFormInit(element: ReassigneeFindFormComponent) {
        if (element && this.findFormLoaded.reassignee) {
            this.reassigneeFindFormComponent = element;
            this.openPersonApprovalGroupFindForm();
        }
    }

    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;

    constructor(private caReportsHistoryService: CaReportsHistoryService, angularDataService: AngularDataService,
        caReportsDomain: CaReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, caReportsSrvice: CaReportsService, router: Router) {
        super("caReportsHistory", caReportsSrvice, angularDataService, messageDialogBoxService, navigationService, caReportsDomain, tipSharedService, router);

        this.domain = caReportsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.setupReport();
        this.activate();
        this.record.caSupplier = this.userData.restrictSupplier;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.caNumberMRUValues = this.caReportsHistoryService.getMRUList('caNumberMRU');
        this.partNumberMRUValues = this.caReportsHistoryService.getMRUList('partNumberMRU');
        this.commodityCodeMRUValues = this.caReportsHistoryService.getMRUList('commodityCodeMRU');
        this.poNumberMRUValues = this.caReportsHistoryService.getMRUList('poNumberMRU');
        this.locationMRUValues = this.caReportsHistoryService.getMRUList('locationMRU');
        this.supplierMRUValues = this.caReportsHistoryService.getMRUList('supplierMRU');
        this.customerNumberMRUValues = this.caReportsHistoryService.getMRUList('customerNumberMRU');
        this.contractMRUValues = this.caReportsHistoryService.getMRUList('contractMRU');
        this.factoryCodeMRUValues = this.caReportsHistoryService.getMRUList('factoryCodeMRU');
        this.assignedToMRUValues = this.caReportsHistoryService.getMRUList('assignedToMRU');
        this.projectMRUValues = this.caReportsHistoryService.getMRUList('projectMRU');
        this.programCodeMRUValues = this.caReportsHistoryService.getMRUList('programCodeMRU');
        this.workCenterMRUValues = this.caReportsHistoryService.getMRUList('workCenterMRU');
        this.caTypes = [];
        this.getCaTypes().then((success) => {
            if(success) {
                this.caTypes = lodash.cloneDeep(this.domain.activeCaTypes);
                this.record.caType = lodash.cloneDeep(this.caTypes);
            }
        });
    }

    includeInactiveChanged() {
        if (this.record.includeInactive) {
            this.caTypes = lodash.cloneDeep(this.domain.allCaTypes);
            this.record.caType = lodash.cloneDeep(this.domain.allCaTypes);
        } else {
            this.caTypes = lodash.cloneDeep(this.domain.activeCaTypes);
            this.record.caType = lodash.cloneDeep(this.domain.activeCaTypes);
        }
    }

    chooseDownloadReportType() {
        fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        this.domain.downloadReportScope = this;
        if (this.validateDates(this.record.dateCreatedFrom, this.record.dateCreatedTo, '#dateFrom')) {
            this.updateMRUs();
            this.openDownLoadWarningModal();
        }
    }

    downloadReport () {
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "PUT", name: 'ca/report/history', fields: this.prepParamsForReport()});
    }

    updateMRUs () {
        if (this.record.caPn) {
            this.caReportsHistoryService.addMRUEntry('partNumberMRU', this.record.caPn);
        }
        if (this.record.caSupplier) {
            this.caReportsHistoryService.addMRUEntry('supplierMRU', this.record.caSupplier);
        }
        if (this.record.caContract) {
            this.caReportsHistoryService.addMRUEntry('contractMRU', this.record.caContract);
        }
        if (this.record.caWhoResp) {
            this.caReportsHistoryService.addMRUEntry('assignedToMRU', this.record.caWhoResp);
        }
        if (this.record.caProject) {
            this.caReportsHistoryService.addMRUEntry('projectMRU', this.record.caProject);
        }
        if (this.record.caProgramcode) {
            this.caReportsHistoryService.addMRUEntry('programCodeMRU', this.record.caProgramcode);
        }
        if (this.record.caNumber) {
            this.caReportsHistoryService.addMRUEntry('caNumberMRU', this.record.caNumber);
        }
        if (this.record.caCommodity) {
            this.caReportsHistoryService.addMRUEntry('commodityCodeMRU', this.record.caCommodity);
        }
        if (this.record.caPo) {
            this.caReportsHistoryService.addMRUEntry('poNumberMRU', this.record.caPo);
        }
        if (this.record.caLocation) {
            this.caReportsHistoryService.addMRUEntry('locationMRU', this.record.caLocation);
        }
        if (this.record.customerNumber) {
            this.caReportsHistoryService.addMRUEntry('customerNumberMRU', this.record.customerNumber);
        }
        if (this.record.caFactoryCode) {
            this.caReportsHistoryService.addMRUEntry('factoryCodeMRU', this.record.caFactoryCode);
        }
        if (this.record.workCenter) {
            this.caReportsHistoryService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
    }

    prepParamsForReport() {
        if (!this.record.caType || this.record.caType.length == 0) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_SELECT_ATLEAST_ONE_CA_TYPE"), MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if (this.record.caStatus.length == 0) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("SELECT_AT_LEAST_ONE_STATUS"), MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let params: CaHistoryReportRequestDTO = {
            "caTypes":              this.record.caType,
            "caNumber":             this.record.caNumber != undefined ? this.record.caNumber : "",
            "caPn":                 this.record.caPn != undefined ? this.record.caPn : "",
            "caCommodity":          this.record.caCommodity != undefined ? this.record.caCommodity : "",
            "caPnCost":             this.record.caPnCost != undefined ? this.record.caPnCost : null,
            "caLocation":           this.record.caLocation != undefined ? this.record.caLocation : "",
            "caWhoResp":            this.record.caWhoResp != undefined ? this.record.caWhoResp : "",
            "caPo":                 this.record.caPo != undefined ? this.record.caPo : "",
            "caSupplier":           this.record.caSupplier != undefined ? this.record.caSupplier : "",
            "caSupplierPartNumber": this.record.caSupplierPartNumber != undefined ? this.record.caSupplierPartNumber : "",
            "caFactoryCode":        this.record.caFactoryCode != undefined ? this.record.caFactoryCode : "",
            "customerNumber":       this.record.customerNumber != undefined ? this.record.customerNumber : "",
            "caContract":           this.record.caContract != undefined ? this.record.caContract : "",
            "caProject":            this.record.caProject != undefined ? this.record.caProject : "",
            "caPriority":           this.record.caPriority != undefined ? this.record.caPriority : "",
            "caProgramcode":        this.record.caProgramcode != undefined ? this.record.caProgramcode : "",
            "workCenter":           this.record.workCenter != undefined ? this.record.workCenter : "",
            "caStatus":             this.record.caStatus,
            "groupBy":              this.record.groupBy,
            "showSqlQuery":         this.record.showSqlQuery,
            "businessUnit":         this.userData.businessUnit,
            "isReportTypePDF":      this.domain.reportType == "EXCEL" ? false : true,
            "supplierSiteCodeMap":  this.userData.supplierSiteCodeMap,
            "dateCreatedFrom":      dateToFrmtDate(this.record.dateCreatedFrom),
            "dateCreatedTo":        dateToFrmtDate(this.record.dateCreatedTo),
            "caLn":                 this.record.caLn
        };
        return params;
    }

    setupReport() {
        this.record = {};
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.record.groupBy = "caPn";
        this.record.showSqlQuery = false;
        this.record.includeInactive = false;
        this.domain.reportType = 'PDF';
        this.caStatusList = [
            { "value": 'NEW', "text": this.vari[0].NEW_CA_MULTI_SELECT },
            { "value": 'WCA', "text": this.vari[0].WCA_MULTI_SELECT },
            { "value": 'WA', "text": this.vari[0].WA_MULTI_SELECT },
            { "value": 'WFL', "text": this.vari[0].WFL_MULTI_SELECT },
            { "value": 'WCL', "text": this.vari[0].WCL_MULTI_SELECT },
            { "value": 'CLS', "text": this.vari[0].CLS_MULTI_SELECT },
            { "value": 'VD', "text": this.vari[0].VD_MULTI_SELECT }
        ];
        this.record.caStatus = [];
        this.caStatusList.forEach(item => {
            this.record.caStatus.push(item.value);
        });
        if (this.userData.restrictCustomer) {
            this.record.customerNumber = this.userData.restrictCustomer;
        }
        this.includeInactiveChanged();
    }

    allOpenCaStatus() {
        this.record.caStatus = [];
        this.caStatusList.forEach(item => {
            if (item.value != 'VD' && item.value != 'CLS') {
                this.record.caStatus.push(item.value);
            }
        });
    }

    clearCaStatus() {
        this.record.caStatus = [];
    }

    openLocationFindForm() {
        if (this.findFormLoaded.location) { //
            let findFormParams = {'moduleType': "CA"};
            this.locationFindFormComponent.showFindForm(findFormParams);
        } else {
            this.findFormLoaded.location = true;
        }
    }

    locationFindFormOkClicked(selectedRows: LocationFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].locateCode) {
            this.record.caLocation = selectedRows[0].locateCode;
        }
    }

    openPartFind () {
        if (this.findFormLoaded.partNumber) {
            this.partNumberFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.partNumber = true;
        }
    }

    partFindFormOkClicked ( rowData: PartNumberFindFormEvent) {
        if (rowData && rowData[0] && rowData[0].partNumber) {
            this.record.caPn = rowData[0].partNumber;
        }
    }

    openProgramFindForm () {
        if (this.findFormLoaded.program) {
            this.programFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.program = true;
        }
    }

    programFindFormOkClicked (selectedRows: ProgramFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].programCode) {
            this.record.caProgramcode = selectedRows[0].programCode;
        }
    }

    openFactoryFindForm () {
        if (this.findFormLoaded.factory) {
            this.factoryFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.factory = true;
        }
    }

    factoryFindFormOkClicked (selectedRows: FactoryFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].factoryCode) {
            this.record.caFactoryCode = selectedRows[0].factoryCode;
        }
    }

    openProjectFindForm () {
        if (this.findFormLoaded.project) {
            this.projectFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.project = true;
        }
    }

    projectFindFormOkClicked(selectedRows: ProjectFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].project) {
            this.record.caProject = selectedRows[0].project;
            this.record.caContract = selectedRows[0].contract;
            this.record.caPriority = selectedRows[0].priorityRating;
        }
    }

    openContractFindForm () {
        if (this.findFormLoaded.contract) {
            this.contractFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.contract = true;
        }
    }

    contractFindFormOkClicked (selectedRows: ContractFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].contract) {
            this.record.caContract = selectedRows[0].contract;
        }
    }

    openCommodityFindForm () {
        if (this.findFormLoaded.commodity) {
            this.commodityFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.commodity = true;
        }
    }

    commodityFindFormOkClicked (selectedRows: CommodityFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].commRefNum) {
            this.record.caCommodity = selectedRows[0].commRefNum;
        }
    }

    openPoNumberFindForm () {
        if (this.findFormLoaded.poNumber) {
            this.poNumberFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.poNumber = true;
        }
    }

    poNumberFindFormOkClicked (selectedRows: PoNumberFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].poNumber) {
            this.record.caPo = selectedRows[0].poNumber;
        }
    }

    openSupplierFindForm () {
        if (this.findFormLoaded.supplier) {
            this.supplierFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.supplier = true;
        }
    }

    supplierFindFormOkClicked (selectedRows: SupplierFindFormEvent) {
        if (selectedRows && selectedRows[0].supplierNumber) {
            this.record.caSupplier = selectedRows[0].supplierNumber;
        }
    }

    openCustomerFindForm () {
        if (this.findFormLoaded.customer) {
            this.customerFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.customer = true;
        }
    }

    customerFindFormOkClicked (selectedRows: CustomerFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].customer) {
            this.record.customerNumber = selectedRows[0].customer;
        }
    }

    openWorkCenterFindForm () {
        if (this.findFormLoaded.workCenter) {
            this.workCenterFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.workCenter = true;
        }
    }

    workCenterFindFormOkClicked (selectedRows: WorkCenterFindFormEvent) {
        if (selectedRows && selectedRows[0].workCenter) {
            this.record.workCenter = selectedRows[0].workCenter;
        }
    }

    openPersonApprovalGroupFindForm() {
        if (this.findFormLoaded.reassignee) {
            this.reassigneeFindFormComponent.showPersonApprovalFindForm();
        } else {
            this.findFormLoaded.reassignee = true;
        }
    }

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO[]) {
        if (selectedRows && selectedRows[0]) {
            if (selectedRows[0].apprGrp || selectedRows[0].description) {
                this.record.caWhoResp = selectedRows[0].apprGrp;
            } else if (selectedRows[0].loginId) {
                this.record.caWhoResp = selectedRows[0].loginId;
            }
        }
    }
}

interface QueryValues {
    caType?: string[];
    includeInactive?: boolean;
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    caPn?: string;
    caSupplier?: string;
    caContract?: string;
    caWhoResp?: string;
    caProject?: string;
    caProgramcode?: string;
    caNumber?: string;
    caCommodity?: string;
    caPo?: string;
    caLocation?: string;
    customerNumber?: string;
    caFactoryCode?: string;
    workCenter?: string;
    caStatus?: string[];
    caSupplierPn?: string;
    caPartStandardCost?: number;
    caPriority?: string;
    reportOption?: string;
    showSqlQuery?: boolean;
    caLn?: number;
    caSupplierPartNumber?: string;
    caPnCost?: number;
    groupBy?: string;
}

interface CaStatus {
    value?: string;
    text?: string;
}
