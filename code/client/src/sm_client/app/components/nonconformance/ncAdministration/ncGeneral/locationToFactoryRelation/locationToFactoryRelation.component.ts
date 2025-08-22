import { Component, OnInit, OnDestroy } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LocationToFactoryRelationDomain } from "./locationToFactoryRelation.domain";
import { LocationToFactoryRelationService } from "./locationToFactoryRelation.service";
import { LocationToFactoryRelationCommonController } from "./locationToFactoryRelationCommon.controller";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
    selector: 'location-to-factory-relation',
    templateUrl: './locationToFactoryRelation.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ],
    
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
