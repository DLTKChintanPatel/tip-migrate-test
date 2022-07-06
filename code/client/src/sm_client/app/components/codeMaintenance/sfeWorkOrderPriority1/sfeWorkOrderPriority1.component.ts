// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {SfeWorkOrderPriority1Service} from './sfeWorkOrderPriority1.service';
import {SfeWorkOrderPriority1Domain} from './sfeWorkOrderPriority1.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';

@Component({
	selector: 'sfe-work-order-priority1',
    templateUrl: './sfeWorkOrderPriority1.html'
  })
export class SfeWorkOrderPriority1 extends BaseComponentController implements OnInit, OnDestroy{
    sfeWorkOrderPriority1Service: SfeWorkOrderPriority1Service;
    dataService: DataService;
    vari: any[];
    domain: SfeWorkOrderPriority1Domain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(sfeWorkOrderPriority1Service: SfeWorkOrderPriority1Service, dataService: DataService,
        sfeWorkOrderPriority1Domain: SfeWorkOrderPriority1Domain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("sfeWorkOrderPriority1", dataService, uiRouter, sfeWorkOrderPriority1Domain, tipSharedService);

        this.domain = sfeWorkOrderPriority1Domain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.sfeWorkOrderPriority1Service = sfeWorkOrderPriority1Service;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;

        this.tipSharedService.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].SFE_WORK_ORDER_PRIORITY);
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
        let params = {
            "sfeWorkOrderPriority": {
                ...this.domain.currentSelectedRecord,
                "rstatus": isReactivating == true ? "A" : "I",
            }
        };

        this.sfeWorkOrderPriority1Service.saveOrUpdateSfeWorkOrderPriority(params).subscribe(data => {
            if (data.message) {
                let message = this.getVariMessage(data.message);
                message = message.replace("%1%", this.vari[0].SFE_WORK_ORDER_PRIORITY);
                this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.headerButtonRowComponent.removeFromGrid();
            }
        });
    }
}
