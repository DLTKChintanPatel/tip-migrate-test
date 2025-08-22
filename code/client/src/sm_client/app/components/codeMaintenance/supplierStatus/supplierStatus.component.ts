// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {SupplierStatusService} from './supplierStatus.service';
import {SupplierStatusDomain} from './supplierStatus.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import {SupplierStatusCodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierStatusCodeUpdateRequestDTO.model";
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'supplier-status',
    templateUrl: './supplierStatus.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class SupplierStatus extends BaseComponentController implements OnInit, OnDestroy{
    supplierStatusService: SupplierStatusService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: SupplierStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(supplierStatusService: SupplierStatusService, angularDataService: AngularDataService,
        supplierStatusDomain: SupplierStatusDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("supplierStatus", angularDataService, navigationService, supplierStatusDomain, tipSharedService);

        this.domain = supplierStatusDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.supplierStatusService = supplierStatusService;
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].SUPPLIER_STATUS);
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
        if (isReactivating) {
            this.reactivateRecord();
        } else {
            this.deleteRecord();
        }
    }

    deleteRecord() {
        let params : SupplierStatusCodeUpdateRequestDTO = {
            "supplierStatus": this.domain.currentSelectedRecord.supplierStatus,
            "statusDesc":     this.domain.currentSelectedRecord.statusDesc,
            "isCodeDeleting": true,
            "businessUnit":   this.domain.currentSelectedRecord.businessUnit
        };
        this.supplierStatusService.deleteSupplierStatus( params )
            .subscribe( data => {
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                else {
                    this.headerButtonRowComponent.removeFromGrid();
                    this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }

    reactivateRecord() {
        let params : SupplierStatusCodeUpdateRequestDTO = {
            "supplierStatus": this.domain.currentSelectedRecord.supplierStatus,
            "statusDesc":     this.domain.currentSelectedRecord.statusDesc,
            "businessUnit":   this.domain.currentSelectedRecord.businessUnit,
            "reactivating":   true
        };
        this.supplierStatusService.reactivateSupplierStatus( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].SUPPLIER_STATUS);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                    this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }
}
