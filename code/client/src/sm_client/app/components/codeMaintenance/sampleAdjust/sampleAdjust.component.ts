// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {SampleAdjustService} from './sampleAdjust.service';
import {SampleAdjustDomain} from './sampleAdjust.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import {GenericCodeMaintenanceHeaderButtonRowComponent} from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';
// TODO: Fix hlog import - import $log from "hlog";

@Component({
	selector: 'sample-adjust',
    templateUrl: './sampleAdjust.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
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
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("sampleAdjust", angularDataService, navigationService, sampleAdjustDomain, tipSharedService);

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

