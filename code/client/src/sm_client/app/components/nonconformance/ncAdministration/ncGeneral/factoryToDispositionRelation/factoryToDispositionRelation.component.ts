// LINT_TAG 51F18EF5D640F4553E943F1F3664929A7275E22F4F6B620B1AB7C767964D8AAC
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {FactoryToDispositionRelationService} from './factoryToDispositionRelation.svc';
import {FactoryToDispositionRelationDomain} from './factoryToDispositionRelation.domain';
import { FactoryToDispositionRelationCommonController } from './factoryToDispositionRelationCommon.controller';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
    selector: 'factory-to-disposition-relation',
    templateUrl: './factoryToDispositionRelation.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ],
    
})
export class FactoryToDispositionRelation extends FactoryToDispositionRelationCommonController  implements OnInit, OnDestroy {
    domain: FactoryToDispositionRelationDomain;
    factoryToDispositionRelationService: FactoryToDispositionRelationService;

    constructor(factoryToDispositionRelationService: FactoryToDispositionRelationService, factoryToDispositionRelationDomain: FactoryToDispositionRelationDomain, tipSharedService: TipSharedService) {
        super('factoryToDispositionRelation', factoryToDispositionRelationDomain, factoryToDispositionRelationService, tipSharedService);
        this.domain = factoryToDispositionRelationDomain;
        this.factoryToDispositionRelationService = factoryToDispositionRelationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.getFactoryToDispositionRelData(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
