import { UIRouter } from "@uirouter/core";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { Enums } from "../common/enums-angular";
import { isObjectNullOrEmpty } from "../../utils/objectUtils";

export class BaseCommonCriteriaController extends BaseComponentController {
    enums: Enums;

    constructor(public name: string, angularDataService: AngularDataService, public uiRouter: UIRouter,
        domain: DomainInterface | null, public tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, domain, tipSharedService);
    }

    validateAndUpdateCommonCriteria(self) {
        self.getCriteriaDetails().then(crit => {
            if(isObjectNullOrEmpty(crit)) {
                return;
            } else {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('USE_AM_COMM_HISTORY'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        self.overWriteDataWithHistory(crit);
                    }
                });
            }
        })
    }
}