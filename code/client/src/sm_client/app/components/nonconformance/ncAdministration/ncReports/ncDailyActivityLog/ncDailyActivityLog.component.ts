// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';


import {UIRouter} from '@uirouter/angular';
import angular from 'angular';
import lodash from 'lodash';
import moment from 'moment';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NCDailyActivityLogRequestDTO } from 'src/sm_client/app/common/dataservice/dto/nCDailyActivityLogRequestDTO.model';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { openContractFindForm } from 'src/sm_client/app/components/common/contractFindForm/contractFindForm.controller';
import { downloadFileFromServer } from 'src/sm_client/app/components/common/downloadFile/downloadFile.controller';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { openFactoryFindForm } from 'src/sm_client/app/components/common/factoryFindForm/factoryFindForm.controller';
import { ContractFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { FactoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { LocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ProgramFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { ProjectFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { openLocationFindForm } from 'src/sm_client/app/components/common/locationFindForm/locationFindForm.controller';
import { openLoginIdFindForm } from 'src/sm_client/app/components/common/loginIdFindForm/loginIdFindForm.controller';
import { openPartNumberFindForm } from 'src/sm_client/app/components/common/partNumberFindForm/partNumberFindForm.controller';
import { openProgramFindForm } from 'src/sm_client/app/components/common/programFindForm/programFindForm.controller';
import { openProjectFindForm } from 'src/sm_client/app/components/common/projectFindForm/projectFindForm.controller';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { NcReportsDomain } from '../ncReports.domain';
import { NcReportsCommonController } from '../ncReportsCommon.controller';
import { NcDailyActivityLogService } from './ncDailyActivityLog.service';


@Component({
	selector: 'nc-daily-activity-log',
    templateUrl: './ncDailyActivityLog.html'
  })
export class NcDailyActivityLog extends NcReportsCommonController implements OnInit, OnDestroy{
    ncDailyActivityLogService: NcDailyActivityLogService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: NcReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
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
    contractFindFormComponent = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindFormComponent.componentSetter(element);
    }

    record: NCDailyActivityLogRequestDTO;
    partNumberMRUValues: string[];
    ncTypes: string[];

    constructor(ncDailyActivityLogService: NcDailyActivityLogService, angularDataService: AngularDataService,
        ncReportsDomain: NcReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("ncDailyActivityLog", ncDailyActivityLogService, angularDataService,  messageDialogBoxService, uiRouter, ncReportsDomain, tipSharedService);

        this.domain = ncReportsDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.ncDailyActivityLogService = ncDailyActivityLogService;
        this.vari = this.angularDataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.record = {};
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.activate();
        this.resetFields();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        super.activate();
        this.ncTypes = [];
        this.getNcTypes().then(() => {
            this.ncTypes = this.domain.activeNcTypes;
            this.record.ncType = lodash.cloneDeep(this.ncTypes);
        });
    }

    isValid(record) {
        if (this.validateDateRange(record.dateFrom,record.dateTo) < 0) {
            return false;
        }
        return true;
    }

    downloadReport() {
        if (this.record.dateFrom && this.record.dateTo && !this.isValid(this.record)) {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, MESSAGE_DIALOG_BOX.OK);
            return ;
        }
        this.domain.downloadParams = {method: "PUT", name: 'nc/dailyActivityLog', fields: this.prepParamsForReport()};
        this.domain.tipDownloadFileComponent
        .downloadFileFromServer(this.domain.downloadParams);
    }

    prepParamsForReport () {
        if (this.record.partNumber) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
        let params : NCDailyActivityLogRequestDTO = {};
        //params.casn = this.casn;
        params.businessUnit = this.userData.businessUnit;
        params.selectedNcType = this.record.ncType;
        params.dateFrom = this.record.dateFrom ? dateToFrmtDate(this.record.dateFrom) : null;
        params.dateTo = this.record.dateTo ? dateToFrmtDate(this.record.dateTo) : null;
        params.ncLocation = this.record.locationCode ? this.record.locationCode : "";
        params.ncPn = this.record.partNumber ? this.record.partNumber : "";
        params.ncProgramcode = this.record.programCode ? this.record.programCode : "";
        params.ncFactoryCode = this.record.factoryCode ? this.record.factoryCode : "";
        params.ncProject = this.record.project ? this.record.project : "";
        params.ncContract = this.record.contract ? this.record.contract : "";
        params.ncWhoResp = this.record.assignedTo ? this.record.assignedTo : "";
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;

        return params;
    }

    resetFields() {
        this.record.locationCode = null;
        this.record.partNumber = null;
        this.record.programCode = null;
        this.record.factoryCode = null;
        this.record.project = null;
        this.record.contract = null;
        this.record.assignedTo = null;

        this.record.dateTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 7);
        this.record.dateFrom = fromDate;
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
        this.record.locationCode = data[0].locateCode;
    }

    openPartFind () {
        this.partNumberFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    partNumberFindFormGridClickOK ( rowData ) {
        if (rowData && rowData[0].partNumber) {
            this.record.partNumber = rowData[0].partNumber;
        }
    }

    openProgramFindForm () {
        this.programFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    programFindFormGridClickOK ( selectedRow ) {
        this.record.programCode = selectedRow[0].programCode;
    }

    openFactoryFindForm () {
        this.factoryFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        this.record.factoryCode = selectedRow[0].factoryCode;
    }

    openProjectFindForm () {
        this.projectFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    projectFindFormGridClickOK ( selectedRow ) {
        this.record.project = selectedRow[0].project;
        this.record.contract = selectedRow[0].contract;
        this.record.priorityRating = selectedRow[0].priorityRating;
    }

    openContractFindForm () {
        this.contractFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    contractFindFormGridClickOK ( selectedRow ) {
        this.record.contract = selectedRow[0].contract;
    }

    openLoginIdForm() {
        this.loginIdFindFormComponent.loadComponent()
        .then(component => {
            component.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(selectedRowsData) {
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.record.assignedTo = selectedRowsData[0].loginId;
        }
    }
}

