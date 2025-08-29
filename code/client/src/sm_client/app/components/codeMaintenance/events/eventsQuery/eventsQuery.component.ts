// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
import { Component, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { EventsQueryService } from './eventsQuery.service';
import {EventsDomain} from '../events.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {EventsCommonController} from "../eventsCommon.controller";
import {EventListRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventListRequestDTO.model";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { CommonModule } from '@angular/common';
@Component({
    selector: 'events-query',
    templateUrl: './eventsQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        GenericCodeMaintenanceComponent, 
        FormsModule, 
        GenericCodeMaintenanceQueryComponent, 
        GenericCodeMaintenanceQueryButtonRowComponent,
        TipInfoDrilldownComponent
    ]
})
export class EventsQueryComponent extends EventsCommonController {
    eventsQueryService: EventsQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: EventsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(eventsQueryService: EventsQueryService,
                eventsDomain: EventsDomain, messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService) {
        super("eventsQuery", eventsDomain, tipSharedService);
        
        this.eventsQueryService = eventsQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = eventsDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {
        let params: EventListRequestDTO = {
            businessUnit: this.userData.businessUnit
        };

        this.eventsQueryService.getEventList(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.eventList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
