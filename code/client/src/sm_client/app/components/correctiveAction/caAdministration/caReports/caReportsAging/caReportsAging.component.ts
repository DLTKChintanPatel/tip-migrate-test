'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import {CaReportsAgingService} from './caReportsAging.service';
import { CaReportsCommonController } from '../caReportsCommon.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CaReportsDomain } from '../caReports.domain';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { CaReportsService } from '../caReports.service';
import { CommodityFindFormComponent, CommodityFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { CaAgingReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caAgingReportRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import * as lodash from 'lodash';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'ca-reports-aging',
    templateUrl: './caReportsAging.html',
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
export class CaReportsAging extends CaReportsCommonController implements OnInit, OnDestroy{
    findFormLoaded: {
        location?: boolean;
        partNumber?: boolean;
        program?: boolean;
        factory?: boolean;
        project?: boolean;
        contract?: boolean;
        commodity?: boolean;
        poNumber?: boolean;
        supplier?: boolean;
        customer?: boolean;
        workCenter?: boolean;
        reassignee?: boolean;
    } = {};
    caReportsAgingService: CaReportsAgingService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CaReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: QueryValues;
    caTypes: string[];
    caStatusList: (CaStatus) [];
    caNumberMRUValues: string [];
    partNumberMRUValues: string [];
    commodityCodeMRUValues: string [];
    poNumberMRUValues: string [];
    locationMRUValues: string [];
    supplierMRUValues: string [];
    customerNumberMRUValues: string [];
    contractMRUValues: string [];
    factoryCodeMRUValues: string [];
    assignedToMRUValues: string [];
    projectMRUValues: string [];
    programCodeMRUValues: string [];
    workCenterMRUValues: string [];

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

    constructor(caReportsAgingService: CaReportsAgingService, angularDataService: AngularDataService,
        caReportsDomain: CaReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, caReportsService: CaReportsService, router: Router) {
        super("caReportsAging", caReportsService, angularDataService, messageDialogBoxService, navigationService, caReportsDomain, tipSharedService, router);

        this.domain = caReportsDomain;
        this.caReportsAgingService = caReportsAgingService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.activate();
        this.record.caSupplier = this.userData.restrictSupplier;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.caNumberMRUValues = this.caReportsAgingService.getMRUList('caNumberMRU');
        this.partNumberMRUValues = this.caReportsAgingService.getMRUList('partNumberMRU');
        this.commodityCodeMRUValues = this.caReportsAgingService.getMRUList('commodityCodeMRU');
        this.poNumberMRUValues = this.caReportsAgingService.getMRUList('poNumberMRU');
        this.locationMRUValues = this.caReportsAgingService.getMRUList('locationMRU');
        this.supplierMRUValues = this.caReportsAgingService.getMRUList('supplierMRU');
        this.customerNumberMRUValues = this.caReportsAgingService.getMRUList('customerNumberMRU');
        this.contractMRUValues = this.caReportsAgingService.getMRUList('contractMRU');
        this.factoryCodeMRUValues = this.caReportsAgingService.getMRUList('factoryCodeMRU');
        this.assignedToMRUValues = this.caReportsAgingService.getMRUList('assignedToMRU');
        this.projectMRUValues = this.caReportsAgingService.getMRUList('projectMRU');
        this.programCodeMRUValues = this.caReportsAgingService.getMRUList('programCodeMRU');
        this.workCenterMRUValues = this.caReportsAgingService.getMRUList('workCenterMRU');
        this.setupReport();
        this.caTypes = [];
        this.getCaTypes().then((success) => {
            if (success) {
                this.caTypes = lodash.cloneDeep(this.domain.activeCaTypes);
                this.record.caType = lodash.cloneDeep(this.domain.activeCaTypes);
            }
        });
    }

    includeInactiveChanged() {
        if (this.record.includeInactive) {
            this.caTypes = this.domain.allCaTypes;
            this.record.caType = this.domain.allCaTypes;
        } else {
            this.caTypes = this.domain.activeCaTypes;
            this.record.caType = this.domain.activeCaTypes;
        }
    }

    chooseDownloadReportType() {
        fillUpFromToDatesIfNull(this.record, "dateOfActionFrom", "dateOfActionTo");
        if (!this.validateDates(this.record.dateOfActionFrom, this.record.dateOfActionTo, '#dateFrom')) {
            return;
        }
        if (this.record.caStatus && this.record.caStatus.length > 0 && this.record.caType && this.record.caType.length > 0) {
            this.domain.downloadReportScope = this;
            this.openDownLoadWarningModal();
        } else {
            this.warningMessage = this.vari[0].PLEASE_ENTER_A_RECORD_STATUS_AND_CA_STATUS_BEFORE_CONTINUDRAWINGING;
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
        }
    }

    downloadReport() {
        this.updateMRUs();
        this.performDownloadReport();
    }

    performDownloadReport () {
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "PUT", name: 'ca/agingReport', fields: this.prepParamsForReport()});
        this.domain.downloadReportScope = undefined;
    }

    updateMRUs () {
        if (this.record.caPn) {
            this.caReportsAgingService.addMRUEntry('partNumberMRU', this.record.caPn);
        }
        if (this.record.caSupplier) {
            this.caReportsAgingService.addMRUEntry('supplierMRU', this.record.caSupplier);
        }
        if (this.record.caContract) {
            this.caReportsAgingService.addMRUEntry('contractMRU', this.record.caContract);
        }
        if (this.record.caWhoResp) {
            this.caReportsAgingService.addMRUEntry('assignedToMRU', this.record.caWhoResp);
        }
        if (this.record.caProject) {
            this.caReportsAgingService.addMRUEntry('projectMRU', this.record.caProject);
        }
        if (this.record.caProgramcode) {
            this.caReportsAgingService.addMRUEntry('programCodeMRU', this.record.caProgramcode);
        }
        if (this.record.caNumber) {
            this.caReportsAgingService.addMRUEntry('caNumberMRU', this.record.caNumber);
        }
        if (this.record.caCommodity) {
            this.caReportsAgingService.addMRUEntry('commodityCodeMRU', this.record.caCommodity);
        }
        if (this.record.caPo) {
            this.caReportsAgingService.addMRUEntry('poNumberMRU', this.record.caPo);
        }
        if (this.record.caLocation) {
            this.caReportsAgingService.addMRUEntry('locationMRU', this.record.caLocation);
        }
        if (this.record.customerNumber) {
            this.caReportsAgingService.addMRUEntry('customerNumberMRU', this.record.customerNumber);
        }
        if (this.record.caFactoryCode) {
            this.caReportsAgingService.addMRUEntry('factoryCodeMRU', this.record.caFactoryCode);
        }
        if (this.record.workCenter) {
            this.caReportsAgingService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
    }

    prepParamsForReport () {
        if (this.objectIsEmpty(this.record.caType) || this.record.caType.length == 0) {
            this.warningMessage = this.vari[0].PLEASE_SELECT_ATLEAST_ONE_CA_TYPE;
            return;
        }
        let params: CaAgingReportRequestDTO = {
            "caTypes":              this.record.caType,
            "canumber":             this.record.caNumber != undefined ? this.record.caNumber : "",
            "caPo":                 this.record.caPo != undefined ? this.record.caPo : "",
            "caSupplier":           this.record.caSupplier != undefined ? this.record.caSupplier : "",
            "caSupPn":              this.record.caSupPn != undefined ? this.record.caSupPn : "",
            "caPn":                 this.record.caPn != undefined ? this.record.caPn : "",
            "caCommodity":          this.record.caCommodity != undefined ? this.record.caCommodity : "",
            "caLocation":           this.record.caLocation != undefined ? this.record.caLocation : "",
            "caWhoResp":            this.record.caWhoResp != undefined ? this.record.caWhoResp : "",
            "factoryCode":          this.record.caFactoryCode != undefined ? this.record.caFactoryCode : "",
            "customerNumber":       this.record.customerNumber != undefined ? this.record.customerNumber : "",
            "caContract":           this.record.caContract != undefined ? this.record.caContract : "",
            "caProject":            this.record.caProject != undefined ? this.record.caProject : "",
            "caPriority":           this.record.caPriority != undefined ? this.record.caPriority : "",
            "caProgramcode":        this.record.caProgramcode != undefined ? this.record.caProgramcode : "",
            "workCenter":           this.record.workCenter != undefined ? this.record.workCenter : "",
            "caStatuses":           this.record.caStatus,
            "groupBy":              this.record.groupBy,
            "showInactiveCaTypes":      this.record.includeInactive,
            "showSqlQueryOnReport": this.record.showSqlQueryOnReport,
            "businessUnit":         this.userData.businessUnit,
            "exportType":           this.domain.reportType,
            "supplierSiteCodeMap":  this.userData.supplierSiteCodeMap,
        };

        if (this.record.caLn != undefined && this.record.caLn != null) {
            params.caLn = this.record.caLn;
        }

        if (this.record.partStdCost != undefined && this.record.partStdCost != null) {
            params.partStdCost = this.record.partStdCost;
        }

        if (this.record.dateOfActionFrom != undefined && this.record.dateOfActionFrom != null) {
            params.dateOfActionFrom = dateToFrmtDate(this.record.dateOfActionFrom);
        }
        if (this.record.dateOfActionTo != undefined && this.record.dateOfActionTo != null) {
            params.dateOfActionTo = dateToFrmtDate(this.record.dateOfActionTo);
        }

        return params;
    }

    setupReport() {
        this.record = {};
        this.record.dateOfActionTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateOfActionFrom = fromDate;
        this.record.groupBy = "caDeptResp";
        this.record.includeInactive = false;
        this.record.showSqlQueryOnReport = false;
        this.domain.reportType = "PDF";
        if (this.userData.restrictCustomer) {
            this.record.customerNumber = this.userData.restrictCustomer;
        }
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
        this.caStatusList.forEach((item) =>{
            this.record.caStatus.push(item.value);
        });
        this.includeInactiveChanged();
    }

    allOpenCaStatus() {
        this.record.caStatus = [];
        this.caStatusList.forEach((item) =>{
            if(item.value != 'VD' && item.value != 'CLS') {
                this.record.caStatus.push(item.value);
            }
        });
    }

    clearCaStatus() {
        this.record.caStatus = [];
    }

    openLocationFindForm() {
        if (this.findFormLoaded.location) {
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

    projectFindFormOkClicked (selectedRows: ProjectFindFormEvent) {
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

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO) {
        if (selectedRows && selectedRows[0]) {
            if (selectedRows[0].apprGrp || selectedRows[0].description) {
                this.record.caWhoResp = selectedRows[0].apprGrp;
            } else if (selectedRows[0].loginId) {
                this.record.caWhoResp = selectedRows[0].loginId;
            }
        }
    }
}

interface QueryValues{
    includeInactive?: boolean;
    caType?: string[];
    dateOfActionFrom?: any;
    dateOfActionTo?: any;
    caStatus?: string [];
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
    caSupPn?: string;
    caPriority?: string;
    groupBy?: string;
    showSqlQueryOnReport?: boolean;
    caLn?: number;
    partStdCost?: number;
}

interface CaStatus{
    value?: string;
    text?: string;
}
