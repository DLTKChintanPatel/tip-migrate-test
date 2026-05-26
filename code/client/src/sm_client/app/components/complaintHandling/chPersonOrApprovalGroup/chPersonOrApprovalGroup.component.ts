'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import {ChPersonOrApprovalGroupService} from './chPersonOrApprovalGroup.service';
import {ChPersonOrApprovalGroupDomain} from './chPersonOrApprovalGroup.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
	selector: 'ch-person-or-approval-group',
    templateUrl: './chPersonOrApprovalGroup.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, GenericCodeMaintenanceTabsComponent, GenericCodeMaintenanceHeaderButtonRowComponent],
    
  })
export class ChPersonOrApprovalGroup extends BaseComponentController implements OnInit, OnDestroy{
   
    domain: ChPersonOrApprovalGroupDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(angularDataService: AngularDataService, chPersonOrApprovalGroupDomain: ChPersonOrApprovalGroupDomain, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("chPersonOrApprovalGroup", angularDataService, navigationService, chPersonOrApprovalGroupDomain, tipSharedService, router);

        this.domain = chPersonOrApprovalGroupDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}
