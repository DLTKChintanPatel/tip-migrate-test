// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {ContractToLocationRelationService} from './contractToLocationRelation.service';
import {ContractToLocationRelationDomain} from './contractToLocationRelation.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { ContractToLocationRelationCommonController } from './contractToLocationRelationCommon.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX, DOMAIN_EVENT_TYPES } from '../../../../common/enums-angular';
import { NcGeneralContractDataDTO } from '../../../../../common/dataservice/dto/NcGeneralContractDataDTO.model';
import { objectIsEmpty } from '../../../../../utils/objectUtils';
import lodash from 'lodash';

@Component({
	selector: 'contract-to-location-relation',
    templateUrl: './contractToLocationRelation.html'
  })
export class ContractToLocationRelation extends ContractToLocationRelationCommonController implements OnInit, OnDestroy{
    contractToLocationRelationService: ContractToLocationRelationService;
    dataService: DataService;
    vari: any[];
    domain: ContractToLocationRelationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(contractToLocationRelationService: ContractToLocationRelationService, dataService: DataService,
        contractToLocationRelationDomain: ContractToLocationRelationDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("contractToLocationRelation", contractToLocationRelationService, dataService, messageDialogBoxService, uiRouter, contractToLocationRelationDomain, tipSharedService);

        this.domain = contractToLocationRelationDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.contractToLocationRelationService = contractToLocationRelationService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.getContractLocationRelData(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].CONTRACT_TO_LOCATION_RELATION);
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
