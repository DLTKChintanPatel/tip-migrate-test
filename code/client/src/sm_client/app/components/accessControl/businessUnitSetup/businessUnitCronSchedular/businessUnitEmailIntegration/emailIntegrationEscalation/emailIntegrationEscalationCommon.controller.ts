import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { TEscalationOptions } from "src/sm_client/app/common/dataservice/domain/tEscalationOptions.model";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../../../businessUnitSetup.domain";
import { BusinessUnitEmailIntegrationDomain } from "../businessUnitEmailIntegration.domain";
import { BusinessUnitEmailIntegrationCommonController } from "../businessUnitEmailIntegrationCommon.controller";
import { EmailIntegrationEscalationService } from "./emailIntegrationEscalation.service";
import { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";

export class EmailIntegrationEscalationCommonController extends BusinessUnitEmailIntegrationCommonController {
    
    ScheduleTime: string;
    queryData: AgentInfoDTO;
    agentInfoListEscalation: AgentInfoDTO = {};
    TEscalationOptions: TEscalationOptions = {};
    OriginalTEscalationOptions: TEscalationOptions;
    ScheduleDay: string;
    daysList: string[];
    ScheduleDate: number;
    ScheduleIntervalNumber: number;
    screenIsViewOnly: boolean;
    recordEdited: boolean;

    constructor(
        name: string,
        public emailIntegrationEscalationService: EmailIntegrationEscalationService, 
        public domain: BusinessUnitEmailIntegrationDomain,
        public businessSetupDomain: BusinessUnitSetupDomain,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super(name, domain , businessSetupDomain, tipSharedService, router);

        if (this.userData.menuAccessMap.ACfrmAcBum332 && this.userData.menuAccessMap.ACfrmAcBum332.accessType == 'E') {
            this.screenIsViewOnly = false;
        } else {
            this.screenIsViewOnly = true;
        }
    }

    getAgentDetailForEscalation() {
        let params: AgentsInfoRequestDTO = {
            "businessUnit":  this.businessSetupDomain.currentBuRecord.businessUnit,
            "agentType":     "ESCALATION",
            "interfaceType": "CRONS"
        };

        this.emailIntegrationEscalationService.getAgentDetail(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data.agentInfoList && data.agentInfoList.length > 0) {
                this.domain.agentData = lodash.cloneDeep(data.agentInfoList[0]);
                this.domain.dispatchEvent('INITIALIZE_ESCALATION_CRON');
            } else {
                this.domain.agentData = {};
                this.domain.dispatchEvent('INITIALIZE_ESCALATION_CRON');
            }
        });
    }

    setAgentInfos() {
        this.userData = lodash.cloneDeep(this.domain.agentData);
        this.agentInfoListEscalation = lodash.cloneDeep(this.domain.agentData);
        this.TEscalationOptions = lodash.cloneDeep(this.domain.agentData.agentOptions['TEscalationOptions.Data']);
        this.OriginalTEscalationOptions = lodash.cloneDeep(this.domain.agentData.agentOptions['TEscalationOptions.Data']);
        this.TEscalationOptions.SendCC = this.booleanToTF(this.TEscalationOptions.SendCC);
        this.setScheduleTime();
    }

    convertScheduleTimeToString() {
        if (this.TEscalationOptions.ScheduleType == 'Daily' && this.ScheduleTime) {
            return this.convertTimeToString();
        } else if (this.TEscalationOptions.ScheduleType == 'Weekly') {
            return '' + this.daysList.indexOf(this.ScheduleDay) + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.TEscalationOptions.ScheduleType == 'Monthly') {
            return '' + this.ScheduleDate + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.TEscalationOptions.ScheduleType != 'Daily' ) {
            return '' + this.ScheduleIntervalNumber;
        } else {
            return '';
        }
    }

    convertTimeToString() {
        let time: any = this.ScheduleTime;
        time = time.split(":");
        let hours = parseInt(time[0]);
        let minutes = parseInt(time[1]);
        let seconds = parseInt(time[2]);
        const suffix = (hours > 11) ? 'PM' : 'AM';
        hours = (hours % 12) ? hours % 12 : 12;
        return '' +
            (hours < 10 ? '0' : '') +
            hours +
            ':' +
            (minutes < 10 ? '0' : '') +
            minutes +
            ':' +
            (seconds < 10 ? '0' : '') +
            seconds +
            '' +
            suffix;
    }

    setScheduleTime() {
        if (this.OriginalTEscalationOptions.ScheduleInterval != '') {
            let timeList = this.OriginalTEscalationOptions.ScheduleInterval.split(':');
            if (this.OriginalTEscalationOptions.ScheduleType == 'Daily') {
                this.convertStringToTime(timeList.slice(0));
            } else if (this.OriginalTEscalationOptions.ScheduleType == 'Weekly') {
                let i = 0;
                this.ScheduleDay = this.daysList[Number.parseInt(timeList[i]) ? Number.parseInt(timeList[i]) : 0];
                i++;
                this.convertStringToTime(timeList.slice(1));
            } else if (this.OriginalTEscalationOptions.ScheduleType == 'Monthly') {
                let i = 0;
                this.ScheduleDate = Number.parseInt(timeList[i++]);
                this.convertStringToTime(timeList.slice(1));
            } else if (this.OriginalTEscalationOptions.ScheduleType != 'Daily') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.ScheduleIntervalNumber = this.OriginalTEscalationOptions.ScheduleInterval ? Number.parseInt(this.OriginalTEscalationOptions.ScheduleInterval) : null;
            } else {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
            }
        }
        
    }

    convertStringToTime(timeList, i = 0) {
        if (!timeList.length) return;
        let hh;
        let mm = 0;
        let ss = 0;
        if (timeList.length > i) {
            hh = Number.parseInt(timeList[i]);
        }
        i++;
        if (timeList.length > i) {
            mm = Number.parseInt(timeList[i]);
        }
        i++;
        if (timeList.length > i) {
            ss = Number.parseInt(timeList[i]);
            if (timeList[i].includes('PM')) {
                hh = hh == 12 ? 12 : (hh + 12);
            } else {
                hh = hh == 12 ? 0 : hh;
            }
        }
        i++;
        this.ScheduleTime = (hh < 10 ? '0' : '') + hh.toString() + ":" + (mm <10 ? '0' : '') + mm.toString() + ":" + 
        (ss < 10 ? '0' : '') + ss.toString();
    
    }

    showWarningMessage(message: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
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