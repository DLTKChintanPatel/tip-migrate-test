'use strict';
import $log from 'hlog';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import lodash from 'lodash';
import {UIRouter} from '@uirouter/angular';

import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MdManufacturingPlanDomain } from '../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { map } from 'rxjs/operators';
import { MdRoutingDomain } from './mdRouting.domain';

export class MdRoutingCommonController extends  BaseComponentController  {
    domain: MdRoutingDomain;
    messageDialogBoxService : MessageDialogBoxService;

    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, mdRoutingDomain: MdRoutingDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, mdRoutingDomain, tipSharedService);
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
            let params = {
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
                    $log.info('routingList: ', data);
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