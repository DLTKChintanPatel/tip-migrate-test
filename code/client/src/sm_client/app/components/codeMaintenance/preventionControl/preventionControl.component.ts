'use strict';
import { ChangeDetectionStrategy, Component, Inject, OnDestroy, OnInit, viewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import {PreventionControlService} from './preventionControl.service';
import {PreventionControlDomain} from './preventionControl.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { CommonModule } from '@angular/common';

@Component({
	selector: 'prevention-control',
    templateUrl: './preventionControl.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ]
})
export class PreventionControl extends BaseComponentController implements OnInit, OnDestroy{
    preventionControlService: PreventionControlService;
    angularDataService: AngularDataService;
    domain: PreventionControlDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	headerButtonRowComponent = viewChild<GenericCodeMaintenanceHeaderButtonRowComponent>(GenericCodeMaintenanceHeaderButtonRowComponent);


    constructor(preventionControlService: PreventionControlService, angularDataService: AngularDataService,
        preventionControlDomain: PreventionControlDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("preventionControl", angularDataService, navigationService, preventionControlDomain, tipSharedService, router);

        this.domain = preventionControlDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.preventionControlService = preventionControlService;
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        // Clear domain state when entering from a different module (not from within prevention control tabs)
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/codemaintenance/preventioncontrol")) {
            this.domain.clear();
        }
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.lang().REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.lang().PREVENTION_CONTROL);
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
            "isNew":            false,
            "preventionControl": this.domain.currentSelectedRecord,
            "businessUnit":     this.userData.businessUnit,
            "reactivate":       isReactivating
        };
        params.preventionControl.RStatus = isReactivating ? "A" : "I";
        this.preventionControlService.saveUpdatePreventionControl(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("delete result: ", data);
            if (data?.message) {
                const warningMessage = this.getVariMessage(data.message).replace("%1%", this.lang().PREVENTION_CONTROL);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.headerButtonRowComponent().removeFromGrid();
                this.headerButtonRowComponent().navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }
}
