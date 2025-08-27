// LINT_TAG 6E63FF06150429ADFA8A266A1672B5B5E3185A9B66CF7513D8A5B7EFBD1F7285
'use strict';
import { GPlanningTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gPlanningTypeRequestDTO.model';
import { PlanningTypeQueryService } from './planningTypeQuery.service';
import {MESSAGE_DIALOG_BOX} from '../../../../../components/common/enums-angular';

import { Component, OnInit, OnDestroy, Inject} from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { PlanningTypeDomain } from '../planningType.domain';
import { triStateCheckBoxToggled } from '../../../../../utils/dxUtils/dxCheckboxUtils';
import { PlanningTypeCommonController } from '../planningTypeCommon.controller';
// TODO: Fix hlog import - import $log from "hlog";
@Component({
	selector: 'planning-type-query',
	templateUrl: './planningTypeQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],  })

export class PlanningTypeQuery extends PlanningTypeCommonController implements OnInit, OnDestroy {
    planningTypeQueryService: PlanningTypeQueryService;

    vari: any[];
    domain: PlanningTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    constructor(planningTypeQueryService: PlanningTypeQueryService,
        planningTypeDomain: PlanningTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("planningTypeQuery",planningTypeQueryService,messageDialogBoxService, navigationService, planningTypeDomain, tipSharedService);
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
        // TODO: Fix hlog usage - $log.info( 'clearQuery' );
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
