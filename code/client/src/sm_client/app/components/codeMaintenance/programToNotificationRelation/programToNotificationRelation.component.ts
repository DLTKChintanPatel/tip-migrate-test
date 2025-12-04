'use strict';
import { OnInit, OnDestroy, Component } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { ProgramToNotificationRelationDomain } from './programToNotificationRelation.domain';
import { ProgramToNotificationRelationService } from './programToNotificationRelation.svc';
import { ProgramToNotificationRelationCommonController } from './programToNotificationRelationCommon.controller';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
	selector:    'program-to-notification-relation',
	templateUrl: './programToNotificationRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ]
})
export class ProgramToNotificationRelationComponent extends ProgramToNotificationRelationCommonController implements OnInit, OnDestroy {
    constructor(programToNotificationRelationDomain: ProgramToNotificationRelationDomain, programToNotificationRelationService: ProgramToNotificationRelationService, tipSharedService: TipSharedService, router: Router) {
        super('programToNotificationRelation', programToNotificationRelationDomain, programToNotificationRelationService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.getProgramToNotificationRelData(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
