// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {TmRoomSetupService} from './tmRoomSetup.service';
import {TmRoomSetupDomain} from './tmRoomSetup.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import {  MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from '../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from '../tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from '../tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
	selector: 'tm-room-setup',
    templateUrl: './tmRoomSetup.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ]
  })
export class TmRoomSetup extends BaseComponentController implements OnInit, OnDestroy{
    tmRoomSetupService: TmRoomSetupService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TmRoomSetupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(tmRoomSetupService: TmRoomSetupService, angularDataService: AngularDataService,
        tmRoomSetupDomain: TmRoomSetupDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("tmRoomSetup", angularDataService, navigationService, tmRoomSetupDomain, tipSharedService);

        this.domain = tmRoomSetupDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.tmRoomSetupService = tmRoomSetupService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].TRAINING_ROOM_SETUP);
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
        
        let record = lodash.cloneDeep(this.domain.currentSelectedRecord);
        let params = {
            "isNew":           false,
            "roomSetupRecord": record,
            "businessUnit":    this.userData.businessUnit
        };
        params.roomSetupRecord.RStatus = isReactivating == true ? "A" : "I";

        this.tmRoomSetupService.deleteOrReactivateSelectedRecord( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                }
            } );
       
    }
}
