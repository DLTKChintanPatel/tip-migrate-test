import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { TmPersonnelToSkillRelationDomain } from "./tmPersonnelToSkillRelation.domain";
import { TmPersonnelToSkillRelationService } from "./tmPersonnelToSkillRelation.service";

export class TmPersonnelToSkillRelationCommonController extends BaseComponentController {
    constructor(public name: string, 
        public tmPersonnelToSkillRelationService: TmPersonnelToSkillRelationService,
        public domain: TmPersonnelToSkillRelationDomain,
        public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }
}