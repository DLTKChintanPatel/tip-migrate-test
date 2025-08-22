// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';

import {AssetFamilyService} from './assetFamily.service';
import {AssetFamilyDomain} from './assetFamily.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GtToolFamilyRequestDTO } from 'src/sm_client/app/common/common/dataservice/dto/gtToolFamilyRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'asset-family',
    templateUrl: './assetFamily.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class AssetFamily extends BaseComponentController implements OnInit, OnDestroy{
    assetFamilyService: AssetFamilyService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AssetFamilyDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(assetFamilyService: AssetFamilyService, angularDataService: AngularDataService,
        assetFamilyDomain: AssetFamilyDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("assetFamily", angularDataService, navigationService, assetFamilyDomain, tipSharedService);

        this.domain = assetFamilyDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.assetFamilyService = assetFamilyService;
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].ASSET_FAMILY);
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
        let params : GtToolFamilyRequestDTO = {
            ...this.domain.currentSelectedRecord,
            rstatus: 'I',
            isNew: false
        };

        // Logic in the server DTO is flipped. Otherwise params.status would be getting set to 'I'.
        if(!isReactivating) {
            params.rstatus = 'A';
        }

        this.assetFamilyService.deleteOrReactivateAssetFamilyRecord(params).subscribe(data => {
            if (data?.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.headerButtonRowComponent.removeFromGrid();
                this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }
}
