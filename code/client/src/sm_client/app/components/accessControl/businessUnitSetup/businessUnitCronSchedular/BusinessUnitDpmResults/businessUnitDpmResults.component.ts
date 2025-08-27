import { RouterModule } from '@angular/router';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../../businessUnitSetup.domain";

// TODO: Fix hlog import - import $log from "hlog";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { BusinessUnitDpmResultsDomain } from "./businessUnitDpmResults.domain";
import { BusinessUnitDpmResultsService } from "./businessUnitDpmResults.service";
import { ChangeAgentStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/changeAgentStatusRequestDTO.model";
import { BusinessUnitDpmResultsCommonController } from "./businessUnitDpmResultsCommon.controller";

const SERVICE_TYPE = 'CRONS';
const AGENT_TYPE = 'DPM';
const AGENT_STATUS_OPTIONS = {
    "ACTIVE":  'Active',
    "STOPPED": 'Stopped'
};
@Component({
    selector: 'business-unit-auto-sampling',
    templateUrl: './businessUnitDpmResults.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class BusinessUnitDpmResultsComponent extends BaseComponentController implements OnInit, OnDestroy {

    screenIsViewOnly: boolean;

    constructor(private businessUnitDpmResultsService: BusinessUnitDpmResultsService, 
        public domain: BusinessUnitDpmResultsDomain,public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService) {
            super("businessUnitDpmResults", tipSharedService.angularDataService, tipSharedService.navigationService, domain, 
            tipSharedService);
        }

    ngOnInit(): void {

        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.businessSetupDomain, 'UPDATE_LANG',  () => {
            this.vari = this.angularDataService.returnLanguage();
        });
       
        this.subscribeToEventQueueService(this.businessSetupDomain, 'RECORD_CHANGED', () => {
            this.domain.clear();
            this.initializeComponent();
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitDpmResults") && this.name == 'businessUnitDpmResultsController') {
            this.domain.clear();
        }
        this.initializeComponent();
    }

    initializeComponent(): void {
        if (this.businessSetupDomain) {
            this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';
            this.getResults();
        } else {
            this.screenIsViewOnly = true;
        }
    }

    getResults(): void {
        let params: AgentsInfoRequestDTO = {
            "businessUnit": this.businessSetupDomain.currentBuRecord.businessUnit,
            "serviceType":  SERVICE_TYPE,
            "agentType":    AGENT_TYPE,
        };

        this.businessUnitDpmResultsService.getAgentDetail(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.agentInfoList && data.agentInfoList.length) {
                    this.domain.agentData = data.agentInfoList[0];
                } else {
                    this.domain.agentData = {};
                }
                this.domain.dispatchEvent('INITIALIZE_DPM_RESULTS_CRON');
            });
    }

    valueChanged(): void {
        this.domain.recordEdited = true;
    }

    saveChanges(): void {
        this.domain.dispatchEvent('SAVE_DPM_RESULTS_CHANGES');
    }

    cancelChanges(): void {
        this.domain.recordEdited = false;
        this.domain.dispatchEvent('CANCEL_DPM_RESULTS_CHANGES');
    }

    showWarningMessage(message: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    changeAgentStatus(): void {
        const agent = this.domain.agentData;
        let params: ChangeAgentStatusRequestDTO = {
            "agentStatusPk":    agent.agentStatusPk,
            "scheduleInterval": agent.agentOptions['TDPMOptions.Data'].ScheduleInterval,
            "scheduleType":     agent.agentOptions['TDPMOptions.Data'].ScheduleType,
            "businessUnit":     this.userData.businessUnit,
            "mrpType":          agent.mrpType,
            "status":           agent.agentStatus,
        };
        if (agent.agentStatus == AGENT_STATUS_OPTIONS.STOPPED) {
            this.domain.agentData.agentStatus = AGENT_STATUS_OPTIONS.ACTIVE;
            params.status = AGENT_STATUS_OPTIONS.ACTIVE;
        } else {
            this.domain.agentData.agentStatus = AGENT_STATUS_OPTIONS.STOPPED;
            params.status = AGENT_STATUS_OPTIONS.STOPPED;
        }
        this.businessUnitDpmResultsService.changeAgentStatus(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.getResults();
                }
            });
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

}// Missing CommonModule export
