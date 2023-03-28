import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { SpecificCalibrationCommonController } from "../SpecificCalibrationCommon.controller";
import { SpecificCalibrationDomain } from "../SpecificCalibration.domain";
import { SpecificCalibrationListService } from "./SpecificCalibrationList.service";

@Component({
    selector: 'specific-calibration-list',
    templateUrl: './SpecificCalibrationList.html',
})

export class SpecificCalibrationList extends SpecificCalibrationCommonController implements OnInit, OnDestroy{
    SpecificCalibrationListService: SpecificCalibrationListService;
    dataService: DataService;
    domain: SpecificCalibrationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    vari: any[];

    constructor(SpecificCalibrationListService: SpecificCalibrationListService, dataService: DataService, SpecificCalibrationDomain: SpecificCalibrationDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("SpecificCalibrationList", dataService, uiRouter, SpecificCalibrationDomain, tipSharedService);
        this.SpecificCalibrationListService = SpecificCalibrationListService;
        this.dataService = dataService;
        this.domain = SpecificCalibrationDomain;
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