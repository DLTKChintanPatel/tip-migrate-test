'use strict';
import { Component, Inject, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import {InventoryStatusService} from './inventoryStatus.service';
import {InventoryStatusDomain} from './inventoryStatus.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import {  MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
	selector: 'inventory-status',
    templateUrl: './inventoryStatus.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
  })
export class InventoryStatus extends BaseComponentController implements OnInit, OnDestroy{
    vari: any[];
	headerButtonRowComponent = viewChild(GenericCodeMaintenanceHeaderButtonRowComponent);

    constructor(readonly inventoryStatusService: InventoryStatusService, readonly angularDataService: AngularDataService,
        readonly domain: InventoryStatusDomain, readonly messageDialogBoxService: MessageDialogBoxService,
        readonly navigationService : NavigationService, readonly tipSharedService: TipSharedService, readonly router: Router) {
        super("inventoryStatus", angularDataService, navigationService, domain, tipSharedService, router);

        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].INVENTORY_STATUS);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }

    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        let params = {
            "tcmInvStatPk": this.domain.currentSelectedRecord.tcmInvStatPk,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        this.inventoryStatusService.activateOrDeactivateInventoryStatus(params).subscribe(response => {
            if (response.message) {
                let warningMessage = response.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                const headerComp = this.headerButtonRowComponent();
                if (headerComp) {
                    headerComp.removeFromGrid();
                }
            }
        });
    }
}
