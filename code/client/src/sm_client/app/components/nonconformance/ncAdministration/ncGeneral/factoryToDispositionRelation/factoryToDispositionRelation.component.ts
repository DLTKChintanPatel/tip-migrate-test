'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import {FactoryToDispositionRelationService} from './factoryToDispositionRelation.svc';
import {FactoryToDispositionRelationDomain} from './factoryToDispositionRelation.domain';
import { FactoryToDispositionRelationCommonController } from './factoryToDispositionRelationCommon.controller';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
    selector: 'factory-to-disposition-relation',
    templateUrl: './factoryToDispositionRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ],
    
})
export class FactoryToDispositionRelation extends FactoryToDispositionRelationCommonController  implements OnInit, OnDestroy {
    domain: FactoryToDispositionRelationDomain;
    factoryToDispositionRelationService: FactoryToDispositionRelationService;

    constructor(factoryToDispositionRelationService: FactoryToDispositionRelationService, factoryToDispositionRelationDomain: FactoryToDispositionRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super('factoryToDispositionRelation', factoryToDispositionRelationDomain, factoryToDispositionRelationService, tipSharedService, router);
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
