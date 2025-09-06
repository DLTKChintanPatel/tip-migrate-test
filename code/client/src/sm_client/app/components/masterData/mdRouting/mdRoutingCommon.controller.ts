'use strict';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { map } from 'rxjs/operators';
import { MdRoutingDomain } from './mdRouting.domain';
import { RoutingDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/routingDataRequestDTO.model';

export class MdRoutingCommonController extends  BaseComponentController  {
    domain: MdRoutingDomain;
    messageDialogBoxService : MessageDialogBoxService;

    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, mdRoutingDomain: MdRoutingDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, mdRoutingDomain, tipSharedService, router);
        this.tipSharedService = tipSharedService;
        this.domain = mdRoutingDomain;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;

        this.subscribeToEventQueueService(this.domain, "REFRESH_RECORD", () => {
            console.log('Record Refreshed');
            this.refreshInstructionRecord();
        });
    }

    refreshInstructionRecord(): void {
        let routeData = this.domain.selectedRouting;
        if ( routeData ) {
            let params: RoutingDataRequestDTO = {
                "businessUnit":      routeData.businessUnit,
                "routeCode":         routeData.routeCode,
                "alternate":         routeData.alternate,
                "routingSequenceId": routeData.routingSequenceId,
                "routeNumber":       routeData.routeNumber,
                "planNumber":        routeData.planNumber,
                "planRevision":      routeData.planRevision,
                "rStatus":           this.domain.active ? "A" : "I",
                "mrpRouteRev":       routeData.mrpRouteRev,
                "ignoreRouteRev":    true
            };
            this.angularDataService.getRoutingData(params).pipe(map(response => response.body ))
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('routingList: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data) {
                            this.domain.routingData = data;
                            this.domain.routingList[this.domain.selectedRoutingIndex] = data.routeCode;
                            this.domain.dispatchEvent('RECORD_REFRESHED');
                        }
                    }
                });
        }
    }
}