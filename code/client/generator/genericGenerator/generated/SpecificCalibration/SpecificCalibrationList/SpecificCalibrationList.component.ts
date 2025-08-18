import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
// import { UIRouter } from "@uirouter/core";
import { NavigationService } from "../../../../../services/navigation.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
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
    angularDataService: AngularDataService;
    domain: SpecificCalibrationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    constructor(SpecificCalibrationListService: SpecificCalibrationListService, angularDataService: AngularDataService, SpecificCalibrationDomain: SpecificCalibrationDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("SpecificCalibrationList", angularDataService, navigationService, SpecificCalibrationDomain, tipSharedService);
        this.SpecificCalibrationListService = SpecificCalibrationListService;
        this.angularDataService = angularDataService;
        this.domain = SpecificCalibrationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}