'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {CustomerMasterDomain} from './customerMaster.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import {CustomerMasterCommonController} from "./customerMasterCommon.controller";
import { CustomerMasterService } from './customerMaster.service';
import {CustomerMasterInactivateCustomerRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterInactivateCustomerRequestDTO.model";
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
    selector: 'customer-master',
    templateUrl: './customerMaster.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
})
export class CustomerMaster extends CustomerMasterCommonController implements OnInit, OnDestroy{
    customerMasterService: CustomerMasterService;
    domain: CustomerMasterDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(customerMasterService: CustomerMasterService, customerMasterDomain: CustomerMasterDomain,
                tipSharedService: TipSharedService) {
        super("CustomerMaster", customerMasterDomain, tipSharedService);

        this.domain = customerMasterDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.customerMasterService = customerMasterService;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord(): void {
        let warningMessage: string = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].CUSTOMER_MASTER);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() : void {
        this.deleteOrReactivateSelectedRecord(false);
    }

    deleteOrReactivateSelectedRecord(isReactivating: boolean): void {
        let params : CustomerMasterInactivateCustomerRequestDTO = {
            "gcustomerPk":    this.domain.currentSelectedRecord.gcustomerPk,
            "customerNumber": this.domain.currentSelectedRecord.customerNumber,
            "businessUnit":   this.userData.businessUnit,
            "RStatus":        isReactivating ? "A" : "I"
        };
        this.customerMasterService.inactivateOrActiveCustomer(params).
            subscribe(data => {
            if (data && data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.headerButtonRowComponent.removeFromGrid();
                this.headerButtonRowComponent.navToTab("listTab");

            }
        });

    }
}
