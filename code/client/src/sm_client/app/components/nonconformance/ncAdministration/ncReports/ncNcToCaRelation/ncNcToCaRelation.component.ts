// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {NcNcToCaRelationService} from './ncNcToCaRelation.service';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ProcessFindFormComponent, ProcessFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { NcReportsDomain } from '../ncReports.domain';
import { NcReportsCommonController } from '../ncReportsCommon.controller';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { NcToCaReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncToCaReportRequestDTO.model';
import { openPartNumberFindForm } from 'src/sm_client/app/components/common/partNumberFindForm/partNumberFindForm.controller';

@Component({
	selector: 'nc-nc-to-ca-relation',
    templateUrl: './ncNcToCaRelation.html'
  })
export class NcNcToCaRelation extends NcReportsCommonController implements OnInit, OnDestroy{
    ncNcToCaRelationService: NcNcToCaRelationService;
    dataService: DataService;
    vari: any[];
    domain: NcReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    locationFindFormComponent: LocationFindFormComponent;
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
    processCodeFindForm: ProcessFindFormComponent;
    @ViewChild(ProcessFindFormComponent) set processCodeFindFormInit(element: ProcessFindFormComponent) {
        if(element && this.findFormLoaded.processCode) {
            this.processCodeFindForm = element;
            this.openProcessCodeFindForm();
        }
    }

    record: NcToCaReportRequestDTO;
    partNumberMRUValues: string[];
    ncNumberMRUValues: string[];
    findFormLoaded : {
        locationCode?: boolean,
        processCode?: boolean,
        partNumber?: boolean,
    } = {};

    constructor(ncNcToCaRelationService: NcNcToCaRelationService, dataService: DataService,
        ncReportsDomain: NcReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("ncNcToCaRelation", ncNcToCaRelationService, dataService, messageDialogBoxService, uiRouter, ncReportsDomain, tipSharedService);

        this.domain = ncReportsDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.ncNcToCaRelationService = ncNcToCaRelationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;

        this.record = {};
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.ncNumberMRUValues = this.dataService.getMRUList("ncNumberMRU");
        this.activate();
        this.resetFields();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        super.activate();
    }

    chooseDownloadReportType() {
        this.domain.downloadParams = {method: "PUT", name: 'nc/ncToCaRelation', fields: this.prepParamsForReport()};
        showModal('#downloadCommentsModel');
    }

    // downloadReport() {
    //     hideModal('#downloadCommentsModel');
    //     this.tipDownloadFileComponent
    //     .downloadFileFromServer({method: "PUT", name: 'nc/ncToCaRelation', fields: this.prepParamsForReport()});
    // }

    prepParamsForReport () {
        if (this.record.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
        if (this.record.ncNumber) {
            this.dataService.addMRUEntry('ncNumberMRU', this.record.ncNumber);
        }
        let params : any = {};
        params.businessUnit = this.userData.businessUnit;
        params.ncNumber = this.record.ncNumber ? this.record.ncNumber : "";
        params.ncLocation = this.record.locationCode ? this.record.locationCode : "";
        params.ncPn = this.record.partNumber ? this.record.partNumber : "";
        params.processCode = this.record.processCode ? this.record.processCode : "";
        params.showSqlQuery = this.record.showSqlQuery;
        params.isReportTypePDF = this.domain.reportType.value == "PDF" ? true : false;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        return params;
    }

    resetFields() {
        this.record.ncNumber = null;
        this.record.locationCode = null;
        this.record.partNumber = null;
        this.record.processCode = null;
        this.record.showSqlQuery = false;
        this.domain.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
    }

    //Find Form Start
    openLocationFindForm() {
        if (this.findFormLoaded.locationCode) {
            let findFormParams : any = {};
            findFormParams.moduleType = "NC";
            this.locationFindFormComponent.showFindForm(findFormParams);
        } else {
            this.findFormLoaded.locationCode = true;
        }
    }

    locationFindFormGridClickOK(data: LocationFindFormEvent) {
        this.record.locationCode = data[0].locateCode;
    }

    openPartFind () {
        if (this.findFormLoaded.partNumber) {
            this.partNumberFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.partNumber = true;
        }
    }

    partNumberFindFormGridClickOK ( rowData: PartNumberFindFormEvent ) {
        if (rowData && rowData[0].partNumber) {
            this.record.partNumber = rowData[0].partNumber;
        }
    }

    openProcessCodeFindForm () {
        if (this.findFormLoaded.processCode) {
            this.processCodeFindForm.showFindForm();
        } else {
            this.findFormLoaded.processCode = true;
        }
    }

    processCodeFindFormGridClickOK ( selectedRow: ProcessFindFormEvent ) {
        this.record.processCode = selectedRow[0].processCode;
    }
    //Find Form End
}
