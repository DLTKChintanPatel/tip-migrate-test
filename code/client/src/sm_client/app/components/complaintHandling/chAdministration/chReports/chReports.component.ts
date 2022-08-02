import { UIRouter } from "@uirouter/angular";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import { ChReportsDomain } from "./chReports.domain";
import { ChReportsService } from "./chReports.service";
import $log from 'hlog';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { ChReportsCommonController } from "./chReportsCommon.controller";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";

@Component({
	selector: 'ch-reports',
	templateUrl: './chReports.html'
})
export class ChReports extends ChReportsCommonController implements OnInit, OnDestroy {

    domain: ChReportsDomain;
    chReportsService: ChReportsService;
    messageDialogBoxService: MessageDialogBoxService;
    dataService: DataService;


    constructor(chReportsService: ChReportsService, dataService: DataService, uiRouter: UIRouter, chReportsDomain: ChReportsDomain,messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService) {
        super("chReports", dataService, chReportsService, uiRouter, chReportsDomain, messageDialogBoxService, tipSharedService);

        this.domain = chReportsDomain;
        this.chReportsService = chReportsService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;

        this.vari = this.dataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getCaTypes() {
        this.domain.activeCaTypes  = [];
        this.domain.allCaTypes = [];
        let params : BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        return new Promise<boolean>((resolve) => {
            this.chReportsService.getCaTypesForReport(params).subscribe(data => {
                $log.info( 'Received: ', data );
                if (data.message) {
                    this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    resolve(false);
                } else {
                    this.domain.activeCaTypes = data.activeCaTypes;
                    this.domain.allCaTypes = data.allCaTypes;
                    resolve(true);
                }
            });
        })
    }
   
}