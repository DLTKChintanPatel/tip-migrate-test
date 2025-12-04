'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import {ProgramToNcrApprovalRelationDomain} from './programToNcrApprovalRelation.domain';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
	selector: 'program-to-ncr-approval-relation',
    templateUrl: './programToNcrApprovalRelation.html',
    standalone: true,
    imports: [
    CommonModule,
    FormsModule,
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent
  ],
    
  })
export class ProgramToNcrApprovalRelation extends BaseComponentController implements OnInit, OnDestroy{

	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    domain: ProgramToNcrApprovalRelationDomain;
    constructor(programToNcrApprovalRelationDomain: ProgramToNcrApprovalRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super("programToNcrApprovalRelation", tipSharedService.angularDataService, tipSharedService.navigationService, programToNcrApprovalRelationDomain, tipSharedService, router);
        this.domain = programToNcrApprovalRelationDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        
        if ( this.userData.menuAccessMap.NCfrmNcProgramToLogin199.accessType == "V" || !this.userData.menuAccessMap.NCfrmNcProgramToLogin199.accessType ) {
            this.domain.screenIsViewOnly = true;
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
