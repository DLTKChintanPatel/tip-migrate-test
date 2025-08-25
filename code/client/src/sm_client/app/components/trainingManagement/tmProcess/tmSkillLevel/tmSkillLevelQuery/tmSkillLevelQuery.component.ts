// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, ViewChild} from '@angular/core';
import { TipCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-code-maintenance-query-button-row/tip-code-maintenance-query-button-row.component';import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';
import { TmSkillLevelQueryService } from './tmSkillLevelQuery.service';
import {TmSkillLevelDomain} from '../tmSkillLevel.domain';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX, TM_SKILL_LEVEL_TABS } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { InspSkillLevelQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/inspSkillLevelQueryRequestDTO.model';
// TODO: Fix hlog import - import $log from "hlog";
import { TmSkillLevelCommonController } from '../tmSkillLevelCommonController';
import { getStringValueForTriStateCheckbox } from 'src/sm_client/app/utils/tipUtils';
import { TmSkillLevelService } from '../tmSkillLevel.service';
import { InspectionSkillLevelResponseDTO } from 'src/sm_client/app/common/dataservice/dto/inspectionSkillLevelResponseDTO.model';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
@Component({
	selector: 'tm-skill-level-query',
	templateUrl: './tmSkillLevelQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, DxCheckBoxModule, GenericCodeMaintenanceQueryComponent],
        TipCodeMaintenanceQueryButtonRowComponent,        GenericCodeMaintenanceQueryButtonRowComponent,    
  })
export class TmSkillLevelQuery extends TmSkillLevelCommonController implements OnInit, OnDestroy {
    tmSkillLevelQueryService: TmSkillLevelQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: TmSkillLevelDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    previousStateName: string;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(tmSkillLevelQueryService: TmSkillLevelQueryService, 
            tmSkillLevelDomain: TmSkillLevelDomain, tipSharedService: TipSharedService, tmSkillLevelService: TmSkillLevelService) {
        super("tmSkillLevelQuery", tmSkillLevelDomain, tipSharedService, tmSkillLevelService);
        
        this.tmSkillLevelQueryService = tmSkillLevelQueryService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = tmSkillLevelDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
    }

    ngOnInit(): void {
        super.onInit();
        if(!this.tipSharedService.stateInfoService.getPreviousState().includes('tmskilllevel')) {
            this.domain.clearQueryData();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryData(): void {
        let params: InspSkillLevelQueryRequestDTO = {
            "businessUnit":            this.userData.businessUnit,
            "rStatus":                 this.domain.queryData.active ? "A" : "I",
            "skillLevel":              this.domain.queryData.skillLevel,
            "preSkillLevel":           this.domain.queryData.preSkillLevel,
            "skillDesc":               this.domain.queryData.skillDesc,
            "appliesToAm":             getStringValueForTriStateCheckbox(this.domain.queryData.appliesToAm),
            "appliesToNc":             getStringValueForTriStateCheckbox(this.domain.queryData.appliesToNc),
            "appliesToCa":             getStringValueForTriStateCheckbox(this.domain.queryData.appliesToCa),
            "appliesToRi":             getStringValueForTriStateCheckbox(this.domain.queryData.appliesToRi),
            "appliesToGt":             getStringValueForTriStateCheckbox(this.domain.queryData.appliesToGt),
            "appliesToSn":             getStringValueForTriStateCheckbox(this.domain.queryData.appliesToSn),
            "appliesToIp":             getStringValueForTriStateCheckbox(this.domain.queryData.appliesToIp),
            "appliesToTm":             getStringValueForTriStateCheckbox(this.domain.queryData.appliesToTm),
            "allowSupervisorOverride": getStringValueForTriStateCheckbox(this.domain.queryData.allowSupervisorOverride),
            "queryLbu":                this.domain.queryData.usingChildren,
        };
        // TODO: Fix hlog usage - $log.info(`getTmSkillLevelQueryResult start: ${new Date().getTime() - this.domain.startMs}`);
        this.tmSkillLevelQueryService.getTmSkillLevelQueryResult(params).subscribe(data =>{
            // TODO: Fix hlog usage - $log.info(`getTmSkillLevelQueryResult received: ${new Date().getTime() - this.domain.startMs}`);
            let response: InspectionSkillLevelResponseDTO = data;
            if (response.message && !this.isMessageTypeInfo(response.message, response.messageType)) {
                this.messageDialogBoxService.show(this.getVariMessage(response.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.clearGridRelatedInfo();
                // this.domain.headerFlagsReset();
                this.domain.originalGridData = response.gInspSkillLevel;
                this.domain.currentGridResults = lodash.cloneDeep(response.gInspSkillLevel);
                this.domain.newQueryExecuted = true;
                this.domain.modifiedCritRecord = null;
                this.queryComponent.navToTab(TM_SKILL_LEVEL_TABS.LIST);
            }
        });
    }

}
