'use strict';
import { Component, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {DmDepartmentToApprovalRelationDomain} from './dmDepartmentToApprovalRelation.domain';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { Router } from '@angular/router';
@Component({
	selector: 'dm-department-to-approval-relation',
    templateUrl: './dmDepartmentToApprovalRelation.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent,
  ]
  })
export class DmDepartmentToApprovalRelation extends BaseComponentController {
    vari: any[];
    domain: DmDepartmentToApprovalRelationDomain;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(dmDepartmentToApprovalRelationDomain: DmDepartmentToApprovalRelationDomain,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("dmDepartmentToApprovalRelation", tipSharedService.angularDataService, navigationService, dmDepartmentToApprovalRelationDomain, tipSharedService, router);
        this.domain = dmDepartmentToApprovalRelationDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
