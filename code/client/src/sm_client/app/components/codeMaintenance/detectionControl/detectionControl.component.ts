'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import * as lodash from 'lodash';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {DetectionControlService} from './detectionControl.service';
import {DetectionControlDomain} from './detectionControl.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
	selector: 'detection-control',
    templateUrl: './detectionControl.html',
    standalone: true,
    imports: [
        CommonModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ]
  })
export class DetectionControl extends BaseComponentController implements OnInit, OnDestroy{
    detectionControlService: DetectionControlService;
    angularDataService: AngularDataService;
    domain: DetectionControlDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(detectionControlService: DetectionControlService, angularDataService: AngularDataService,
        detectionControlDomain: DetectionControlDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("detectionControl", angularDataService, navigationService, detectionControlDomain, tipSharedService, router);

        this.domain = detectionControlDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.detectionControlService = detectionControlService;
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.lang().REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.lang().DETECTION_CONTROL);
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
            "detectionControl": this.domain.currentSelectedRecord,
            "businessUnit":     this.userData.businessUnit,
            "reactivate":       isReactivating
        };
        params.detectionControl.RStatus = isReactivating ? "A" : "I";
        this.detectionControlService.saveUpdateDetectionControl(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("delete result: ", data);
            if (data?.message) {
                const warningMessage = this.getVariMessage(data.message).replace("%1%", this.lang().DETECTION_CONTROL);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.headerButtonRowComponent.removeFromGrid();
                // OnPush on GenericCodeMaintenanceListComponent skips re-evaluating
                // [results]="domain.getOriginalGridData()" after removeFromGrid swaps the array,
                // so push the updated array straight into dx-data-grid.
                this.domain.getDataGrid()?.getGridInstance()?.option('dataSource', this.domain.getOriginalGridData());
                this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });

    }
}
