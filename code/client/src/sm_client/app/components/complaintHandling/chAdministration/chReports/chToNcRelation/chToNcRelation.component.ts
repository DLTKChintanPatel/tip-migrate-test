import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ChReportsDomain } from "../chReports.domain";
import { ChToNcRelationService } from "./chToNcRelation.service";
import { ChReportsCommonController } from "../chReportsCommon.controller";
import { TipDownloadFileComponent } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component";
import { LocationFindFormComponent, LocationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { ChReportsService } from "../chReports.service";
import { ChToRelationReportRequestDTO } from "src/sm_client/app/common/dataservice/dto/chToRelationReportRequestDTO.model";

@Component({
	selector: 'ch-to-nc-relation',
	templateUrl: './chToNcRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDownloadFileComponent,
        FormsModule,
        LocationFindFormModule
    ],
})
export class ChToNcRelation extends ChReportsCommonController implements OnInit, OnDestroy {

    chToNcRelationService: ChToNcRelationService;
    chNumberMRUValues: string[];
    location: string;
    showSql: boolean;
    domain: ChReportsDomain;
    findFormLoaded: {
        location: boolean,
    } = { location: false }
    locationFindFormComponent: LocationFindFormComponent;

    @ViewChild(TipDownloadFileComponent) downloadFile: TipDownloadFileComponent;
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        if(element && this.findFormLoaded.location) {
            this.locationFindFormComponent = element;
            this.findLocation();
        }
    }

    constructor(chToNcRelationService: ChToNcRelationService, angularDataService: AngularDataService, navigationService: NavigationService, chReportsDomain: ChReportsDomain, chReportsService: ChReportsService, tipSharedService: TipSharedService, router: Router) {
        super('chToNcRelation', angularDataService, chReportsService, navigationService, chReportsDomain, tipSharedService, router);

        this.chToNcRelationService = chToNcRelationService;
        this.domain = chReportsDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.chNumberMRUValues = this.getMRUList('chNumberMRU');
        this.setupReport();
    }

    setupReport() {
        this.domain.chNumber = "";
        this.location = "";
        this.showSql = false;
    }

    triggerReport() {
        this.validateChNumber()
            .then(pass => {
                if (pass) {
                    this.updateMRUs();
                    this.doReportDownload();
                }
            });
    }

    doReportDownload() {
        let params : ChToRelationReportRequestDTO = {
            "chnumber": this.domain.chNumber,
            "businessUnit": this.userData.businessUnit,
            "location": this.location,
            "showSql": this.showSql
        };
        
        this.downloadFile.downloadFileFromServer({name: 'ch/getNcRelationReport', method: 'PUT', fields: params});

    }

    updateMRUs () {
        if (this.domain.chNumber) {
            this.addMRUEntry('chNumberMRU', this.domain.chNumber);
        }
    }

    findLocation() {
        if(this.findFormLoaded.location) {
            this.locationFindFormComponent.showFindForm();
        }
        else {
            this.findFormLoaded.location = true;
        }
    }

    locationFindFormGridClickOK(rows: LocationFindFormEvent) {
            this.location = rows[0].locateCode;
    }

}

