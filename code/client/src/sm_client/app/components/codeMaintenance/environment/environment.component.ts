// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {EnvironmentService} from './environment.service';
import {EnvironmentDomain} from './environment.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { EnvironmentUpdateRequestDTO } from '../../../common/dataservice/dto/environmentUpdateRequestDTO.model';

@Component({
	selector: 'environment',
    templateUrl: './environment.html'
  })
export class Environment extends BaseComponentController implements OnInit, OnDestroy{
    environmentService: EnvironmentService;
    dataService: DataService;
    vari: any[];
    domain: EnvironmentDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(environmentService: EnvironmentService, dataService: DataService,
        environmentDomain: EnvironmentDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("environment", dataService, uiRouter, environmentDomain, rootScope);

        this.domain = environmentDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.environmentService = environmentService;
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
        warningMessage = warningMessage.replace("%1%", this.vari[0].ENVIRONMENT);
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
        let params : EnvironmentUpdateRequestDTO= {
            environment: {
                ...this.domain.currentSelectedRecord,
                rstatus: isReactivating ? 'A' : 'I',
            },
            isNew:        false,
            businessUnit: this.userData.businessUnit,
        };
        if (isReactivating) {
            params.isReactivating = true;
        }

        this.environmentService.saveOrUpdateRecord(params).subscribe(data => {
            if (data?.message) {
                let message = data?.message;
                this.warningMessage = this.getVariMessage(message);
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].ENVIRONMENT);
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.headerButtonRowComponent.removeFromGrid();
                this.headerButtonRowComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }
}
