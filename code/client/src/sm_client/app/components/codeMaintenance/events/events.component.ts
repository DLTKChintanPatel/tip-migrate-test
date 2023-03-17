// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {EventsService} from './events.service';
import {EventsDomain} from './events.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import {
    GenericCodeMaintenanceHeaderButtonRowComponent
} from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import {DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX} from '../../common/enums-angular';
import {EventUpdateRequestDTO} from "../../../common/dataservice/dto/eventUpdateRequestDTO.model";
import {EventsCommonController} from "./eventsCommon.controller";

@Component({
    selector: 'events',
    templateUrl: './events.html'
})
export class Events extends EventsCommonController implements OnInit, OnDestroy{
    eventsService: EventsService;
    dataService: DataService;
    vari: any[];
    domain: EventsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    @ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(eventsService: EventsService, eventsDomain: EventsDomain, tipSharedService: TipSharedService) {
        super("events", eventsDomain, tipSharedService);

        this.domain = eventsDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.eventsService = eventsService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = tipSharedService.uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.domain, "UI_CONFIG_EDITED", (data: any) => {
            this.domain.recordIsEdited();
        });
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, (data: any) => {
            this.triggerSave();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].EVENTS);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(false);
                }
            });
    }


    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        let params : EventUpdateRequestDTO = {
            "isNew":        false,
            "event":        this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit
        };
        params.event.RStatus = isReactivating ? "A" : "I";

        this.eventsService.saveUpdateEvent( params )
            .subscribe( data => {
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                }
            } );
    }
}
