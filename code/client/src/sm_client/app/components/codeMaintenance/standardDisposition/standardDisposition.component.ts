'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {StandardDispositionDomain} from './standardDisposition.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { StandardDispositionService } from './standardDisposition.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'standard-disposition',
    templateUrl: './standardDisposition.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class StandardDisposition extends BaseComponentController implements OnInit, OnDestroy{
    angularDataService: AngularDataService;
    vari: any[];
    domain: StandardDispositionDomain;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(private standardDispositionService: StandardDispositionService, angularDataService: AngularDataService,
        standardDispositionDomain: StandardDispositionDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("standardDisposition", angularDataService, navigationService, standardDispositionDomain, tipSharedService);
        this.domain = standardDispositionDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].STANDARD_DISPOSITION);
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
