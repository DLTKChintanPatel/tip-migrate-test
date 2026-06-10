import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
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
    uiRouter: UIRouter;
    vari: any[];

    constructor(SpecificCalibrationService: SpecificCalibrationService, angularDataService: AngularDataService, SpecificCalibrationDomain: SpecificCalibrationDomain,
                messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("SpecificCalibration", angularDataService, uiRouter, SpecificCalibrationDomain, tipSharedService);
        
        this.SpecificCalibrationService = SpecificCalibrationService;
        this.angularDataService = angularDataService;
        this.domain = SpecificCalibrationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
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