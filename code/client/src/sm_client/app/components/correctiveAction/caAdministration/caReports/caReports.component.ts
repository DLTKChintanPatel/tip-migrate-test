// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {CaReportsService} from './caReports.service';
import {CaReportsDomain} from './caReports.domain';
import DataService from "../../../../common/dataservice/dataService";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {CaReportsCommonController} from "./caReportsCommon.controller";


@Component({
	selector: 'ca-reports',
    templateUrl: './caReports.html'
  })
export class CaReports extends CaReportsCommonController implements OnInit, OnDestroy{
    caReportsService: CaReportsService;
    dataService: DataService;
    vari: any[];
    domain: CaReportsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    @ViewChild('downloadCommentsModel', { static: false }) downloadCommentsModel: ElementRef;

    constructor(caReportsService: CaReportsService, dataService: DataService,
        caReportsDomain: CaReportsDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("caReports", caReportsService, dataService, messageDialogBoxService, uiRouter, caReportsDomain, tipSharedService);

        this.domain = caReportsDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.caReportsService = caReportsService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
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

    getDownloadOptions() {
        let options = [
            { 'value': 'PDF', 'text': this.vari[0].PDF_FILE },
            { 'value': 'EXCEL', 'text': this.vari[0].EXCEL_FILE }
        ];
        return options;
    }

    closeDownloadWarningModal() {
        ($(this.downloadCommentsModel.nativeElement) as any).modal('hide');
    }

    downloadReport() {
        this.closeDownloadWarningModal();
        if (this.domain.downloadReportScope) {
            this.domain.downloadReportScope.downloadReport();
        }
    }
}
