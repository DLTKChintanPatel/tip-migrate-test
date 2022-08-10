// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';


import {UIRouter} from '@uirouter/angular';
import {NcNcToChRelationService} from './ncNcToChRelation.service';

import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { NcReportsCommonController } from '../ncReportsCommon.controller';
import angular from 'angular';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { downloadFileFromServer } from 'src/sm_client/app/components/common/downloadFile/downloadFile.controller';
import { openLocationFindForm } from 'src/sm_client/app/components/common/locationFindForm/locationFindForm.controller';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { NcReportsDomain } from '../ncReports.domain';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { NCToCHRelationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/nCToCHRelationRequestDTO.model';

@Component({
	selector: 'nc-nc-to-ch-relation',
    templateUrl: './ncNcToChRelation.html'
  })
export class NcNcToChRelation extends NcReportsCommonController implements OnInit, OnDestroy{
    ncNcToChRelationService: NcNcToChRelationService;
    dataService: DataService;
    vari: any[];
    domain: NcReportsDomain;
    findFormLoaded : {
        locateCode?: boolean,
    } = {};
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    // @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    locationFindFormComponent: LocationFindFormComponent;
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        if(element && this.findFormLoaded.locateCode) {
            this.locationFindFormComponent = element;
            this.openLocationFindForm();
        }
    }
    record: NCToCHRelationRequestDTO;
    ncNumberMRUValues: string[];
    constructor(ncNcToChRelationService: NcNcToChRelationService, dataService: DataService,
        ncReportsDomain: NcReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("ncNcToChRelation", ncNcToChRelationService, dataService, messageDialogBoxService, uiRouter, ncReportsDomain, tipSharedService);

        this.domain = ncReportsDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.ncNcToChRelationService = ncNcToChRelationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
        this.record = {};
        this.activate();
        this.resetFields();
        this.ncNumberMRUValues = this.dataService.getMRUList("ncNumberMRU");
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
        this.domain.downloadParams = {method: "PUT", name: 'nc/ncToChRelation', fields: this.prepParamsForReport()};
        showModal('#downloadCommentsModel');
    }

    // downloadReport() {
    //     hideModal('#downloadCommentsModel');
    //     this.tipDownloadFileComponent
    //     .downloadFileFromServer({method: "PUT", name: 'nc/ncToChRelation', fields: this.prepParamsForReport()});
    // }

    prepParamsForReport () {
        if (this.record.ncNumber) {
            this.dataService.addMRUEntry('ncNumberMRU', this.record.ncNumber);
        }
        let params : NCToCHRelationRequestDTO = {};
        params.businessUnit = this.userData.businessUnit;
        params.ncNumber = this.record.ncNumber ? this.record.ncNumber : "";
        params.ncLocation = this.record.locationCode ? this.record.locationCode : "";
        params.showSqlQuery = this.record.showSqlQuery;
        params.isReportTypePDF = this.domain.reportType.value == "PDF" ? true : false;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        return params;
    }

    resetFields() {
        this.record.ncNumber = null;
        this.record.locationCode = null;
        this.record.showSqlQuery = false;
        this.domain.reportType = { 'value': 'PDF', 'text': this.vari[0].PDF_FILE };
    }

    //Find Form Start
    openLocationFindForm() {
        if (this.findFormLoaded.locateCode) {
            let findFormParams : any = {};
            findFormParams.moduleType = "NC";
            this.locationFindFormComponent.showFindForm(findFormParams);
        } else {
            this.findFormLoaded.locateCode = true;
        }
    }

    locationFindFormGridClickOK(data: LocationFindFormEvent) {
        this.record.locationCode = data[0].locateCode;
    }
    //Find Form End
}

