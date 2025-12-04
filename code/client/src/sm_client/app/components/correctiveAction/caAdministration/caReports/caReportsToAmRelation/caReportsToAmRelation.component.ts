'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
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
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'ca-reports-to-am-relation',
    templateUrl: './caReportsToAmRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipDownloadFileComponent,
        LocationFindFormComponent,
        PartNumberFindFormComponent,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule
    ],    
  })
export class CaReportsToAmRelation extends CaReportsCommonController implements OnInit, OnDestroy{
    findFormLoaded: {
        location?: boolean;
        partNumber?: boolean;
    } = {};
    domain: CaReportsDomain;
    record: QueryValues;
    partNumberMRUValues: string[];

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
            this.openPartNumberFindForm();
        }
    }
    
    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;
    
    constructor(private caReportsToAmRelationService: CaReportsToAmRelationService, angularDataService: AngularDataService,
        caReportsDomain: CaReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, caReportsSevice: CaReportsService, router: Router) {
        super("caReportsToAmRelation", caReportsSevice, angularDataService, messageDialogBoxService, navigationService, caReportsDomain, tipSharedService, router);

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
        this.record.caNumber = "";
        this.record.caLocation = "";
        this.record.caPartNumber = "";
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
        params.caNumber = this.record.caNumber;
        params.caLocation = this.record.caLocation;
        params.caPartNumber = this.record.caPartNumber;
        params.showSqlQuery = this.record.showSqlQuery;
        params.isReportTypePDF = this.domain.reportType == "PDF";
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

    openPartNumberFindForm() {
        if (this.findFormLoaded.partNumber) {
            this.partNumberFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.partNumber = true;
        }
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
