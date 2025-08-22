// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {StockRoomLocationService} from './stockRoomLocation.service';
import {StockRoomLocationDomain} from './stockRoomLocation.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GtLocationRequestDTO } from 'src/sm_client/app/common/common/dataservice/dto/gtLocationRequestDTO.model';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'stock-room-location',
    templateUrl: './stockRoomLocation.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class StockRoomLocation extends BaseComponentController implements OnInit, OnDestroy{
    stockRoomLocationService: StockRoomLocationService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: StockRoomLocationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(stockRoomLocationService: StockRoomLocationService, angularDataService: AngularDataService,
        stockRoomLocationDomain: StockRoomLocationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("stockRoomLocation", angularDataService, navigationService, stockRoomLocationDomain, tipSharedService);

        this.domain = stockRoomLocationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.stockRoomLocationService = stockRoomLocationService;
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].STOCK_ROOM_LOCATION);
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
        let params : GtLocationRequestDTO= {
            isNew:        false,
            businessUnit: this.userData.businessUnit,
            rstatus:       "A",
            location:     this.domain.currentSelectedRecord.location,
            locationDesc: this.domain.currentSelectedRecord.locationDesc,
            stockRoom:    this.domain.currentSelectedRecord.stockRoom,
            gtype:        this.domain.currentSelectedRecord.gtype,
            gtLocationPk: this.domain.currentSelectedRecord.gtLocationPk || 0

        };

        if(!isReactivating) {
            params.rstatus = 'I';
        }

        this.stockRoomLocationService.deleteStockRoomLocation( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'deleteStockRoomLocation: ', data );
                if ( data?.message ) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].STOCK_ROOM_LOCATION);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                    this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            } );
    }
}
