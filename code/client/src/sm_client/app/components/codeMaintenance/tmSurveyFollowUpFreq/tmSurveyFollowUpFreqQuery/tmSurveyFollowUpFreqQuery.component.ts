// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
import { Component, ViewChild} from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TmSurveyFollowUpFreqQueryService } from './tmSurveyFollowUpFreqQuery.service';
import {TmSurveyFollowUpFreqDomain} from '../tmSurveyFollowUpFreq.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
@Component({
	selector: 'tm-survey-follow-up-freq-query',
	templateUrl: './tmSurveyFollowUpFreqQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent]
    })
export class TmSurveyFollowUpFreqQuery extends BaseComponentController {
    tmSurveyFollowUpFreqQueryService: TmSurveyFollowUpFreqQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TmSurveyFollowUpFreqDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(tmSurveyFollowUpFreqQueryService: TmSurveyFollowUpFreqQueryService, angularDataService: AngularDataService, 
        tmSurveyFollowUpFreqDomain: TmSurveyFollowUpFreqDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("tmSurveyFollowUpFreqQuery", angularDataService, navigationService, tmSurveyFollowUpFreqDomain, tipSharedService);
        
        this.tmSurveyFollowUpFreqQueryService = tmSurveyFollowUpFreqQueryService;
        this.angularDataService = angularDataService;
        this.domain = tmSurveyFollowUpFreqDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData(): void {
        if (this.queryComponent && this.queryComponent.performQuery) {
            this.queryComponent.performQuery();
        }
    }
}
