'use strict';
import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import {SampleAdjustService} from './sampleAdjust.service';
import {SampleAdjustDomain} from './sampleAdjust.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import {GenericCodeMaintenanceHeaderButtonRowComponent} from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';

@Component({
	selector: 'sample-adjust',
    templateUrl: './sampleAdjust.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent
  ]
  })
export class SampleAdjust extends BaseComponentController implements OnInit, OnDestroy{
    sampleAdjustService: SampleAdjustService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: SampleAdjustDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(sampleAdjustService: SampleAdjustService, angularDataService: AngularDataService,
        sampleAdjustDomain: SampleAdjustDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("sampleAdjust", angularDataService, navigationService, sampleAdjustDomain, tipSharedService, router);

        this.domain = sampleAdjustDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.sampleAdjustService = sampleAdjustService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    deleteSelectedRecord() {
        // TODO: Fix hlog usage - $log.info("deleteRecord");
        let params = {
            "gAutoLevelPk": this.domain.currentSelectedRecord.gAutoLevelPk,
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };
        let self = this;
        this.sampleAdjustService.deleteAdjustmentLevel(params).subscribe( result => {
            // TODO: Fix hlog usage - $log.info("deleteSampleAdjustDetail: ", result);
            if (result.message) {
                self.messageDialogBoxService.show(result.message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (result.success) {
                    this.headerButtonRowComponent.removeFromGrid();
                } else {
                    self.messageDialogBoxService.show("FAILED_TO_DELETE", self.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

}

