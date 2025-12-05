import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { BusinessUnitSetupDomain } from "../../../businessUnitSetup.domain";
import { BusinessUnitLaborDataSyncDomain } from "../businessUnitLaborDataSync.domain";
import { BusinessUnitLaborDataSyncService } from "../businessUnitLaborDataSync.service";
import { BusinessUnitLaborDataSyncCommonController } from "../businessUnitLaborDataSyncCommon.controller";
import { OptionsService } from "./options.service";

const AGENT_OPTION_KEY = 'TLaborDataSyncOptions.Data';

@Component({
    selector: 'options',
    templateUrl: "./options.html",
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})
export class OptionsComponent extends BusinessUnitLaborDataSyncCommonController implements OnInit, OnDestroy {

    queryData?: AgentInfoDTO;
    interfaceAgentOptionsData?: any;

    constructor(private optionsService: OptionsService, businessUnitLaborDataSyncService: BusinessUnitLaborDataSyncService,
        public domain: BusinessUnitLaborDataSyncDomain, public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, router: Router) {
            super("options", businessUnitLaborDataSyncService, domain, businessSetupDomain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();

        this.queryData = lodash.cloneDeep(this.domain.agentData);
        this.interfaceAgentOptionsData = {};

        if (!objectIsEmpty(lodash.get(this.domain.agentData, `agentOptions['TLaborDataSyncOptions.Data']`, {}))) {
            this.interfaceAgentOptionsData = lodash.get(this.domain.agentData, `agentOptions['TLaborDataSyncOptions.Data']`);
        }
        this.subscribeToEventQueueService(this.domain, 'CANCEL_LABOR_DATA_SYNC_CHANGES', () => {
            this.initLaborData();
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_LABOR_DATA_SYNC_CHANGES', () => {
            this.saveScheduleData();
        });
        this.subscribeToEventQueueService(this.domain, 'INITIALIZE_LABOR_DATA_SYNC_CRON', () => {
            this.initLaborData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    initLaborData() {
        this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, `agentOptions['TLaborDataSyncOptions.Data']`, {}));
        this.queryData = lodash.cloneDeep(this.domain.agentData);
        if (this.interfaceAgentOptionsData.autoCleanupThreshold == null) {
            this.interfaceAgentOptionsData.autoCleanupThreshold = 24;
        }
    }

    saveScheduleData() {
        let agentOptionsString = this.queryData.agentOptionsString;
        let agentOptionsJson = JSON.parse(agentOptionsString);
        agentOptionsJson[AGENT_OPTION_KEY] = lodash.cloneDeep(this.interfaceAgentOptionsData);
        agentOptionsString = JSON.stringify(agentOptionsJson);
        let params: UpdateAgentStatusViewRequestDTO = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.userData.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false
        };
        this.optionsService.saveAgentsInfo(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.recordEdited = false;
                    this.domain.agentData = data.agentInfo ? data.agentInfo : {};
                    this.initLaborData();
                }
            });
    }

}// Missing CommonModule export
