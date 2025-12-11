'use strict';
import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import {StockroomService} from './stockroom.service';
import {StockroomDomain} from './stockroom.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GtStockRoomResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomResponseDTO.model';
import { GtStockRoomRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'stockroom',
    templateUrl: './stockroom.html',
    standalone: true,
    imports: [
        CommonModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class Stockroom extends BaseComponentController implements OnInit, OnDestroy{
	headerButtonRowComponent = viewChild(GenericCodeMaintenanceHeaderButtonRowComponent);

    constructor(readonly stockroomService: StockroomService, readonly angularDataService: AngularDataService,
        readonly domain: StockroomDomain, readonly messageDialogBoxService: MessageDialogBoxService,
        readonly navigationService : NavigationService, readonly tipSharedService: TipSharedService, readonly router: Router) {
        super("stockroom", angularDataService, navigationService, domain, tipSharedService, router);

        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].STOCKROOM);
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
        let params : GtStockRoomRequestDTO = {
            isNew:          false,
            businessUnit:   this.userData.businessUnit,
            stockRoom:      this.domain.currentSelectedRecord.stockRoom,
            stockRoomDesc:  this.domain.currentSelectedRecord.stockRoomDesc,
            rstatus:         "I",
            empNumScanOnly: "F"
        };
        if (isReactivating) {
            params.rstatus = 'A';
        }

        this.stockroomService.deleteStockRoom(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info('deleteStockRoom: ', data);
                if ( data?.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].STOCK_ROOM);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    const headerComp = this.headerButtonRowComponent();
                    if (headerComp) {
                        headerComp.removeFromGrid();
                        headerComp.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    }
                }
            } );
    }
}
