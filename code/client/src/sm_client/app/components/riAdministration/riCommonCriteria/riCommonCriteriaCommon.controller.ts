import { MessageDialogBoxAngularService } from './../../messageDialogBoxAngular/messageDialogBoxAngular.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../baseComponent.controller"
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { RiCommonCriteriaDomain } from './riCommonCriteria.domain';


export class RiCommonCriteriaCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxAngularService

    constructor(public name: string, public domain: RiCommonCriteriaDomain, public tipSharedService: TipSharedService) {
		
			super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);

	}

    showOkWarningMessage(message: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
    }
}