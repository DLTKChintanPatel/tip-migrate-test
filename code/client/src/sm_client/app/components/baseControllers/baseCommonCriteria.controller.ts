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

    validateAndUpdateCommonCriteria(self): void {
        self.getCriteriaDetails().then(crit => {
            if(isObjectNullOrEmpty(crit)) {
                self.setReactivationFlag(false);
                return;
            } else {
                self.setReactivationFlag(true);
                this.handleValidationMessage(crit, self);
            }
        })
    }

    handleValidationMessage(crit: any, self: any): void {
        if(self.isRecordActive(crit)) {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('ACTIVE_RI_COMM_CRIT_EXIST'), this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    self.doFocus(self.getCritCodeFieldId());
                }
            })
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('DEACTIVE_RI_COMM_CRIT_EXIST'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    self.overWriteDataWithHistory(crit);
                }
            });
        }
    }
}