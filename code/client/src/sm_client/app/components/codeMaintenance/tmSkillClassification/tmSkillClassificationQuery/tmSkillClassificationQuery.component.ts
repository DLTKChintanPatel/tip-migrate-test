// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
import { Component, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TmSkillClassificationQueryService } from './tmSkillClassificationQuery.service';
import {TmSkillClassificationDomain} from '../tmSkillClassification.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
	selector: 'tm-skill-classification-query',
	templateUrl: './tmSkillClassificationQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent]
    })
export class TmSkillClassificationQuery extends BaseComponentController {
    tmSkillClassificationQueryService: TmSkillClassificationQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TmSkillClassificationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(tmSkillClassificationQueryService: TmSkillClassificationQueryService, angularDataService: AngularDataService, 
        tmSkillClassificationDomain: TmSkillClassificationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService,  tipSharedService: TipSharedService) {
        super("tmSkillClassificationQuery", angularDataService, navigationService, tmSkillClassificationDomain, tipSharedService);
        
        this.tmSkillClassificationQueryService = tmSkillClassificationQueryService;
        this.angularDataService = angularDataService;
        this.domain = tmSkillClassificationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData(): void {
        if (this.queryComponent && this.queryComponent.performQuery) {
            this.queryComponent.performQuery();
        }
    }
}
