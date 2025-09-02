import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { TmPersonnelToSkillRelationDomain } from "./tmPersonnelToSkillRelation.domain";
import { TmPersonnelToSkillRelationService } from "./tmPersonnelToSkillRelation.service";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";

export class TmPersonnelToSkillRelationCommonController extends BaseComponentController {
    constructor(public name: string, 
        public tmPersonnelToSkillRelationService: TmPersonnelToSkillRelationService,
        public domain: TmPersonnelToSkillRelationDomain,
        public tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService);
    }

    isTmSkillRelationByPersonnelViewOnly() {
        let isViewOnly = false;
        if (this.domain.accessType != 'E' || objectIsEmpty(this.domain.selectedListRow) || 
        this.domain.selectedListRow.businessUnit != this.userData.businessUnit || this.domain.selectedListRow.rStatus == 'I') {
            isViewOnly = true;
        }
        return isViewOnly;
    }
}