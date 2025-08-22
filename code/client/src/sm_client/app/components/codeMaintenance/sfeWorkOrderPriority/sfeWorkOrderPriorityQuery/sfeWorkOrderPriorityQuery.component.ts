// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { SfeWorkOrderPriorityQueryService } from './sfeWorkOrderPriorityQuery.service';
import {SfeWorkOrderPriorityDomain} from '../sfeWorkOrderPriority.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceQueryModule } from '../../tipCodeMaintenanceQuery/tipCodeMaintenanceQuery.module';
import { TipCodeMaintenanceQueryButtonRowModule } from '../../tipCodeMaintenanceQueryButtonRow/tipCodeMaintenanceQueryButtonRow.module';
// TODO: Fix hlog import - import $log from "hlog";

@Component({
	selector: 'sfe-work-order-priority-query',
	templateUrl: './sfeWorkOrderPriorityQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceQueryModule,
        TipCodeMaintenanceQueryButtonRowModule
    ]
  })
export class SfeWorkOrderPriorityQuery extends BaseComponentController implements OnInit, OnDestroy {
    sfeWorkOrderPriorityQueryService: SfeWorkOrderPriorityQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: SfeWorkOrderPriorityDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(sfeWorkOrderPriorityQueryService: SfeWorkOrderPriorityQueryService, angularDataService: AngularDataService, 
        sfeWorkOrderPriorityDomain: SfeWorkOrderPriorityDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("sfeWorkOrderPriorityQuery", angularDataService, navigationService, sfeWorkOrderPriorityDomain, tipSharedService);
        
        this.sfeWorkOrderPriorityQueryService = sfeWorkOrderPriorityQueryService;
        this.angularDataService = angularDataService;
        this.domain = sfeWorkOrderPriorityDomain;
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

    queryData(){
        // TODO: Fix hlog usage - $log.info('queryData');
        let params = {
            "priority":     this.domain.queryData.priority,
            "businessUnit": this.userData.businessUnit,
            "rstatus":      this.domain.queryData.active ? "A" : "I"
        };
        console.log(params);
        this.sfeWorkOrderPriorityQueryService.getSfeWorkOrderPriorityList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                   
                    this.domain.setCurrentGridResults(data.sfeWorkOrderPriorityList);
                    this.domain.setOriginalGridData(data.sfeWorkOrderPriorityList);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);                   
                }
            } );
    }

}
