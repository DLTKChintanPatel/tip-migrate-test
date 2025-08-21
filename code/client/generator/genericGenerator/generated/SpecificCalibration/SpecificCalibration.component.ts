import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
// import { UIRouter } from "@uirouter/core";
import { NavigationService } from "../../../services/navigation.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import $log from 'hlog';
import { SpecificCalibrationCommonController } from "./SpecificCalibrationCommon.controller";
import { SpecificCalibrationDomain } from "./SpecificCalibration.domain";
import { SpecificCalibrationService } from "./SpecificCalibration.service";

@Component({
    selector: 'specific-calibration',
    templateUrl: './SpecificCalibration.html',
})

export class SpecificCalibration extends SpecificCalibrationCommonController implements OnInit, OnDestroy{
    SpecificCalibrationService: SpecificCalibrationService;
    angularDataService: AngularDataService;
    domain: SpecificCalibrationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];

    constructor(SpecificCalibrationService: SpecificCalibrationService, angularDataService: AngularDataService, SpecificCalibrationDomain: SpecificCalibrationDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("SpecificCalibration", angularDataService, navigationService, SpecificCalibrationDomain, tipSharedService);
        
        this.SpecificCalibrationService = SpecificCalibrationService;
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

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}