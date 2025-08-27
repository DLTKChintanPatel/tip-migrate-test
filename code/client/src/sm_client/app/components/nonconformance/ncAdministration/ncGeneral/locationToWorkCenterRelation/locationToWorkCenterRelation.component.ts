import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { LocationToWorkCenterRelationDomain } from "./locationToWorkCenterRelation.domain"; 
import { LocationToWorkCenterRelationService } from "./locationToWorkCenterRelation.service"; 
import { LocationToWorkCenterRelationCommonController } from "./locationToWorkCenterRelationCommon.component"; 
@Component({
    selector: 'location-to-work-center-relation',
    templateUrl: './locationToWorkCenterRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        CodeMaintenanceComponent,
        CodeMaintenanceHeaderButtonRowComponent,
        CodeMaintenanceTabsComponent
    ],
    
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
