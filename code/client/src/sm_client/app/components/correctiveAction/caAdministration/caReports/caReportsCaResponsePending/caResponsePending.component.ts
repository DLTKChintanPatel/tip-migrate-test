'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';

import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { CAResponsePendingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cAResponsePendingRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CommodityFindFormComponent, CommodityFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import { CaReportsDomain } from '../caReports.domain';
import { CaReportsService } from '../caReports.service';
import { CaReportsCommonController } from '../caReportsCommon.controller';
import { CaResponsePendingService } from './caResponsePending.service';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'ca-response-pending',
    templateUrl: './caResponsePending.html',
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
        DepartmentFindFormComponent,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ],    
  })
export class CaResponsePending extends CaReportsCommonController implements OnInit, OnDestroy{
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
    domain: CaReportsDomain;
    caNumberMRUValues: string[];
    partNumberMRUValues: string[];
    commodityCodeMRUValues: string[];
    poNumberMRUValues: string[];
    locationMRUValues: string[];
    supplierMRUValues: string[];
    customerNumberMRUValues: string[];
    contractMRUValues: string[];
    factoryCodeMRUValues: string[];
    assignedToMRUValues: string[];
    projectMRUValues: string[];
    programCodeMRUValues: string[];
    workCenterMRUValues: string[];
    caTypes: string[];
    record: QueryValues;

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

    constructor(private caResponsePendingService: CaResponsePendingService, angularDataService: AngularDataService,
        caReportsDomain: CaReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, caReportsService: CaReportsService, router: Router) {
        super("caResponsePending",caReportsService, angularDataService, messageDialogBoxService, navigationService, caReportsDomain, tipSharedService, router);

        this.domain = caReportsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.activate();
        this.setupReport();
        this.record.caSupplier = this.userData.restrictSupplier;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.caNumberMRUValues = this.caResponsePendingService.getMRUList('caNumberMRU');
        this.partNumberMRUValues = this.caResponsePendingService.getMRUList('partNumberMRU');
        this.commodityCodeMRUValues = this.caResponsePendingService.getMRUList('commodityCodeMRU');
        this.poNumberMRUValues = this.caResponsePendingService.getMRUList('poNumberMRU');
        this.locationMRUValues = this.caResponsePendingService.getMRUList('locationMRU');
        this.supplierMRUValues = this.caResponsePendingService.getMRUList('supplierMRU');
        this.customerNumberMRUValues = this.caResponsePendingService.getMRUList('customerNumberMRU');
        this.contractMRUValues = this.caResponsePendingService.getMRUList('contractMRU');
        this.factoryCodeMRUValues = this.caResponsePendingService.getMRUList('factoryCodeMRU');
        this.assignedToMRUValues = this.caResponsePendingService.getMRUList('assignedToMRU');
        this.projectMRUValues = this.caResponsePendingService.getMRUList('projectMRU');
        this.programCodeMRUValues = this.caResponsePendingService.getMRUList('programCodeMRU');
        this.workCenterMRUValues = this.caResponsePendingService.getMRUList('workCenterMRU');
        this.caTypes = [];
        this.getCaTypes().then((success) => {
            if(success) {
                this.caTypes = lodash.cloneDeep(this.domain.activeCaTypes);
                this.record.caType = lodash.cloneDeep(this.domain.activeCaTypes);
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

    triggerReport() {
        fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        if (this.validateDates(this.record.dateCreatedFrom, this.record.dateCreatedTo, '#dateFrom')) {
            this.domain.downloadReportScope = this;
            this.updateMRUs();
            this.openDownLoadWarningModal();
        }
    }

    downloadReport() {
        let params = this.prepParamsForReport();

        if (!params.caType || params.caType.length == 0) {
            let warningMessage = this.vari[0].PLEASE_SELECT_ATLEAST_ONE_CA_TYPE;
            this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return;
        }
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "PUT", name: 'ca/caResponsePending', fields: params });
    }

    updateMRUs() {
        if (this.record.caPn) {
            this.caResponsePendingService.addMRUEntry('partNumberMRU', this.record.caPn);
        }
        if (this.record.caSupplier) {
            this.caResponsePendingService.addMRUEntry('supplierMRU', this.record.caSupplier);
        }
        if (this.record.caContract) {
            this.caResponsePendingService.addMRUEntry('contractMRU', this.record.caContract);
        }
        if (this.record.caWhoResp) {
            this.caResponsePendingService.addMRUEntry('assignedToMRU', this.record.caWhoResp);
        }
        if (this.record.caProject) {
            this.caResponsePendingService.addMRUEntry('projectMRU', this.record.caProject);
        }
        if (this.record.caProgramcode) {
            this.caResponsePendingService.addMRUEntry('programCodeMRU', this.record.caProgramcode);
        }
        if (this.record.caNumber) {
            this.caResponsePendingService.addMRUEntry('caNumberMRU', this.record.caNumber);
        }
        if (this.record.caCommodity) {
            this.caResponsePendingService.addMRUEntry('commodityCodeMRU', this.record.caCommodity);
        }
        if (this.record.caPo) {
            this.caResponsePendingService.addMRUEntry('poNumberMRU', this.record.caPo);
        }
        if (this.record.caLocation) {
            this.caResponsePendingService.addMRUEntry('locationMRU', this.record.caLocation);
        }
        if (this.record.customerNumber) {
            this.caResponsePendingService.addMRUEntry('customerNumberMRU', this.record.customerNumber);
        }
        if (this.record.caFactoryCode) {
            this.caResponsePendingService.addMRUEntry('factoryCodeMRU', this.record.caFactoryCode);
        }
        if (this.record.workCenter) {
            this.caResponsePendingService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
    }

    prepParamsForReport() {
        let params: CAResponsePendingRequestDTO = {};
        if (this.record.dateCreatedFrom != undefined && this.record.dateCreatedFrom != null) {
            params.dateCreatedFrom = dateToFrmtDate(this.record.dateCreatedFrom);
        }
        if (this.record.dateCreatedTo != undefined && this.record.dateCreatedTo != null) {
            params.dateCreatedTo = dateToFrmtDate(this.record.dateCreatedTo);
        }
        params.caType = this.record.caType;
        params.caStatus = this.record.caStatus;
        params.isIsReportTypePDF = this.domain.reportType == "PDF";
        params.showSqlQuery = this.record.showSqlQuery;
        params.reportOptionResponse = this.record.reportOptionResponse == "T";
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        params.correct = {
            "canumber":       this.record.caNumber != undefined ? this.record.caNumber : "",
            "caPn":           this.record.caPn != undefined ? this.record.caPn : "",
            "caCommodity":    this.record.caCommodity != undefined ? this.record.caCommodity : "",
            "caLocation":     this.record.caLocation != undefined ? this.record.caLocation : "",
            "caWhoResp":      this.record.caWhoResp != undefined ? this.record.caWhoResp : "",
            "caDeptResp":     this.record.caDeptResp != undefined ? this.record.caDeptResp : "",
            "caRecNum":       this.record.caRecNum != undefined ? this.record.caRecNum : "",
            "caPo":           this.record.caPo != undefined ? this.record.caPo : "",
            "caLn":           this.record.caLn != undefined ? this.record.caLn : null,
            "caSupplier":     this.record.caSupplier != undefined ? this.record.caSupplier : "",
            "caFactoryCode":  this.record.caFactoryCode != undefined ? this.record.caFactoryCode : "",
            "customerNumber": this.record.customerNumber != undefined ? this.record.customerNumber : "",
            "caContract":     this.record.caContract != undefined ? this.record.caContract : "",
            "caProject":      this.record.caProject != undefined ? this.record.caProject : "",
            "caPriority":     this.record.caPriority != undefined ? this.record.caPriority : "",
            "caProgramcode":  this.record.caProgramcode != undefined ? this.record.caProgramcode : "",
            "workCenter":     this.record.workCenter != undefined ? this.record.workCenter : "",
            "businessUnit":   this.userData.businessUnit,
            "caSupPn":        this.record.supplierPartNumber,
            "caPnCost":       this.record.partStandardCost,
        };

        if (this.record.caLn != undefined && this.record.caLn != null) {
            params.correct.caLn = this.record.caLn;
        }

        return params;
    }

    setupReport() {
        this.record = {};
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.record.reportOptionResponse = "Y";
        this.domain.reportType = "PDF";
        this.record.reportOptionResponse = "T";
        this.record.includeInactive = false;

        this.record.caStatus = ["WCA"];
        this.includeInactiveChanged();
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
    dateCreatedTo?: any;
    dateCreatedFrom?: any;
    caType?: string[];
    includeInactive?: boolean;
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
    showSqlQuery?: boolean;
    reportOptionResponse?: string;
    caDeptResp?: string;
    caRecNum?: string;
    caLn?: number;
    minPareto?: string;
    caPriority?: string;
    supplierPartNumber?: string;
    partStandardCost?: number; 
}// Missing CommonModule export
