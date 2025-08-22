// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { EventLocationQueryService } from './eventLocationQuery.service';
import {EventLocationDomain} from '../eventLocation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from 'src/sm_client/app/components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {EventLocationListRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventLocationListRequestDTO.model";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';

@Component({
	selector: 'event-location-query',
	templateUrl: './eventLocationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class EventLocationQuery extends BaseComponentController implements OnInit, OnDestroy {
    eventLocationQueryService: EventLocationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: EventLocationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(eventLocationQueryService: EventLocationQueryService, angularDataService: AngularDataService, 
        eventLocationDomain: EventLocationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("eventLocationQuery", angularDataService, navigationService, eventLocationDomain, tipSharedService);
        
        this.eventLocationQueryService = eventLocationQueryService;
        this.angularDataService = angularDataService;
        this.domain = eventLocationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData() {
            let params : EventLocationListRequestDTO = {
                "eventLocation": this.domain.queryData.eventLocation,
                "eventLocDesc":  this.domain.queryData.eventLocDesc,
                "rStatus":       this.domain.queryData.active == true ? "A" : "I",
                "businessUnit":  this.userData.businessUnit,
                "queryLbu":      this.domain.queryData.usingChildren
            };
            this.eventLocationQueryService.getEventLocationList( params )
                .subscribe( data => {
                    if ( data.message ) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.originalGridData = data.eventLocationList;
                        this.domain.currentRecordIndex = -1;
                        this.domain.currentSelectedRecord = null;
                        this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                    }
                } );
    }

}
