import { Component, OnInit, OnDestroy } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LocationToFactoryRelationDomain } from "./locationToFactoryRelation.domain";
import { LocationToFactoryRelationService } from "./locationToFactoryRelation.service";
import { LocationToFactoryRelationCommonController } from "./locationToFactoryRelationCommon.controller";

@Component({
    selector: 'location-to-factory-relation',
    templateUrl: './locationToFactoryRelation.html',
    standalone: false
})
export class LocationToFactoryRelationComponent extends LocationToFactoryRelationCommonController  implements OnInit, OnDestroy {
    
    constructor(locationToFactoryRelationService: LocationToFactoryRelationService, domain: LocationToFactoryRelationDomain, tipSharedService: TipSharedService) {
        super('locationToFactoryRelation', domain, locationToFactoryRelationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
