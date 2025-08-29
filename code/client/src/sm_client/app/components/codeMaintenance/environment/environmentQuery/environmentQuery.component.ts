// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { EnvironmentQueryService } from './environmentQuery.service';
import {EnvironmentDomain} from '../environment.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import {EnvironmentListRequestDTO} from "src/sm_client/app/common/dataservice/dto/environmentListRequestDTO.model";
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
	selector: 'environment-query',
	templateUrl: './environmentQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent]
})
export class EnvironmentQuery extends BaseComponentController {
    environmentQueryService: EnvironmentQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: EnvironmentDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(environmentQueryService: EnvironmentQueryService, angularDataService: AngularDataService, 
        environmentDomain: EnvironmentDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("environmentQuery", angularDataService, navigationService, environmentDomain, tipSharedService);
        
        this.environmentQueryService = environmentQueryService;
        this.angularDataService = angularDataService;
        this.domain = environmentDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {
        let params: EnvironmentListRequestDTO = {
            environment: this.domain.userData.environment,
            environmentDesc: this.domain.userData.environmentDesc,
            businessUnit: this.userData.businessUnit
        };

        this.environmentQueryService.getEnvironmentList(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.environmentList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
