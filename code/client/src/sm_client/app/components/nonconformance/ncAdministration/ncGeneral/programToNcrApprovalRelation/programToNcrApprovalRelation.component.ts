// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ProgramToNcrApprovalRelationDomain} from './programToNcrApprovalRelation.domain';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'program-to-ncr-approval-relation',
    templateUrl: './programToNcrApprovalRelation.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ],
    
  })
export class ProgramToNcrApprovalRelation extends BaseComponentController implements OnInit, OnDestroy{

	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    domain: ProgramToNcrApprovalRelationDomain;
    constructor(programToNcrApprovalRelationDomain: ProgramToNcrApprovalRelationDomain, tipSharedService: TipSharedService) {
        super("programToNcrApprovalRelation", tipSharedService.angularDataService, tipSharedService.navigationService, programToNcrApprovalRelationDomain, tipSharedService);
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
