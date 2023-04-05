// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {RiSkipLotGeneralService} from './riSkipLotGeneral.service';
import {RiSkipLotGeneralDomain} from './riSkipLotGeneral.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';

@Component({
	selector: 'ri-skip-lot-general',
    templateUrl: './riSkipLotGeneral.html'
  })
export class RiSkipLotGeneral extends BaseComponentController implements OnInit, OnDestroy{
    riSkipLotGeneralService: RiSkipLotGeneralService;
    dataService: DataService;
    vari: any[];
    domain: RiSkipLotGeneralDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(riSkipLotGeneralService: RiSkipLotGeneralService, dataService: DataService,
        riSkipLotGeneralDomain: RiSkipLotGeneralDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("riSkipLotGeneral", dataService, uiRouter, riSkipLotGeneralDomain, tipSharedService);

        this.domain = riSkipLotGeneralDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.riSkipLotGeneralService = riSkipLotGeneralService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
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

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }
            

    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        let params = {
            "businessUnit":        this.domain.currentSelectedRecord.businessUnit,
            "riSkipLotTmplRecord": {
                ...this.domain.currentSelectedRecord
            },
            "isNew": false
        };
        params.riSkipLotTmplRecord.rstatus = isReactivating == true ? "A" : "I";
        this.riSkipLotGeneralService.updateSaveRiSkipLotTmpl(params).subscribe(data => {
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.headerButtonRowComponent.removeFromGrid();
            }
        });

    }
}
