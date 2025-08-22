// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {CaHumanFactoryCategoryService} from './caHumanFactoryCategory.service';
import {CaHumanFactoryCategoryDomain} from './caHumanFactoryCategory.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
// TODO: Fix hlog import - import $log from "hlog";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'ca-human-factory-category',
    templateUrl: './caHumanFactoryCategory.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class CaHumanFactoryCategory extends BaseComponentController implements OnInit, OnDestroy{
    caHumanFactoryCategoryService: CaHumanFactoryCategoryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CaHumanFactoryCategoryDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(caHumanFactoryCategoryService: CaHumanFactoryCategoryService, angularDataService: AngularDataService,
        caHumanFactoryCategoryDomain: CaHumanFactoryCategoryDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("caHumanFactoryCategory", angularDataService, navigationService, caHumanFactoryCategoryDomain, tipSharedService);

        this.domain = caHumanFactoryCategoryDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.caHumanFactoryCategoryService = caHumanFactoryCategoryService;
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

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].HUMAN_FACTORY_CATEGORY);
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
        // Add delete/reactivate logic here
        let done = false;
        let record = this.domain.currentSelectedRecord;
        let params = lodash.cloneDeep(record);
        params.RStatus = isReactivating ? "A" : "I";
        this.caHumanFactoryCategoryService.saveCaHumanFactoryCategoryData(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("saveCaHumanFactoryCategoryData:", data);
            if (!data.success) {
                let message = this.getVariMessage(data.message);
                // DUPLICATE_RECORD_IN_OTHER_BU
                this.warningMessage = message.replace("%1%", this.vari[0].HUMAN_FACTORY_CATEGORY);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                done = data.success;
                if (!done) {
                    // should never get here
                    this.warningMessage = this.vari[0].UPDATE_FAILED;
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                }
                if ( done  ) {
                    // Use following methods to remove row from grid and navigation
                    this.headerButtonRowComponent.removeFromGrid();
                    this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            }
        });

    }
}
