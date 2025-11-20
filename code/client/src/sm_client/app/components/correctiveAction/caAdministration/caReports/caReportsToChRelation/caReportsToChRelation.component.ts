'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CAToCHRelationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cAToCHRelationRequestDTO.model';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CaReportsDomain } from '../caReports.domain';
import { CaReportsService } from '../caReports.service';
import { CaReportsCommonController } from '../caReportsCommon.controller';
import { CaReportsToChRelationService } from './caReportsToChRelation.service';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'ca-reports-to-ch-relation',
    templateUrl: './caReportsToChRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDownloadFileComponent,
        LocationFindFormComponent,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ],    
  })
export class CaReportsToChRelation extends CaReportsCommonController implements OnInit, OnDestroy{
    findFormLoaded: {
        location?: boolean;
    } = {};
    partNumberMRUValues: string[];
    record: QueryValues;

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    locationFindFormComponent: LocationFindFormComponent;
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        if(element && this.findFormLoaded.location) {
            this.locationFindFormComponent = element;
            this.openLocationFindForm;
        }
    }
    
    constructor(private caReportsToChRelationService: CaReportsToChRelationService, angularDataService: AngularDataService,
        caReportsDomain: CaReportsDomain, messageDialogBoxService: MessageDialogBoxService, caReportsService: CaReportsService, 
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("caReportsToChRelation", caReportsService, angularDataService, messageDialogBoxService, navigationService, caReportsDomain, tipSharedService, router);

        this.domain = caReportsDomain;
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
        if (this.findFormLoaded.location) {
            let findFormParams = {'moduleType': "CA"};
            this.locationFindFormComponent.showFindForm(findFormParams);
        } else {
            this.findFormLoaded.location = true;
        }
    }

    locationFindFormOkClicked(data: LocationFindFormEvent) {
        if (data && data[0] && data[0].locateCode) {
            this.record.caLocation = data[0].locateCode;
        }
    }
}

interface QueryValues{
    caNumber?: string;
    caLocation?: string;
    showSqlQuery?: boolean;
}
