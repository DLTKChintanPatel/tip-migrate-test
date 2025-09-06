import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';
import { Router } from '@angular/router';

import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { Enums } from "src/sm_client/app/components/common/enums-angular";
import { isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { DomainInterface } from "../../interfaces/domain.interface";

export class BaseCommonCriteriaController extends BaseComponentController {
    enums: Enums;

    constructor(public name: string, angularDataService: AngularDataService, public navigationService: NavigationService,
        domain: DomainInterface | null, public tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, domain, tipSharedService, router);
    }

	// Must implement the commonCriteriaValidation.interface.ts in the component where this function is used.
    validateAndUpdateCommonCriteria(self): void {
        self.getCriteriaDetails().then(crit => {
            if(isObjectNullOrEmpty(crit)) {
                self.setReactivationFlag(false);
                return;
            } else {
                this.handleValidationMessage(crit, self);
            }
        })
    }

    handleValidationMessage(crit: any, self: any): void {
        if(self.isRecordActive(crit)) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('ACTIVE_COMM_CRIT_EXIST'), this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
			self.setReactivationFlag(true);
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('DEACTIVE_COMM_CRIT_EXIST'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {                
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    self.overWriteDataWithHistory(crit);
                } 
            });
        }
    }
}