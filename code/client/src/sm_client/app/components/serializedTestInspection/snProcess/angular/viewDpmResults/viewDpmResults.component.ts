// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {ViewDpmResultsService} from './viewDpmResults.service';
import {ViewDpmResultsDomain} from './viewDpmResults.domain';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';

@Component({
	selector: 'view-dpm-results',
    templateUrl: './viewDpmResults.html'
  })
export class ViewDpmResults extends BaseComponentController implements OnInit, OnDestroy{
    viewDpmResultsService: ViewDpmResultsService;
    dataService: DataService;
    vari: any[];
    domain: ViewDpmResultsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(viewDpmResultsService: ViewDpmResultsService,
        viewDpmResultsDomain: ViewDpmResultsDomain, tipSharedService: TipSharedService) {
        super("viewDpmResults", tipSharedService.dataService, tipSharedService.uiRouter, viewDpmResultsDomain, tipSharedService);

        this.domain = viewDpmResultsDomain;
        this.dataService = tipSharedService.dataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.viewDpmResultsService = viewDpmResultsService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = tipSharedService.uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    prevRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    nextRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() + 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    firstRecord() {
        this.domain.setCurrentRecordIndex(0);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    lastRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentGridResults().length - 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    setRecord(record: any) {
        this.domain.setCurrentSelectedRecord(record);
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.RECORD_CHANGED);
    }

    allowPrev() {
        return this.domain && !this.domain.isRecordEdited() && this.domain.getCurrentGridResults() && this.domain.getCurrentRecordIndex() > 0;
    }

    allowNext() {
        return this.domain && !this.domain.isRecordEdited() && this.domain.getCurrentGridResults()
            && this.domain.getCurrentRecordIndex() < this.domain.getCurrentGridResults().length - 1;
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].VIEW_DPM_RESULTS);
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
        // Add delete/reactivate logic here

        // Use following methods to remove row from grid and navigation
        this.headerButtonRowComponent.removeFromGrid();
        this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
    }
}
