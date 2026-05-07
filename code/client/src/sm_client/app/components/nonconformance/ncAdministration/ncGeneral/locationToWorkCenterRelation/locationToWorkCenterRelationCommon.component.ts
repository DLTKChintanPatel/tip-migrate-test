import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { signal } from '@angular/core';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { LocationToWorkCenterRelationDomain } from "./locationToWorkCenterRelation.domain";
import { LocationToWorkCenterRelationService } from "./locationToWorkCenterRelation.service";

export class LocationToWorkCenterRelationCommonController extends BaseComponentController {
    refreshDataSource = signal<number>(0);

    constructor(public name: string, public domain: LocationToWorkCenterRelationDomain, public locationToWorkCenterRelationService: LocationToWorkCenterRelationService,
        public tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
    }

    showMessageBox(msg: string, modalMode: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), modalMode);
    }
}// Missing CommonModule export
