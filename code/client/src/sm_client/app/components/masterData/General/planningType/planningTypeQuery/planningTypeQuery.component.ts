// LINT_TAG 6E63FF06150429ADFA8A266A1672B5B5E3185A9B66CF7513D8A5B7EFBD1F7285
'use strict';
import { GPlanningTypeRequestDTO } from '../../../../../common/dataservice/dto/gPlanningTypeRequestDTO.model';
import { PlanningTypeQueryService } from './planningTypeQuery.service';
import {MESSAGE_DIALOG_BOX} from '../../../../../components/common/enums-angular';

import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { PlanningTypeDomain } from '../planningType.domain';
import { triStateCheckBoxToggled } from '../../../../../utils/dxUtils/dxCheckboxUtils';
import { PlanningTypeCommonController } from '../planningTypeCommon.controller';
import $log from 'hlog';
@Component({
	selector: 'planning-type-query',
	templateUrl: './planningTypeQuery.html'
  })

export class PlanningTypeQuery extends PlanningTypeCommonController implements OnInit, OnDestroy {
    planningTypeQueryService: PlanningTypeQueryService;

    vari: any[];
    domain: PlanningTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    constructor(planningTypeQueryService: PlanningTypeQueryService,
        planningTypeDomain: PlanningTypeDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("planningTypeQuery",planningTypeQueryService,messageDialogBoxService, uiRouter, planningTypeDomain, tipSharedService);
        this.planningTypeQueryService = planningTypeQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = planningTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
        this.setAccess();
    }
    ngOnDestroy(): void {
        super.onInit();
    }
    ngOnInit(): void {
        super.onDestroy();
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.query = {
            "active":        true,
            "usingChildren": false
        };
    }

    query() {
        this.domain.jumpToListTab = 1;
        super.populatePlanningTypeList();
    }
}
