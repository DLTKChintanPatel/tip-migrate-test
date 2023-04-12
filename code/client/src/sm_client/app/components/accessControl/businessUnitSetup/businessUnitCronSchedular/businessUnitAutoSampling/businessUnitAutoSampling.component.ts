import { Component, OnInit, OnDestroy } from "@angular/core";
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../../businessUnitSetup.domain";
import { BusinessUnitAutoSamplingDomain } from "./businessUnitAutoSampling.domain";
import { BusinessUnitAutoSamplingService } from "./businessUnitAutoSampling.service";
import $log from 'hlog';
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { ChangeAgentStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/changeAgentStatusRequestDTO.model";


const SERVICE_TYPE = 'CRONS';
const AGENT_TYPE = 'AUTOSAMP';
const AGENT_STATUS_OPTIONS = {
    "ACTIVE":  'Active',
    "STOPPED": 'Stopped'
};

@Component({
    selector: 'business-unit-auto-sampling',
    templateUrl: './businessUnitAutoSampling.html',
})
export class BusinessUnitAutoSamplingComponent extends BaseComponentController implements OnInit, OnDestroy {

    screenIsViewOnly: boolean;

    constructor(private businessUnitAutoSamplingService: BusinessUnitAutoSamplingService, 
    public domain: BusinessUnitAutoSamplingDomain,public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService) {
        super("businessUnitAutoSampling", tipSharedService.angularDataService, tipSharedService.uiRouter, domain, 
        tipSharedService);
    }

    ngOnInit(): void {

        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.businessSetupDomain, 'UPDATE_LANG',  () => {
            this.vari = this.angularDataService.returnLanguage();
        });
      
        this.subscribeToEventQueueService(this.businessSetupDomain,"RECORD_CHANGED", () => {
            this.domain.clear();
            this.initializeComponent();
        } )

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }


    onConstructor(): void {

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling") && this.name == 'businessUnitAutoSamplingController') {
            this.domain.clear();
        }      
        this.initializeComponent();
    }

    initializeComponent(): void {
        if (this.businessSetupDomain) {
            //TODO: need to change the key to business Unit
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

        this.businessUnitAutoSamplingService.getAgentDetail(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.agentInfoList && data.agentInfoList.length) {
                    this.domain.agentData = data.agentInfoList[0];
                } else {
                    this.domain.agentData = {};
                }
                this.domain.dispatchEvent('INITIALIZE_AUTO_SAMPLING_CRON');
            });
    }

    valueChanged(): void {
        this.domain.recordEdited = true;
    }

    saveChanges(): void {
        this.domain.dispatchEvent('SAVE_AUTO_SAMPLING_CHANGES');
    }

    cancelChanges(): void {
        this.domain.recordEdited = false;
        this.domain.dispatchEvent('CANCEL_AUTO_SAMPLING_CHANGES');
    }

    showWarningMessage(message: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    changeAgentStatus(): void {
        const agent = this.domain.agentData;
        let params: ChangeAgentStatusRequestDTO = {
            "agentStatusPk":    agent.agentStatusPk,
            "scheduleInterval": agent.agentOptions['TAutoSampOptions.Data'].ScheduleInterval,
            "scheduleType":     agent.agentOptions['TAutoSampOptions.Data'].ScheduleType,
            "businessUnit":     this.userData.businessUnit, // this.businessSetupDomain.currentBuRecord.businessUnit,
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
        this.businessUnitAutoSamplingService.changeAgentStatus(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.getResults();
                }
            });
    }


    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && this.name != 'businessUnitAutoSamplingController') {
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
}