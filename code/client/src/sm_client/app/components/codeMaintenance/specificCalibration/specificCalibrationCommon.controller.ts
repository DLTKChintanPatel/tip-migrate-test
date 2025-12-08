import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import BaseComponentController from "../../baseComponent.controller";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { GtCalCriteriaExt, SpecificCalibrationDomain } from "./specificCalibration.domain";
import { SpecificCalibrationService } from "./specificCalibration.service";

export class SpecificCalibrationCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    constructor(name: string, public specificCalibrationService: SpecificCalibrationService, public domain: SpecificCalibrationDomain, public tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }

    onInit(): void {
        super.onInit();
    }

    updateButtons (): void {
        $( '#createNewCritButton' ).prop( 'disabled', this.domain.createNewDisable );
        $( '#deleteRecordButton' ).prop( 'disabled', this.domain.deleteDisable );
        $( '#saveRecordButton' ).prop( 'disabled', this.domain.saveDataDisable );
        $( '#cancelRecordChangesButton' ).prop( 'disabled', this.domain.saveDataDisable );
    }

    updateHeaderInfo ( critRecord?: GtCalCriteriaExt ): void {
        this.domain.headerData.critCode = critRecord ? critRecord.critCode : "";
        this.domain.headerData.critStatus = critRecord ? critRecord.critStatus : "";
        this.domain.headerData.businessUnit = critRecord ? critRecord.businessUnit : "";
    }

    showWarningMessage(msg: string, decision: any): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }
}
