// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import angular from 'angular';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { CAToCHRelationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cAToCHRelationRequestDTO.model';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CaReportsDomain } from '../caReports.domain';
import { CaReportsService } from '../caReports.service';
import { CaReportsCommonController } from '../caReportsCommon.controller';
import { CaReportsToChRelationService } from './caReportsToChRelation.service';

@Component({
	selector: 'ca-reports-to-ch-relation',
    templateUrl: './caReportsToChRelation.html'
  })
export class CaReportsToChRelation extends CaReportsCommonController implements OnInit, OnDestroy{
    dataService: DataService;
    vari: any[];
    domain: CaReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    caReportsToChRelationService: CaReportsToChRelationService;

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    @ViewChild(LocationFindFormComponent) locationFindFormComponent: LocationFindFormComponent;
    partNumberMRUValues: any;
    record: QueryValues;
    
	
    constructor(caReportsToChRelationService: CaReportsToChRelationService, dataService: DataService,
        caReportsDomain: CaReportsDomain, messageDialogBoxService: MessageDialogBoxService, caReportsService: CaReportsService, 
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("caReportsToChRelation", caReportsService, dataService, messageDialogBoxService, uiRouter, caReportsDomain, tipSharedService);

        this.domain = caReportsDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.caReportsToChRelationService = caReportsToChRelationService;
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
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
        this.clearReport();
    }

    clearReport() {
        this.record = {
            "caNumber":     "",
            "caLocation":   "",
            "showSqlQuery": false
        };
        this.domain.reportType = "PDF";
    }

    chooseDownloadReportType() {
        this.domain.downloadReportScope = this;
        this.openDownLoadWarningModal();
    }

    downloadReport() {
        this.tipDownloadFileComponent.downloadFileFromServer({method: "PUT", name: 'ca/caToChRelation', fields: this.prepParamsForReport()});
        this.domain.downloadReportScope = undefined;
    }

    prepParamsForReport () {
        let params: CAToCHRelationRequestDTO = {};
        params.businessUnit = this.userData.businessUnit;
        params.caNumber = this.record.caNumber ? this.record.caNumber : "";
        params.caLocation = this.record.caLocation ? this.record.caLocation : "";
        params.showSqlQuery = this.record.showSqlQuery;
        params.isReportTypePDF = this.domain.reportType == "PDF" ? true : false;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        return params;
    }

    openLocationFindForm() {
        let findFormParams = {'moduleType': "CA"};
        this.locationFindFormComponent.showFindForm(findFormParams);
    }

    locationFindFormOkClicked(data: LocationFindFormEvent) {
        if (data && data[0] && data[0].locateCode) {
            this.record.caLocation = data[0].locateCode;
        }
    }
}

interface QueryValues{
    caNumber: any;
    caLocation: any;
    showSqlQuery: boolean;
}
