'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import DataService from '../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import {StandardDispositionDomain} from './standardDisposition.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { StandardDispositionService } from './standardDisposition.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

@Component({
	selector: 'standard-disposition',
    templateUrl: './standardDisposition.html'
  })
export class StandardDisposition extends BaseComponentController implements OnInit, OnDestroy{
    dataService: DataService;
    vari: any[];
    domain: StandardDispositionDomain;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(private standardDispositionService: StandardDispositionService, dataService: DataService,
        standardDispositionDomain: StandardDispositionDomain, private messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("standardDisposition", dataService, uiRouter, standardDispositionDomain, tipSharedService);
        this.domain = standardDispositionDomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].STANDARD_DISPOSITION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord(true);
                }
            });
    }

    deleteSelectedRecord() {
        this.deleteOrReactivateSelectedRecord(false);
    }
    
    deleteOrReactivateSelectedRecord(isReactivating: boolean) {
        let params = {
            "isNew":             false,
            "dispositionRecord": this.domain.currentSelectedRecord,
            "businessUnit":      this.userData.businessUnit,
            "isReactivating":    isReactivating,
        };
        params.dispositionRecord.RStatus = isReactivating ? "A" : "I";
        this.standardDispositionService.saveUpdateStandardDisposition(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.headerButtonRowComponent.removeFromGrid();
                }
            });
    }
}