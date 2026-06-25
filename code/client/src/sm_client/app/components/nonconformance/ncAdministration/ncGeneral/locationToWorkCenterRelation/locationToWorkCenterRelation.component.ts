import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { LocationToWorkCenterRelationDomain } from "./locationToWorkCenterRelation.domain";
import { LocationToWorkCenterRelationService } from "./locationToWorkCenterRelation.service";
import { LocationToWorkCenterRelationCommonController } from "./locationToWorkCenterRelationCommon.component";
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
@Component({
    selector: 'location-to-work-center-relation',
    templateUrl: './locationToWorkCenterRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ]
})
export class LocationToWorkCenterRelationComponent extends LocationToWorkCenterRelationCommonController  implements OnInit, OnDestroy {
    
    constructor(locationToWorkCenterRelationService: LocationToWorkCenterRelationService, domain: LocationToWorkCenterRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super('locationToWorkCenterRelation', domain, locationToWorkCenterRelationService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.GRID_DATA_CHANGED, () => {
            this.refreshDataSource.update(v => v + 1);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}