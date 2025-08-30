// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
import { Component, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TmTrainingTypeQueryService } from './tmTrainingTypeQuery.service';
import {TmTrainingTypeDomain} from '../tmTrainingType.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
// TODO: Fix hlog import - import $log from "hlog";
@Component({
	selector: 'tm-training-type-query',
	templateUrl: './tmTrainingTypeQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent]
    })
export class TmTrainingTypeQuery extends BaseComponentController {
    tmTrainingTypeQueryService: TmTrainingTypeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TmTrainingTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(tmTrainingTypeQueryService: TmTrainingTypeQueryService, angularDataService: AngularDataService, 
        tmTrainingTypeDomain: TmTrainingTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("tmTrainingTypeQuery", angularDataService, navigationService, tmTrainingTypeDomain, tipSharedService);
        
        this.tmTrainingTypeQueryService = tmTrainingTypeQueryService;
        this.angularDataService = angularDataService;
        this.domain = tmTrainingTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData(): void {
        if (this.queryComponent && this.queryComponent.performQuery) {
            this.queryComponent.performQuery();
        }
    }
}
