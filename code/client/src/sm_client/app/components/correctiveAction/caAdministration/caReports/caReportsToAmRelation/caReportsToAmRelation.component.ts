// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { CAToAMRelationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cAToAMRelationRequestDTO.model';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CaReportsDomain } from '../caReports.domain';
import { CaReportsService } from '../caReports.service';
import { CaReportsCommonController } from '../caReportsCommon.controller';
import {CaReportsToAmRelationService} from './caReportsToAmRelation.service';

@Component({
	selector: 'ca-reports-to-am-relation',
    templateUrl: './caReportsToAmRelation.html'
  })
export class CaReportsToAmRelation extends CaReportsCommonController implements OnInit, OnDestroy{
    caReportsToAmRelationService: CaReportsToAmRelationService;
    domain: CaReportsDomain;
    record: QueryValues;
    partNumberMRUValues: string[];
    
    @ViewChild(LocationFindFormComponent) locationFindFormComponent: LocationFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;
    
    constructor(caReportsToAmRelationService: CaReportsToAmRelationService, dataService: DataService,
        caReportsDomain: CaReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService, caReportsSevice: CaReportsService) {
        super("caReportsToAmRelation", caReportsSevice, dataService, messageDialogBoxService, uiRouter, caReportsDomain, tipSharedService);

        this.domain = caReportsDomain;
        this.caReportsToAmRelationService = caReportsToAmRelationService;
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
        this.partNumberMRUValues = this.caReportsToAmRelationService.getMRUList('partNumberMRU');
        this.clearReport();
    }

    clearReport() {
        this.record = {
            "caNumber":     "",
            "caLocation":   "",
            "caPartNumber": "",
            "showSqlQuery": false,
        };
        this.domain.reportType =  "PDF";
    }
    resetFields() {
        this.record.caNumber = null;
        this.record.caLocation = null;
        this.record.caPartNumber = null;
        this.record.showSqlQuery = false;
        this.domain.reportType = "PDF";
    }
    chooseDownloadReportType() {
        this.domain.downloadReportScope = this;
        this.openDownLoadWarningModal();
    }

    downloadReport() {
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "PUT", name: 'ca/caToAmRelation', fields: this.prepParamsForReport()});
    }

    prepParamsForReport() {
        if (this.record.caPartNumber) {
            this.caReportsToAmRelationService.addMRUEntry('partNumberMRU', this.record.caPartNumber);
        }
        let params: CAToAMRelationRequestDTO = {};
        params.businessUnit = this.userData.businessUnit;
        params.caNumber = this.record.caNumber ? this.record.caNumber : "";
        params.caLocation = this.record.caLocation ? this.record.caLocation : "";
        params.caPartNumber = this.record.caPartNumber ? this.record.caPartNumber : "";
        params.showSqlQuery = this.record.showSqlQuery;
        params.isReportTypePDF = this.domain.reportType == "PDF" ? true : false;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap as Map<String, Set<string>>;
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

    openPartNumberFindForm() {
        this.partNumberFindFormComponent.showFindForm();
    }

    partFindFormOkClicked(rowData: PartNumberFindFormEvent) {
        if (rowData && rowData[0] && rowData[0].partNumber) {
            this.record.caPartNumber = rowData[0].partNumber;
        }
    }
}

interface QueryValues{
    caNumber?: string;
    caLocation?: string;
    caPartNumber?: string;
    showSqlQuery?: boolean;
}
