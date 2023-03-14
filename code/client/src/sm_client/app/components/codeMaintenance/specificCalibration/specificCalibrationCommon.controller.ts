import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller";
import { SpecificCalibrationDomain } from "./specificCalibration.domain";
import { SpecificCalibrationService } from "./specificCalibration.service";

export class SpecificCalibrationCommonController extends BaseComponentController {
    constructor(name: string, public specificCalibrationService: SpecificCalibrationService, public domain: SpecificCalibrationDomain, public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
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
}