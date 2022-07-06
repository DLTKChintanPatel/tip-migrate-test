// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { SfeWorkOrderPriority1QueryService } from './sfeWorkOrderPriority1Query.service';
import {SfeWorkOrderPriority1Domain} from '../sfeWorkOrderPriority1.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import $log from 'hlog';


@Component({
	selector: 'sfe-work-order-priority1-query',
	templateUrl: './sfeWorkOrderPriority1Query.html'
  })
export class SfeWorkOrderPriority1Query extends BaseComponentController implements OnInit, OnDestroy {
    sfeWorkOrderPriority1QueryService: SfeWorkOrderPriority1QueryService;
    dataService: DataService;
    vari: any[];
    domain: SfeWorkOrderPriority1Domain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(sfeWorkOrderPriority1QueryService: SfeWorkOrderPriority1QueryService, dataService: DataService, 
        sfeWorkOrderPriority1Domain: SfeWorkOrderPriority1Domain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("sfeWorkOrderPriority1Query", dataService, uiRouter, sfeWorkOrderPriority1Domain, tipSharedService);
        
        this.sfeWorkOrderPriority1QueryService = sfeWorkOrderPriority1QueryService;
        this.dataService = dataService;
        this.domain = sfeWorkOrderPriority1Domain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(){
        $log.info('queryData');
        let params = {
            "priority":     this.domain.queryData.priority,
            "businessUnit": this.userData.businessUnit,
            "rstatus":      this.domain.queryData.active ? "A" : "I"
        };
        console.log(params);
        this.sfeWorkOrderPriority1QueryService.getSfeWorkOrderPriorityList(params)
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
