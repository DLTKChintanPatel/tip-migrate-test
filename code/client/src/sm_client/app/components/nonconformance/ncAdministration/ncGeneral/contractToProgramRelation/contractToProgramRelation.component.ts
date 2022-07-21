// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, resolveForwardRef, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import {ContractToProgramRelationService} from './contractToProgramRelation.service';
import {ContractToProgramRelationDomain} from './contractToProgramRelation.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import DataService from "../../../../../common/dataservice/dataService";
import {GenericCodeMaintenanceHeaderButtonRowComponent} from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import {CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX} from "../../../../common/enums-angular";
import { ContractToProgramRelationCommonController } from './contractToProgramRelationCommon.controller';


@Component({
	selector: 'contract-to-program-relation',
    templateUrl: './contractToProgramRelation.html'
  })
export class ContractToProgramRelation extends ContractToProgramRelationCommonController implements OnInit, OnDestroy{
    contractToProgramRelationService: ContractToProgramRelationService;
    dataService: DataService;
    vari: any[];
    domain: ContractToProgramRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(contractToProgramRelationService: ContractToProgramRelationService, dataService: DataService,
        contractToProgramRelationDomain: ContractToProgramRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("contractToProgramRelation", contractToProgramRelationService, dataService, messageDialogBoxService, uiRouter, contractToProgramRelationDomain, tipSharedService);

        this.domain = contractToProgramRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.contractToProgramRelationService = contractToProgramRelationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.getContractData(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}
