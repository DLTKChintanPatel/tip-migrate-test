import BaseComponentController from "../../../../baseComponent.controller";
import { TipSharedService } from "../../../../../sharedTools/tipSharedService.service";
import { LocationToFactoryRelationDomain } from "./locationToFactoryRelation.domain";
import { LocationToFactoryRelationService } from "./locationToFactoryRelation.service";

export class LocationToFactoryRelationCommonController extends BaseComponentController {
    
    constructor(public name: string, public domain: LocationToFactoryRelationDomain, public locationToFactoryRelationService: LocationToFactoryRelationService, 
        public tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
    }

    showMessageBox(msg: string, modalMode: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), modalMode);
    }
}