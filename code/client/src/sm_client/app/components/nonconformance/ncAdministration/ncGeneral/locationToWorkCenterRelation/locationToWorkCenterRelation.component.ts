import { Component, OnInit, OnDestroy } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GenericCodeMaintenanceComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceTabsComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { LocationToWorkCenterRelationDomain } from "./locationToWorkCenterRelation.domain"; 
import { LocationToWorkCenterRelationService } from "./locationToWorkCenterRelation.service"; 
import { LocationToWorkCenterRelationCommonController } from "./locationToWorkCenterRelationCommon.component"; 
import { TipCodeMaintenanceModule } from '../../../../codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../../../../codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../../../../codeMaintenance/tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
    selector: 'location-to-work-center-relation',
    templateUrl: './locationToWorkCenterRelation.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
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
