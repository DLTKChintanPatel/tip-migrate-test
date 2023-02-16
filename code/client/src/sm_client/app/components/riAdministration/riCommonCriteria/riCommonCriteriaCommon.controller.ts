import { MessageDialogBoxAngularService } from './../../messageDialogBoxAngular/messageDialogBoxAngular.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller"
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { RiCommonCriteriaDomain } from './riCommonCriteria.domain';
import { RiCommCrit } from 'src/sm_client/app/common/dataservice/domain/riCommCrit.model';


export class RiCommonCriteriaCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxAngularService

    constructor(public name: string, public domain: RiCommonCriteriaDomain, public tipSharedService: TipSharedService) {
		
			super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);

	}

    showOkWarningMessage(message: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
    }

    fixDecimalPrecision(data: RiCommCrit): RiCommCrit {
        if (data.minimumDecimalPrecision != null) {
            data.target = data.target ? parseFloat(data.target.toFixed(data.minimumDecimalPrecision)) : data.target;
            data.specMin = data.specMin ? parseFloat(data.specMin.toFixed(data.minimumDecimalPrecision)) : data.specMin;
            data.specMax = data.specMax ? parseFloat(data.specMax.toFixed(data.minimumDecimalPrecision)) : data.specMax;
            data.positiveTolerance = data.positiveTolerance ? parseFloat(data.positiveTolerance.toFixed(data.minimumDecimalPrecision)) : data.positiveTolerance;
            data.negativeTolerance = data.negativeTolerance ? parseFloat(data.negativeTolerance.toFixed(data.minimumDecimalPrecision)) : data.negativeTolerance;
            data.bilateralTolerance = data.bilateralTolerance ? parseFloat(data.bilateralTolerance.toFixed(data.minimumDecimalPrecision)) : data.bilateralTolerance;
        }
        return data;
    }
}