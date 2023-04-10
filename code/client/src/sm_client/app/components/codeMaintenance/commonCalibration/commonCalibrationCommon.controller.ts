import BaseComponentController from '../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CommonCalibrationDomain } from './commonCalibration.domain';
import { CommonCalibrationService } from './commonCalibration.svc';

export class CommonCalibrationCommonController extends BaseComponentController {

    constructor(public name: string, public domain: CommonCalibrationDomain, public commonCalibrationService: CommonCalibrationService,  public tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
    }

    showWarningMessage(msg: string, decision: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }
}