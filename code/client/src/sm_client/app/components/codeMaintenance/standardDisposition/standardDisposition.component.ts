'use strict';
import { Component, OnDestroy, OnInit, ViewChild, signal } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import {StandardDispositionDomain} from './standardDisposition.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { StandardDispositionService } from './standardDisposition.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'standard-disposition',
    templateUrl: './standardDisposition.html',
    standalone: true,
    imports: [
        CommonModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
  ]
  })
export class StandardDisposition extends BaseComponentController implements OnInit, OnDestroy{
    angularDataService: AngularDataService;
    domain: StandardDispositionDomain;
    navigationService: NavigationService;
    refreshDataSource = signal<number>(0);
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(private standardDispositionService: StandardDispositionService, angularDataService: AngularDataService,
        standardDispositionDomain: StandardDispositionDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("standardDisposition", angularDataService, navigationService, standardDispositionDomain, tipSharedService, router);
        this.domain = standardDispositionDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        [DOMAIN_EVENT_TYPES.RECORD_CHANGED, DOMAIN_EVENT_TYPES.CREATE_RECORD, DOMAIN_EVENT_TYPES.CANCEL_CHANGES]
            .forEach(event => this.subscribeToEventQueueService(this.domain as any, event, () => this.refreshDataSource.update(v => v + 1)));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.lang().REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.lang().STANDARD_DISPOSITION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }
    
    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        let params = {
            "isNew":             false,
            "dispositionRecord": this.domain.currentSelectedRecord,
            "businessUnit":      this.userData.businessUnit,
            "isReactivating":    isReactivating,
        };
        params.dispositionRecord.RStatus = isReactivating ? "A" : "I";
        this.standardDispositionService.saveUpdateStandardDisposition(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                }
            });
    }
}// Missing CommonModule export
