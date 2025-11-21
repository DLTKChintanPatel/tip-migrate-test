import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { TSRLetterDistributionOptions } from "src/sm_client/app/common/dataservice/domain/tSRLetterDistributionOptions.model";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { TipTrueFalseValueDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { isNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { BusinessUnitSetupDomain } from "../../../businessUnitSetup.domain";
import { BusinessUnitLetterDistributionDomain } from "../businessUnitLetterDistribution.domain";
import { BusinessUnitLetterDistributionService } from "../businessUnitLetterDistribution.service";
import { BusinessUnitLetterDistributionCommonController } from "../businessUnitLetterDistributionCommon.controller";
import { ScheduleService } from "./schedule.service";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

const AGENT_OPTION_KEY = 'TSRLetterDistOptions.Data';
const NAN_VALUE = NaN;

@Component({
    selector: 'schedule',
    templateUrl: './schedule.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        LoginIdFindFormComponent,
        TipTrueFalseValueDirective
    ],
})
export class ScheduleComponent extends BusinessUnitLetterDistributionCommonController implements  OnInit, OnDestroy {

    interfaceAgentOptionsData: TSRLetterDistributionOptions;
    ScheduleDay: string;
    daysList: string[];
    ScheduleTime: string;
    ScheduleDate: number;
    ScheduleIntervalNumber: number;
    queryData: AgentInfoDTO;
    interfaceServer: string[];
    scheduledTypes: string[];
    monthList: number[];
    loggingLevel: string[];

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent)  set loginIdFindInit(element:   LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    constructor(private scheduleService: ScheduleService, businessUnitLetterDistributionService: BusinessUnitLetterDistributionService,
        public domain: BusinessUnitLetterDistributionDomain, public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, router: Router) {
        super("schedule", businessUnitLetterDistributionService, domain, businessSetupDomain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'CANCEL_LETTER_DISTRIBUTION_CHANGES', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(this.domain.agentData.agentOptions['TSRLetterDistOptions.Data']);
            this.queryData = lodash.cloneDeep(this.domain.agentData);
            this.setScheduleTime();
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_LETTER_DISTRIBUTION_CHANGES', () => {
            this.saveScheduleData();
        });
        this.subscribeToEventQueueService(this.domain, 'INITIALIZE_LETTER_DISTRIBUTION_CRON', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(this.domain.agentData.agentOptions['TSRLetterDistOptions.Data']);
            this.queryData = lodash.cloneDeep(this.domain.agentData);
            this.setScheduleTime();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {

        this.userData = this.angularDataService.getUser().getUserData();
        this.interfaceServer = [];
        this.scheduledTypes = [ "", "Minutes", "Hours", "Daily", "Weekly", "Monthly" ];
        this.daysList = [ "", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun" ];
        this.monthList = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28 ];
        this.loggingLevel = [ "Errors", "Warnings", "Detailed", "Debugging" ];
        this.queryData = lodash.cloneDeep(this.domain.agentData);
        this.interfaceAgentOptionsData = {};
        this.getActiveRecords();

        let LetterDistributionAgentOptions = lodash.get(this.domain.agentData, `agentOptions['TSRLetterDistOptions.Data']`, {});
        if (!objectIsEmpty(LetterDistributionAgentOptions)) {
            this.interfaceAgentOptionsData = lodash.cloneDeep(LetterDistributionAgentOptions);
            this.setScheduleTime();
        }
       
    }

    setScheduleTime(): void {
        if (this.interfaceAgentOptionsData.ScheduleInterval != '') {
            let timeList = this.interfaceAgentOptionsData.ScheduleInterval.split(':');
            if (this.interfaceAgentOptionsData.ScheduleType == 'Daily') {
                this.convertStringToTime(timeList.slice(0));
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Weekly') {
                let i = 0;
                this.ScheduleDay = this.daysList[Number.parseInt(timeList[i]) ? Number.parseInt(timeList[i]) : 0];
                i++;
                this.convertStringToTime(timeList.slice(1));
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Monthly') {
                let i = 0;
                this.ScheduleDate = Number.parseInt(timeList[i++]);
                this.convertStringToTime(timeList.slice(1));
            } else if (this.interfaceAgentOptionsData.ScheduleType != 'Daily') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.ScheduleIntervalNumber = this.interfaceAgentOptionsData.ScheduleInterval ? Number.parseInt(this.interfaceAgentOptionsData.ScheduleInterval) : null;
            } else {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
            }
        }
        if (this.interfaceAgentOptionsData.NoOfDaysToPurgeLog == null || this.interfaceAgentOptionsData.NoOfDaysToPurgeLog == undefined) {
            this.interfaceAgentOptionsData.NoOfDaysToPurgeLog = 90;
        }
    }

    convertStringToTime(timeList, i = 0): void {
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

    convertScheduleTimeToString(): string {
        if (this.interfaceAgentOptionsData.ScheduleType == 'Daily' && this.ScheduleTime) {
            return this.convertTimeToString();
        } else if (this.interfaceAgentOptionsData.ScheduleType == 'Weekly') {
            return '' + this.daysList.indexOf(this.ScheduleDay) + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.interfaceAgentOptionsData.ScheduleType == 'Monthly') {
            return '' + this.ScheduleDate + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.interfaceAgentOptionsData.ScheduleType != 'Daily' ) {
            return '' + this.ScheduleIntervalNumber;
        } else {
            return '';
        }
    }

    convertTimeToString(): string {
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

    saveScheduleData(): void {
        let agentOptionsJson = {};
        this.setDefaultScheduleForLetterDistribution();
        agentOptionsJson[AGENT_OPTION_KEY] = lodash.cloneDeep(this.interfaceAgentOptionsData);
        agentOptionsJson[AGENT_OPTION_KEY].ScheduleInterval = this.convertScheduleTimeToString();
        let agentOptionsString = JSON.stringify(agentOptionsJson);
        let params: UpdateAgentStatusViewRequestDTO = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.businessSetupDomain.currentBuRecord.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false,
            "agentServer":    this.queryData.agentServer
        };
        this.scheduleService.saveAgentsInfo(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.recordEdited = false;
                    this.domain.agentData = data.agentInfo ? data.agentInfo : {};
                    this.interfaceAgentOptionsData = lodash.cloneDeep(this.domain.agentData.agentOptions['TSRLetterDistOptions.Data']);
                    this.queryData = lodash.cloneDeep(this.domain.agentData);
                    this.setScheduleTime();
                }
            });
    }

    getActiveRecords(): void {
        this.getServerInfo();
    }

    lookupAssignedTo(): void {
      
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }
    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent): void {
        
        this.interfaceAgentOptionsData.AdminLoginId = rows[0].loginId;
        this.valueChanged();
    }

    getServerInfo(): void {
        this.scheduleService.getAgentServers().subscribe(data => {
            if (data.agentServers) {
                this.interfaceServer = data.agentServers;
                this.interfaceServer.sort();
            } else {
                this.interfaceServer = [];
            }
        });
    }

    hourMinuteTimeValidation(): void {
        if (this.interfaceAgentOptionsData.ScheduleType == 'Minutes') {
            if (this.ScheduleIntervalNumber <= 0) {
                this.ScheduleIntervalNumber = 1;
            } else if (this.ScheduleIntervalNumber > 2147483647) {
                this.ScheduleIntervalNumber = 2147483647;
            }
        } else if (this.interfaceAgentOptionsData.ScheduleType == 'Hours') {
            if (this.ScheduleIntervalNumber <= 0) {
                this.ScheduleIntervalNumber = 1;
            } else if (this.ScheduleIntervalNumber > 2147483647) {
                this.ScheduleIntervalNumber = 2147483647;
            }
        }
        this.valueChanged();
    }

    refreshDataFields(): void {
        let params: UpdateAgentStatusViewRequestDTO = {
            "agentStatusPk": this.queryData.agentStatusPk,
            "businessUnit":  this.businessSetupDomain.currentBuRecord.businessUnit, // this.businessSetupDomain.currentBuRecord.businessUnit
        };
        this.scheduleService.getAgentInfo(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.agentData = data.agentInfoList ? data.agentInfoList[0] : {};
                    this.interfaceAgentOptionsData = lodash.cloneDeep(this.domain.agentData.agentOptions['TSRLetterDistOptions.Data']);
                    this.queryData = lodash.cloneDeep(this.domain.agentData);
                }
            });
    }

    setDefaultScheduleForLetterDistribution() {
        if (isNullOrEmpty(this.ScheduleDate) || lodash.isEqual(this.ScheduleDate, NAN_VALUE)) {
            this.interfaceAgentOptionsData.ScheduleType = "";
            return;
        }
        let defaultTime = new Date();
        defaultTime.setHours(0, 0, 0); //hour, min, sec
        this.ScheduleTime = "00:00:00";
        this.interfaceAgentOptionsData.ScheduleInterval = "";
        this.interfaceAgentOptionsData.ScheduleType = 'Monthly';
    }

    handleDeliveryDateFieldEditOption() {
        if (this.interfaceAgentOptionsData.EnableAutomateEmail == "F") {
            this.ScheduleDate = null;
        }
    }

}// Missing CommonModule export
