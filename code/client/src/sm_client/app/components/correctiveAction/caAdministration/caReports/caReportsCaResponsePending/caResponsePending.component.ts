// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import lodash from 'lodash';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { CAResponsePendingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cAResponsePendingRequestDTO.model';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CommodityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { DepartmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { ReceiverFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/receiverFindForm/receiverFindForm.component';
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


@Component({
	selector: 'ca-response-pending',
    templateUrl: './caResponsePending.html'
  })
export class CaResponsePending extends CaReportsCommonController implements OnInit, OnDestroy{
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

    @ViewChild(LocationFindFormComponent) locationFindFormComponent: LocationFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
    @ViewChild(ProgramFindFormComponent) programFindFormComponent: ProgramFindFormComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindFormComponent: FactoryFindFormComponent;
    @ViewChild(ProjectFindFormComponent) projectFindFormComponent: ProjectFindFormComponent;
    @ViewChild(ContractFindFormComponent) contractFindFormComponent: ContractFindFormComponent;
    @ViewChild(CommodityFindFormComponent) commodityFindFormComponent: CommodityFindFormComponent;
    @ViewChild(DepartmentFindFormComponent) departmentFindFormComponent: DepartmentFindFormComponent;
    @ViewChild(ReceiverFindFormComponent) receiverFindFormComponent: ReceiverFindFormComponent;
    @ViewChild(PoNumberFindFormComponent) poNumberFindFormComponent: PoNumberFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
    @ViewChild(CustomerFindFormComponent) customerFindFormComponent: CustomerFindFormComponent;
    @ViewChild(WorkCenterFindFormComponent) workCenterFindFormComponent: WorkCenterFindFormComponent;
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindFormComponent: ReassigneeFindFormComponent;
    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;

    
    constructor(private caResponsePendingService: CaResponsePendingService, dataService: DataService,
        caReportsDomain: CaReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService, caReportsService: CaReportsService) {
        super("caResponsePending",caReportsService, dataService, messageDialogBoxService, uiRouter, caReportsDomain, tipSharedService);

        this.domain = caReportsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.activate();
        this.setupReport();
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
            this.caTypes = this.domain.allCaTypes;
            this.record.caType = this.domain.allCaTypes;
        } else {
            this.caTypes = this.domain.activeCaTypes;
            this.record.caType = this.domain.activeCaTypes;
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
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "PUT", name: 'ca/caResponsePending', fields: this.prepParamsForReport()});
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
        let status = [];
        for (let i = 0; i < this.record.caStatus.length; i++) {
            status.push(this.record.caStatus[i].value);
        }
        let params: CAResponsePendingRequestDTO = {};
        if (this.record.dateCreatedFrom != undefined && this.record.dateCreatedFrom != null) {
            params.dateCreatedFrom = dateToFrmtDate(this.record.dateCreatedFrom);
        }
        if (this.record.dateCreatedTo != undefined && this.record.dateCreatedTo != null) {
            params.dateCreatedTo = dateToFrmtDate(this.record.dateCreatedTo);
        }
        params.caType = this.record.caType;
        params.caStatus = status ? status : [ 'WCA' ];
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
            "minPareto":      this.record.minPareto,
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
        this.record.minPareto = 0;
        this.domain.reportType = "PDF";
        this.record.reportOptionResponse = "T";
        this.record.includeInactive = false;

        this.record.caStatus = [
            { "value": 'WCA', "text": '{{vm.vari[0].WCA_MULTI_SELECT}}' }
        ];
        this.includeInactiveChanged();
    }

    allOpenCaStatus() {
        this.record.caStatus = [
            { "value": 'WCA', "text": '{{vm.vari[0].WCA_MULTI_SELECT}}' }
        ];
    }

    clearCaStatus() {
        this.record.caStatus = [];
    }

    minQuantity() {
        if (!this.record.minPareto) {
            this.record.minPareto = 0;
        }
    }

    openLocationFindForm() {
        let findFormParams = {'moduleType': "CA"};
        this.locationFindFormComponent.showFindForm(findFormParams);
    }

    locationFindFormOkClicked(selectedRows: LocationFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].locateCode) {
            this.record.caLocation = selectedRows[0].locateCode;
        }
    }

    openPartFind () {
        this.partNumberFindFormComponent.showFindForm();
    }

    partFindFormOkClicked ( rowData: PartNumberFindFormEvent) {
        if (rowData && rowData[0] && rowData[0].partNumber) {
            this.record.caPn = rowData[0].partNumber;
        }
    }

    openProgramFindForm () {
        this.programFindFormComponent.showFindForm();
    }

    programFindFormOkClicked (selectedRows: ProgramFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].programCode) {
            this.record.caProgramcode = selectedRows[0].programCode;
        }
    }

    openFactoryFindForm () {
        this.factoryFindFormComponent.showFindForm();
    }

    factoryFindFormOkClicked (selectedRows: FactoryFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].factoryCode) {
            this.record.caFactoryCode = selectedRows[0].factoryCode;
        }
    }

    openProjectFindForm () {
        this.projectFindFormComponent.showFindForm();
    }

    projectFindFormOkClicked (selectedRows: ProjectFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].project) {
            this.record.caProject = selectedRows[0].project;
            this.record.caContract = selectedRows[0].contract;
            this.record.caPriority = selectedRows[0].priorityRating;
        }
    }

    openContractFindForm () {
        this.contractFindFormComponent.showFindForm();
    }

    contractFindFormOkClicked (selectedRows: ContractFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].contract) {
            this.record.caContract = selectedRows[0].contract;
        }
    }

    openCommodityFindForm () {
        this.commodityFindFormComponent.showFindForm();
    }

    commodityFindFormOkClicked (selectedRows) {
        if (selectedRows && selectedRows[0] && selectedRows[0].commRefNum) {
            this.record.caCommodity = selectedRows[0].commRefNum;
        }
    }

    openReceiverFindForm() {
        this.receiverFindFormComponent.showFindForm();
    }

    receiverFindFormOkClicked(selectedRows) {
        if (selectedRows && selectedRows[0] && selectedRows[0].receiverNum) {
            this.record.caRecNum = selectedRows[0].receiverNum;
        }
    }

    openDepartmentFindForm() {
        this.departmentFindFormComponent.showFindForm();
    }

    departmentFindFormOkClicked(selectedRow) {
        if (selectedRow && selectedRow[0] && selectedRow[0].deptNumber) {
            this.record.caDeptResp = selectedRow[0].deptNumber;
        }
    }

    openPoNumberFindForm () {
        this.poNumberFindFormComponent.showFindForm();
    }

    poNumberFindFormOkClicked (selectedRows: PoNumberFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].poNumber) {
            this.record.caPo = selectedRows[0].poNumber;
        }
    }

    openSupplierFindForm () {
        this.supplierFindFormComponent.showFindForm();
    }

    supplierFindFormOkClicked (selectedRows: SupplierFindFormEvent) {
        if (selectedRows && selectedRows[0].supplierNumber) {
            this.record.caSupplier = selectedRows[0].supplierNumber;
        }
    }

    openCustomerFindForm () {
        this.customerFindFormComponent.showFindForm();
    }

    customerFindFormOkClicked (selectedRows: CustomerFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].customer) {
            this.record.customerNumber = selectedRows[0].customer;
        }
    }

    openWorkCenterFindForm () {
        this.workCenterFindFormComponent.showFindForm();
    }

    workCenterFindFormOkClicked (selectedRows: WorkCenterFindFormEvent) {
        if (selectedRows && selectedRows[0].workCenter) {
            this.record.workCenter = selectedRows[0].workCenter;
        }
    }

    openPersonApprovalGroupFindForm() {
        this.reassigneeFindFormComponent.showPersonApprovalFindForm();
    }

    approvalGroupFindFormGridClickOK(selectedRows) {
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
    includeInactive?: any;
    caPn?: any;
    caSupplier?: any;
    caContract?: any;
    caWhoResp?: any;
    caProject?: any;
    caProgramcode?: any;
    caNumber?: any;
    caCommodity?: any;
    caPo?: any;
    caLocation?: any;
    customerNumber?: any;
    caFactoryCode?: any;
    workCenter?: any;
    caStatus?: any;
    showSqlQuery?: any;
    reportOptionResponse?: string;
    caDeptResp?: any;
    caRecNum?: any;
    caLn?: number;
    minPareto?: any;
    caPriority?: any;
    supplierPartNumber?: any;
    partStandardCost?: number; 
}