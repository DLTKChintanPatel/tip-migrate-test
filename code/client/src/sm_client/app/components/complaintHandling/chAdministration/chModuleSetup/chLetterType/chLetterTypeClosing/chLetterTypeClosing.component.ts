import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { ChLetterTypeCommonController } from "../chLetterTypeCommon.controller";
import { ChLetterTypeDomain } from "../chLetterType.domain";
import { ChLetterTypeClosingService } from "./chLetterTypeClosing.service";

@Component({
    selector: 'ch-letter-type-closing',
    templateUrl: './chLetterTypeClosing.html',
})

export class ChLetterTypeClosing extends ChLetterTypeCommonController implements OnInit, OnDestroy{
    chLetterTypeClosingService: ChLetterTypeClosingService;
    dataService: DataService;
    domain: ChLetterTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(chLetterTypeClosingService: ChLetterTypeClosingService, dataService: DataService, chLetterTypeDomain: ChLetterTypeDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("chLetterTypeClosing", dataService, uiRouter, chLetterTypeDomain, tipSharedService);
        this.chLetterTypeClosingService = chLetterTypeClosingService;
        this.dataService = dataService;
        this.domain = chLetterTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}