// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {CaReportsLateLetterService} from './caReportsLateLetter.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { CaReportsService } from '../caReports.service';
import { CaReportsCommonController } from '../caReportsCommon.controller';
import { CaReportsDomain } from '../caReports.domain';
import lodash from 'lodash';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { CaLateLetterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caLateLetterRequestDTO.model';


@Component({
	selector: 'ca-reports-late-letter',
    templateUrl: './caReportsLateLetter.html'
  })
export class CaReportsLateLetter extends CaReportsCommonController implements OnInit, OnDestroy{
    caReportsLateLetterService: CaReportsLateLetterService;
    dataService: DataService;
    vari: any[];
    domain: CaReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    record: (QueryValues) = {};
    siteCodes: string[];
    partNumberMRUValues: any;
    supplierMRUValues: any;
    contractMRUValues: any;
    assignedToMRUValues: any;
    projectMRUValues: any;
    programCodeMRUValues: any;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(LocationFindFormComponent) locationFindFormComponent: LocationFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
    @ViewChild(ProgramFindFormComponent) programFindFormComponent: ProgramFindFormComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindFormComponent: FactoryFindFormComponent;
    @ViewChild(ProjectFindFormComponent) projectFindFormComponent: ProjectFindFormComponent;
    @ViewChild(ContractFindFormComponent) contractFindFormComponent: ContractFindFormComponent;
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent;
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindFormComponent: ReassigneeFindFormComponent;
    
	
    constructor(caReportsLateLetterService: CaReportsLateLetterService, dataService: DataService,
        caReportsDomain: CaReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService, caReportsService: CaReportsService) {
        super("caReportsLateLetter", caReportsService, dataService, messageDialogBoxService, uiRouter, caReportsDomain, tipSharedService);

        this.domain = caReportsDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.caReportsLateLetterService = caReportsLateLetterService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.record = {};
        this.siteCodes = [ '' ];
        this.setupReport();
        this.updateSiteCode();
        this.partNumberMRUValues = this.caReportsLateLetterService.getMRUList('partNumberMRU');
        this.supplierMRUValues = this.caReportsLateLetterService.getMRUList('supplierMRU');
        this.contractMRUValues = this.caReportsLateLetterService.getMRUList('contractMRU');
        this.assignedToMRUValues = this.caReportsLateLetterService.getMRUList('assignedToMRU');
        this.projectMRUValues = this.caReportsLateLetterService.getMRUList('projectMRU');
        this.programCodeMRUValues = this.caReportsLateLetterService.getMRUList('programCodeMRU');
    }

    triggerReport() {
        this.updateMRUs();
        this.downloadReport();
    }

    downloadReport () {
        this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'ca/lateLetter', fields: this.prepParamsForReport()});
    }

    updateMRUs () {
        if (this.record.caPn) {
            this.caReportsLateLetterService.addMRUEntry('partNumberMRU', this.record.caPn);
        }
        if (this.record.caSupplier) {
            this.caReportsLateLetterService.addMRUEntry('supplierMRU', this.record.caSupplier);
        }
        if (this.record.caContract) {
            this.caReportsLateLetterService.addMRUEntry('contractMRU', this.record.caContract);
        }
        if (this.record.caWhoResp) {
            this.caReportsLateLetterService.addMRUEntry('assignedToMRU', this.record.caWhoResp);
        }
        if (this.record.caProject) {
            this.caReportsLateLetterService.addMRUEntry('projectMRU', this.record.caProject);
        }
        if (this.record.caProgramcode) {
            this.caReportsLateLetterService.addMRUEntry('programCodeMRU', this.record.caProgramcode);
        }
    }

    prepParamsForReport () {
        let params: CaLateLetterRequestDTO = {
            "caType":              this.record.caType != undefined ? this.record.caType : "",
            "canumber":            this.record.caNumber != undefined ? this.record.caNumber : "",
            "siteCode":            this.record.siteCode != undefined ? this.record.siteCode : "",
            "caPn":                this.record.caPn != undefined ? this.record.caPn : "",
            "caLocation":          this.record.caLocation != undefined ? this.record.caLocation : "",
            "caWhoResp":           this.record.caWhoResp != undefined ? this.record.caWhoResp : "",
            "caSupplier":          this.record.caSupplier != undefined ? this.record.caSupplier : "",
            "caFactoryCode":       this.record.caFactoryCode != undefined ? this.record.caFactoryCode : "",
            "caContract":          this.record.caContract != undefined ? this.record.caContract : "",
            "caProject":           this.record.caProject != undefined ? this.record.caProject : "",
            "caPriority":          this.record.caPriority != undefined ? this.record.caPriority : "",
            "caProgramcode":       this.record.caProgramcode != undefined ? this.record.caProgramcode : "",
            "actionLetter":        this.record.actionLetter == 'T' ? true : false,
            "includeImage":        this.record.includeImage,
            "businessUnit":        this.userData.businessUnit,
            "caSupPn":             this.record.caSupPn ? this.record.caSupPn : "",
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };

        return params;
    }

    updateSiteCode () {
        this.siteCodes = [ '' ];
        if (this.userData.restrictSupplier) {
            let supplier = this.record.caSupplier;
            for (var i in this.userData.supplierSiteCodeMap[supplier]) {
                this.siteCodes.push(this.userData.supplierSiteCodeMap[supplier][i]);
            }
        } else {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.record && this.record.caSupplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.record.caSupplier
            };
            this.caReportsLateLetterService.getSupplierName(params).subscribe(data => {
                this.siteCodes = lodash.get(data, 'siteCodeList', []);
                if (this.siteCodes && this.record.siteCode && this.siteCodes.indexOf(this.record.siteCode) < 0) {
                    this.record.siteCode = "";
                }
            });
        }
    }

    setupReport() {
        this.record = {};
        this.record.actionLetter = 'F';
        this.record.includeImage = true;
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

    partFindFormOkClicked (selectedRows: PartNumberFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].partNumber) {
            this.record.caPn = selectedRows[0].partNumber;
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

    openSupplierFindForm () {
        this.supplierFindFormComponent.showFindForm();
    }

    supplierFindFormOkClicked (selectedRows: SupplierFindFormEvent) {
        if (selectedRows && selectedRows[0].supplierNumber) {
            this.record.caSupplier = selectedRows[0].supplierNumber;
            this.updateSiteCode();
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
    caPn?: string;
    caSupplier?: string;
    caContract?: string;
    caWhoResp?: string;
    caProject?: string;
    caProgramcode?: string;
    caType?: string;
    caNumber?: string;
    siteCode?: string;
    caLocation?: string;
    caFactoryCode?: string;
    caPriority?: string;
    actionLetter?: string;
    includeImage?: boolean;
    caSupPn?: string;
}
