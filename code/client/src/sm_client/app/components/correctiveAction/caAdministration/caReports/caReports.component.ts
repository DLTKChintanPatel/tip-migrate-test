'use strict';
import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {CaReportsService} from './caReports.service';
import {CaReportsDomain} from './caReports.domain';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {CaReportsCommonController} from "./caReportsCommon.controller";
import { CaReportsHistory } from './caReportsHistory/caReportsHistory.component';
import { CaReportsListing } from './caReportsListing/caReportsListing.component';
import { CaReportsAging } from './caReportsAging/caReportsAging.component';
import { CaReportsLateLetter } from './caReportsLateLetter/caReportsLateLetter.component';
import { CaReportsToChRelation } from './caReportsToChRelation/caReportsToChRelation.component';
import { CaReportsToAmRelation } from './caReportsToAmRelation/caReportsToAmRelation.component';
import { CaReportsToNcRelation } from './caReportsToNcRelation/caReportsToNcRelation.component';
import { CaResponsePending } from './caReportsCaResponsePending/caResponsePending.component';
import { CaReportsPareto } from './caReportsPareto/caReportsPareto.component';
import { CaReportsActionPending } from './caReportsActionPending/caReportsActionPending.component';

@Component({
	selector: 'ca-reports',
    templateUrl: './caReports.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        CaReportsHistory,
        CaReportsToNcRelation,
        CaReportsListing,
        CaReportsAging,
        CaReportsLateLetter,
        CaReportsToChRelation,
        CaReportsToAmRelation,
        CaResponsePending,
        CaReportsPareto,
        CaReportsActionPending
    ],    
  })
export class CaReports extends CaReportsCommonController implements OnInit, OnDestroy{
    caReportsService: CaReportsService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CaReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild('downloadCommentsModel', { static: false }) downloadCommentsModel: ElementRef;

    constructor(caReportsService: CaReportsService, angularDataService: AngularDataService,
        caReportsDomain: CaReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("caReports", caReportsService, angularDataService, messageDialogBoxService, navigationService, caReportsDomain, tipSharedService, router);

        this.domain = caReportsDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.caReportsService = caReportsService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.domain.reportTypeSelectionModal = this.downloadCommentsModel;
    }

    closeDownloadWarningModal() {
        ($(this.downloadCommentsModel.nativeElement) as any).modal('hide');
    }

    downloadReport() {
        this.closeDownloadWarningModal();
        if (this.domain.downloadReportScope) {
            this.domain.downloadReportScope.downloadReport();
            this.domain.downloadReportScope = undefined;
        }
    }
}
export class CaReportsParetoModule {}
