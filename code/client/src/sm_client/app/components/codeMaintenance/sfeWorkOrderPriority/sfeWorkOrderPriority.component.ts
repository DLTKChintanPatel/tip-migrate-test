// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {SfeWorkOrderPriorityDomain} from './sfeWorkOrderPriority.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { SfeWorkOrderPriorityService } from './sfeWorkOrderPriority.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'sfe-work-order-priority',
    templateUrl: './sfeWorkOrderPriority.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class SfeWorkOrderPriority extends BaseComponentController implements OnInit, OnDestroy{
    sfeWorkOrderPriorityService: SfeWorkOrderPriorityService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: SfeWorkOrderPriorityDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(sfeWorkOrderPriorityService: SfeWorkOrderPriorityService, angularDataService: AngularDataService,
        sfeWorkOrderPriorityDomain: SfeWorkOrderPriorityDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("sfeWorkOrderPriority", angularDataService, navigationService, sfeWorkOrderPriorityDomain, tipSharedService);

        this.domain = sfeWorkOrderPriorityDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.sfeWorkOrderPriorityService = sfeWorkOrderPriorityService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].SFE_WORK_ORDER_PRIORITY);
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
            "sfeWorkOrderPriority": {
                ...this.domain.currentSelectedRecord,
                "rstatus": isReactivating == true ? "A" : "I",
            }
        };

        this.sfeWorkOrderPriorityService.saveOrUpdateSfeWorkOrderPriority(params).subscribe(data => {
            if (data.message) {
                let message = this.getVariMessage(data.message);
                message = message.replace("%1%", this.vari[0].SFE_WORK_ORDER_PRIORITY);
                this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.headerButtonRowComponent.removeFromGrid();
            }
        });
    }
}
