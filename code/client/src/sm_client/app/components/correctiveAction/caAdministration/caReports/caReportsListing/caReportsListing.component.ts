// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {CaReportsListingService} from './caReportsListing.service';
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import DataService from "../../../../../common/dataservice/dataService";
import {CaReportsCommonController} from "../caReportsCommon.controller";
import {CaReportsService} from "../caReports.service";
import {CaReportsDomain} from "../caReports.domain";
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDate } from "../../../../../utils/dateUtils";
import lodash from 'lodash';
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
import { CaListingReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caListingReportRequestDTO.model';

@Component({
	selector: 'ca-reports-listing',
    templateUrl: './caReportsListing.html'
  })
export class CaReportsListing extends CaReportsCommonController implements OnInit, OnDestroy {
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

    @ViewChild(LocationFindFormComponent) locationFindFormComponent: LocationFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
    @ViewChild(ProgramFindFormComponent) programFindFormComponent: ProgramFindFormComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindFormComponent: FactoryFindFormComponent;
    @ViewChild(ProjectFindFormComponent) projectFindFormComponent: ProjectFindFormComponent;
    @ViewChild(ContractFindFormComponent) contractFindFormComponent: ContractFindFormComponent;
    @ViewChild(CommodityFindFormComponent) commodityFindFormComponent: CommodityFindFormComponent;
    @ViewChild(PoNumberFindFormComponent) poNumberFindFormComponent: PoNumberFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
    @ViewChild(CustomerFindFormComponent) customerFindFormComponent: CustomerFindFormComponent;
    @ViewChild(WorkCenterFindFormComponent) workCenterFindFormComponent: WorkCenterFindFormComponent;
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindFormComponent: ReassigneeFindFormComponent;
    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;


    constructor(private caReportsListingService: CaReportsListingService, dataService: DataService,
        caReportsDomain: CaReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService, caReportsSrvice: CaReportsService) {
        super("caReportsListing", caReportsSrvice, dataService, messageDialogBoxService, uiRouter, caReportsDomain, tipSharedService);

        this.domain = caReportsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.setupReport();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.caNumberMRUValues = this.caReportsListingService.getMRUList('caNumberMRU');
        this.partNumberMRUValues = this.caReportsListingService.getMRUList('partNumberMRU');
        this.commodityCodeMRUValues = this.caReportsListingService.getMRUList('commodityCodeMRU');
        this.poNumberMRUValues = this.caReportsListingService.getMRUList('poNumberMRU');
        this.locationMRUValues = this.caReportsListingService.getMRUList('locationMRU');
        this.supplierMRUValues = this.caReportsListingService.getMRUList('supplierMRU');
        this.customerNumberMRUValues = this.caReportsListingService.getMRUList('customerNumberMRU');
        this.contractMRUValues = this.caReportsListingService.getMRUList('contractMRU');
        this.factoryCodeMRUValues = this.caReportsListingService.getMRUList('factoryCodeMRU');
        this.assignedToMRUValues = this.caReportsListingService.getMRUList('assignedToMRU');
        this.projectMRUValues = this.caReportsListingService.getMRUList('projectMRU');
        this.programCodeMRUValues = this.caReportsListingService.getMRUList('programCodeMRU');
        this.workCenterMRUValues = this.caReportsListingService.getMRUList('workCenterMRU');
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
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "PUT", name: 'ca/listingReport', fields: this.prepParamsForReport()});
    }

    updateMRUs () {
        if (this.record.caPn) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.caPn);
        }
        if (this.record.caSupplier) {
            this.dataService.addMRUEntry('supplierMRU', this.record.caSupplier);
        }
        if (this.record.caContract) {
            this.dataService.addMRUEntry('contractMRU', this.record.caContract);
        }
        if (this.record.caWhoResp) {
            this.dataService.addMRUEntry('assignedToMRU', this.record.caWhoResp);
        }
        if (this.record.caProject) {
            this.dataService.addMRUEntry('projectMRU', this.record.caProject);
        }
        if (this.record.caProgramcode) {
            this.dataService.addMRUEntry('programCodeMRU', this.record.caProgramcode);
        }
        if (this.record.caNumber) {
            this.dataService.addMRUEntry('caNumberMRU', this.record.caNumber);
        }
        if (this.record.caCommodity) {
            this.dataService.addMRUEntry('commodityCodeMRU', this.record.caCommodity);
        }
        if (this.record.caPo) {
            this.dataService.addMRUEntry('poNumberMRU', this.record.caPo);
        }
        if (this.record.caLocation) {
            this.dataService.addMRUEntry('locationMRU', this.record.caLocation);
        }
        if (this.record.customerNumber) {
            this.dataService.addMRUEntry('customerNumberMRU', this.record.customerNumber);
        }
        if (this.record.caFactoryCode) {
            this.dataService.addMRUEntry('factoryCodeMRU', this.record.caFactoryCode);
        }
        if (this.record.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.record.workCenter);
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
        let params: CaListingReportRequestDTO = {
            "caTypes":              this.record.caType,
            "canumber":             this.record.caNumber != undefined ? this.record.caNumber : "",
            "caPn":                 this.record.caPn != undefined ? this.record.caPn : "",
            "caCommodity":          this.record.caCommodity != undefined ? this.record.caCommodity : "",
            "caLocation":           this.record.caLocation != undefined ? this.record.caLocation : "",
            "caWhoResp":            this.record.caWhoResp != undefined ? this.record.caWhoResp : "",
            "caPo":                 this.record.caPo != undefined ? this.record.caPo : "",
            "caSupplier":           this.record.caSupplier != undefined ? this.record.caSupplier : "",
            "caSupPn":              this.record.caSupplierPartNumber != undefined ? this.record.caSupplierPartNumber : "",
            "factoryCode":          this.record.caFactoryCode != undefined ? this.record.caFactoryCode : "",
            "customerNumber":       this.record.customerNumber != undefined ? this.record.customerNumber : "",
            "caContract":           this.record.caContract != undefined ? this.record.caContract : "",
            "caProject":            this.record.caProject != undefined ? this.record.caProject : "",
            "caPriority":           this.record.caPriority != undefined ? this.record.caPriority : "",
            "caProgramcode":        this.record.caProgramcode != undefined ? this.record.caProgramcode : "",
            "workCenter":           this.record.workCenter != undefined ? this.record.workCenter : "",
            "caStatuses":           this.record.caStatus,
            "showSqlQueryOnReport": this.record.showSqlQueryOnReport,
            "businessUnit":         this.userData.businessUnit,
            "exportType":           this.domain.reportType,
            "supplierSiteCodeMap":  this.userData.supplierSiteCodeMap,
            "caDateCreatFrom":      dateToFrmtDate(this.record.dateCreatedFrom),
            "caDateCreatTo":        dateToFrmtDate(this.record.dateCreatedTo),
            "caLn":                 this.record.caLn,
            "partStdCost":          this.record.caPartStandardCost
        };
        return params;
    }

    setupReport() {
        this.record = {};
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.record.showSqlQueryOnReport = false;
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

    commodityFindFormOkClicked (selectedRows: CommodityFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].commRefNum) {
            this.record.caCommodity = selectedRows[0].commRefNum;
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
    showSqlQueryOnReport?: boolean;
    caLn?: number;
    caSupplierPartNumber?: string;
    caPnCost?: number;
}

interface CaStatus {
    value?: string;
    text?: string;
}
