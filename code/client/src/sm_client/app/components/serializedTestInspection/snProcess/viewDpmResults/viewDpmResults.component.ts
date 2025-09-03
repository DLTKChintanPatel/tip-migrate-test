// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {ViewDpmResultsService} from './viewDpmResults.service';
import {ViewDpmResultsDomain} from './viewDpmResults.domain';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';

@Component({
    selector: 'view-dpm-results',
    templateUrl: './viewDpmResults.html',
    standalone: false
})
export class ViewDpmResults extends BaseComponentController implements OnInit, OnDestroy{
    viewDpmResultsService: ViewDpmResultsService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ViewDpmResultsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(viewDpmResultsService: ViewDpmResultsService,
        viewDpmResultsDomain: ViewDpmResultsDomain, tipSharedService: TipSharedService) {
        super("viewDpmResults", tipSharedService.angularDataService, tipSharedService.uiRouter, viewDpmResultsDomain, tipSharedService);

        this.domain = viewDpmResultsDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.viewDpmResultsService = viewDpmResultsService;
        this.vari = this.angularDataService.returnLanguage();
        this.uiRouter = tipSharedService.uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.validateUnAuthorizedAccess("SNfrmViewDPMResults5", "NOT_AUTHORIZED");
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
}
