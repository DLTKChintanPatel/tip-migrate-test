'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import {CaReportsToNcRelationService} from './caReportsToNcRelation.service';
import MessageDialogBoxService from "../../../../messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {CaReportsCommonController} from "../caReportsCommon.controller";
import {CaReportsService} from "../caReports.service";
import {CaReportsDomain} from "../caReports.domain";
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { CAToNCRelationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cAToNCRelationRequestDTO.model';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'ca-reports-to-nc-relation',
    templateUrl: './caReportsToNcRelation.html',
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
export class CaReportsToNcRelation extends CaReportsCommonController implements OnInit, OnDestroy{
    domain: CaReportsDomain;
    partNumberMRUValues: string[];
    record: QueryValues = {};
    findFormLoaded: {
        partNumber?: boolean;
        location?: boolean;
    } = {};

    locationFindFormComponent: LocationFindFormComponent;
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        if (element && this.findFormLoaded.location) {
            this.locationFindFormComponent = element;
            this.openLocationFindForm();
        }
    }

    partNumberFindFormComponent: PartNumberFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        if(element && this.findFormLoaded.partNumber) {
            this.partNumberFindFormComponent = element;
            this.openPartNumberFindForm();
        }
    }
    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;

    constructor(private caReportsToNcRelationService: CaReportsToNcRelationService, angularDataService: AngularDataService,
        caReportsDomain: CaReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, caReportsSrvice: CaReportsService, router: Router) {
        super("caReportsToNcRelation", caReportsSrvice, angularDataService, messageDialogBoxService, navigationService, caReportsDomain, tipSharedService, router);

        this.domain = caReportsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.partNumberMRUValues = this.caReportsToNcRelationService.getMRUList('partNumberMRU');
        this.clearReport();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearReport() {
        this.record = {
            "caNumber":     "",
            "caLocation":   "",
            "caPartNumber": "",
            "showSqlQuery": false,
        };
        this.domain.reportType = 'PDF';
    }

    prepParamsForReport() {
        let params: CAToNCRelationRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "caNumber": this.record.caNumber,
            "caLocation": this.record.caLocation,
            "caPartNumber": this.record.caPartNumber,
            "showSqlQuery": this.record.showSqlQuery,
            "isReportTypePDF": this.domain.reportType == "PDF",
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };
        return params;
    }

    updateMRUs() {
        if (this.record.caPartNumber) {
            this.caReportsToNcRelationService.addMRUEntry('partNumberMRU', this.record.caPartNumber);
        }
    }

    triggerReport () {
        this.domain.downloadReportScope = this;
        this.updateMRUs();
        this.openDownLoadWarningModal();
    }

    downloadReport () {
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "PUT", name: 'ca/CAtoNCRelation', fields: this.prepParamsForReport()});
    }

    openLocationFindForm() {
        if (this.findFormLoaded.location) {
            let findFormParams = {'moduleType': "CA"};
            this.locationFindFormComponent.showFindForm(findFormParams);
        } else {
            this.findFormLoaded.location = true;
        }
    }

    locationFindFormOkClicked(selectedRows: LocationFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].locateCode) {
            this.record.caLocation = selectedRows[0].locateCode;
        }
    }

    openPartNumberFindForm() {
        if(this.findFormLoaded.partNumber) {
            this.partNumberFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.partNumber = true;
        }
    }

    partFindFormOkClicked( rowData: PartNumberFindFormEvent) {
        if (rowData && rowData[0] && rowData[0].partNumber) {
            this.record.caPartNumber = rowData[0].partNumber;
        }
    }
}

interface QueryValues {
    caNumber?: string;
    caLocation?: string;
    caPartNumber?: string,
    showSqlQuery?: boolean;
}
