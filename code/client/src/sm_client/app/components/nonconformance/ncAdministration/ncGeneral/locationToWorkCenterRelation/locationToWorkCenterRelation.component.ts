import { Component, OnInit, OnDestroy } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LocationToWorkCenterRelationDomain } from "./locationToWorkCenterRelation.domain"; 
import { LocationToWorkCenterRelationService } from "./locationToWorkCenterRelation.service"; 
import { LocationToWorkCenterRelationCommonController } from "./locationToWorkCenterRelationCommon.component"; 

@Component({
    selector: 'location-to-work-center-relation',
    templateUrl: './locationToWorkCenterRelation.html',
    standalone: false
})
export class LocationToWorkCenterRelationComponent extends LocationToWorkCenterRelationCommonController  implements OnInit, OnDestroy {
    
    constructor(locationToWorkCenterRelationService: LocationToWorkCenterRelationService, domain: LocationToWorkCenterRelationDomain, tipSharedService: TipSharedService) {
        super('locationToWorkCenterRelation', domain, locationToWorkCenterRelationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
