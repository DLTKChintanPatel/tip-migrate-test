import { RouterModule, Router } from '@angular/router';
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import {ProcedureToCommonRelationService} from './procedureToCommonRelation.service';
import {ProcedureToCommonRelationDomain} from './procedureToCommonRelation.domain';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { ProcedureToCommonRelationCommonController } from './procedureToCommonRelationCommon.controller';

@Component({
	selector: 'procedure-to-common-relation',
    templateUrl: './procedureToCommonRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        GenericCodeMaintenanceHeaderButtonRowComponent
    ]
})
export class ProcedureToCommonRelation extends ProcedureToCommonRelationCommonController implements OnInit, OnDestroy{
    procedureToCommonRelationService: ProcedureToCommonRelationService;
    angularDataService: AngularDataService;
    domain: ProcedureToCommonRelationDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(procedureToCommonRelationService: ProcedureToCommonRelationService, 
        procedureToCommonRelationDomain: ProcedureToCommonRelationDomain, tipSharedService: TipSharedService, router: Router) { // Remove dta service
        super("procedureToCommonRelation", procedureToCommonRelationService, procedureToCommonRelationDomain, tipSharedService, router);
        this.domain = procedureToCommonRelationDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.procedureToCommonRelationService = procedureToCommonRelationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.setAccess();
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.getProcedureCodeRelData(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
