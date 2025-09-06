import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RiWarningCommonController } from '../RiWarningCommon.controller';
import { RiWarningScheduleService } from './riWarningSchedule.service';
import { RiWarningDomain } from '../riWarning.domain';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AgentInfoDTO } from 'src/sm_client/app/common/dataservice/dto/agentInfoDTO.model';
import { TRIWarningOptions } from 'src/sm_client/app/common/dataservice/domain/tRIWarningOptions.model';
import * as lodash from 'lodash';
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';

@Component({
    selector: 'ri-warning-schedule',
    templateUrl: './riWarningSchedule.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]})
export class RiWarningSchedule extends RiWarningCommonController implements OnInit, OnDestroy {
    riWarningScheduleService: RiWarningScheduleService;
    domain: RiWarningDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    recordEdited: boolean;
    isRunOnceHidden: boolean;
    isActiveDeactivateHidden: boolean;
    screenIsViewOnly: boolean;
    scheduledTypes: string[];
    daysList: string[];
    loggingLevel: string[];
    monthList: number[];
    enableDisableBtn: string;
    ScheduleIntervalNumber: number;
    OriginalTRIWarningOptions: { [key: string]: any};
    ScheduleDay: string;
    ScheduleDate: number;
    ScheduleTime: string;
    queryData: AgentInfoDTO;
    PageContent: string;
    tRIWarningOptions: TRIWarningOptions;
    interfaceServer: string[];

    constructor(riWarningScheduleService: RiWarningScheduleService, riWarningDomain: RiWarningDomain, 
        messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, protected router: Router) {
        super('riwarningschedule', navigationService, riWarningDomain, tipSharedService, router);
        this.riWarningScheduleService = riWarningScheduleService;
        this.domain = riWarningDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.initializeVariables();
        this.getServerInfo();
        this.getAgentDetailRiWarningSchedule();
    }
    
    ngOnDestroy(): void {
        super.onDestroy();
    }

    initializeVariables() {
        this.recordEdited = false;
        this.tRIWarningOptions = {};
        this.scheduledTypes = [ "", "Minutes", "Hours", "Daily", "Weekly", "Monthly" ];
        this.daysList = [ "", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun" ];
        this.monthList = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28 ];
        this.loggingLevel = [ "Errors", "Warnings", "Detailed", "Debugging" ];
        this.enableDisableBtn = this.getVariMessage("ACTIVE_AGENT");
        this.isRunOnceHidden = false;
        this.isActiveDeactivateHidden = false;
        this.interfaceServer = [];
        this.screenIsViewOnly = this.domain.accessType != 'E';
        this.userData = {};
    }

    valueChanged() {
        this.recordEdited = true;
    }

    convertScheduleTimeToString() {
        if (this.tRIWarningOptions.ScheduleType == 'Daily' && this.ScheduleTime) {
            return this.convertTimeToString();
        } else if (this.tRIWarningOptions.ScheduleType == 'Weekly') {
            return '' + this.daysList.indexOf(this.ScheduleDay) + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.tRIWarningOptions.ScheduleType == 'Monthly') {
            return '' + this.ScheduleDate + ((this.ScheduleTime) ? (':' + this.convertTimeToString()) : '');
        } else if (this.tRIWarningOptions.ScheduleType != 'Daily') {
            return '' + this.ScheduleIntervalNumber;
        } else {
            return '';
        }
    }

    setScheduleTime() {
        if (this.OriginalTRIWarningOptions.ScheduleInterval != '') {
            let timeList = this.OriginalTRIWarningOptions.ScheduleInterval.split(':');
            if (this.OriginalTRIWarningOptions.ScheduleType == 'Daily') {
                this.convertStringToTime(timeList.slice(0));
            } else if (this.OriginalTRIWarningOptions.ScheduleType == 'Weekly') {
                let i = 0;
                this.ScheduleDay = this.daysList[Number.parseInt(timeList[i]) ? Number.parseInt(timeList[i]) : 0];
                i++;
                this.convertStringToTime(timeList.slice(1));
            } else if (this.OriginalTRIWarningOptions.ScheduleType == 'Monthly') {
                let i = 0;
                this.ScheduleDate = Number.parseInt(timeList[i++]);
                this.convertStringToTime(timeList.slice(1));
            } else if (this.OriginalTRIWarningOptions.ScheduleType != 'Daily') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.ScheduleIntervalNumber = this.OriginalTRIWarningOptions.ScheduleInterval ? Number.parseInt(this.OriginalTRIWarningOptions.ScheduleInterval) : null;
            } else {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
            }
        }
        this.userData.dateRevised = new Date(this.userData.dateRevised).toDateString();
    }

    convertStringToTime(timeList, i = 0) {
        if (!timeList.length) return;
        let hh: number;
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
        this.ScheduleTime = '' + (hh < 10 ? '0' : '') + hh + ':' +
                            (mm < 10 ? '0' : '') + mm + ':' +
                            (ss < 10 ? '0' : '') + ss;
                            
        // this.ScheduleTime.setHours(hh, mm, ss, 0);
    }

    convertTimeToString() {
        let detailedTime = new Date();
        let timeList = this.ScheduleTime.split(':');
        let hh = Number.parseInt(timeList[0]);
        let mm = Number.parseInt(timeList[1]);
        let ss = Number.parseInt(timeList[2]);
        detailedTime.setHours(hh, mm, ss, 0)
        const hours = (detailedTime.getHours() % 12) ? detailedTime.getHours() % 12 : 12;
        const minutes = detailedTime.getMinutes();
        const seconds = detailedTime.getSeconds();
        const suffix = (detailedTime.getHours() > 11) ? 'PM' : 'AM';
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

    getAgentDetailRiWarningSchedule() {
        let params = {
            "businessUnit":  this.userData.businessUnit,
            "agentType":     "RIWARNING",
            "interfaceType": "REPORTS"
        };

        this.riWarningScheduleService.getAgentDetail(params).subscribe(data => {
            if (data.agentInfoList && data.agentInfoList.length > 0) {
                this.queryData = lodash.cloneDeep(data.agentInfoList[0]);
                this.isRunOnceHidden = this.queryData.agentStatus != 'Stopped';
                this.isActiveDeactivateHidden = this.queryData.agentStatus != 'Stopped';
                this.enableDisableBtn = this.getVariMessage(this.queryData.agentStatus == 'Stopped' ? "ACTIVE_AGENT" : "DEACTIVATE_AGENT");
                this.tRIWarningOptions = lodash.cloneDeep(data.agentInfoList[0].agentOptions['TRIWarningOptions.Data']);
                this.OriginalTRIWarningOptions = lodash.cloneDeep(data.agentInfoList[0].agentOptions['TRIWarningOptions.Data']);
                this.PageContent = lodash.cloneDeep(this.tRIWarningOptions.PageContent);
                this.setScheduleTime();
            } else {
                this.tRIWarningOptions = {};
            }
        });
    }

    saveScheduleData() {
        let agentOptionsJson = {};
        this.tRIWarningOptions.PageContent = lodash.cloneDeep(this.PageContent);
        agentOptionsJson["TRIWarningOptions.Data"] = lodash.cloneDeep(this.tRIWarningOptions);
        agentOptionsJson["TRIWarningOptions.Data"].ScheduleInterval = this.convertScheduleTimeToString();
        let agentOptionsString = JSON.stringify(agentOptionsJson);
        let params = {
            "agentStatusPk":  this.userData.agentStatusPk,
            "businessUnit":   this.userData.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false,
            "agentServer":    this.userData.agentServer
        };
        this.riWarningScheduleService.saveAgentsInfo(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.recordEdited = false;
                    this.userData = lodash.cloneDeep(data.agentInfo);
                    this.OriginalTRIWarningOptions = lodash.cloneDeep(data.agentInfo.agentOptions['TRIWarningOptions.Data']);
                    this.tRIWarningOptions = lodash.cloneDeep(this.OriginalTRIWarningOptions);
                    this.PageContent = lodash.cloneDeep(this.tRIWarningOptions.PageContent);
                    this.setScheduleTime();
                }
            });
    }

    cancelSaving() {
        this.recordEdited = false;
        this.tRIWarningOptions = lodash.cloneDeep(this.OriginalTRIWarningOptions);
        this.PageContent = lodash.cloneDeep(this.tRIWarningOptions.PageContent);
        this.setScheduleTime();
    }

    triggerRunOnce() {
        if (this.userData && this.userData.agentType) {
            let params = {
                "mrpType":       this.userData.mrpType,
                "agentType":     this.userData.agentType,
                "interfaceType": this.userData.interfaceType,
                "businessUnit":  this.userData.businessUnit
            };
            this.riWarningScheduleService.runOnceAgentBackgroundProcessSendEmail(params)
                .subscribe(data => {
                    if (data.messageType == 'ERROR' && data.message) {
                        this.showWarningMessage(data.message);
                    } else if (data.messageType == 'INFO') {
                        this.showWarningMessage(data.message);
                        this.queryData.agentStatus = 'RunOnce';
                    }
                });
        }
    }

    changeAgentStatus() {
        let params = {
            "agentStatusPk":    this.queryData.agentStatusPk,
            "status":           this.queryData.agentStatus == "Stopped" ? "Active" : "Stopped",
            "scheduleInterval": this.tRIWarningOptions.ScheduleInterval,
            "scheduleType":     this.tRIWarningOptions.ScheduleType,
            "businessUnit":     this.queryData.businessUnit,
            "mrpType":          this.queryData.mrpType
        };
        this.riWarningScheduleService.changeAgentStatus(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.getAgentDetailRiWarningSchedule();
                }
            });
    }

    hourMinuteTimeValidation() {
        if (this.tRIWarningOptions.ScheduleType == 'Minutes') {
            if (this.ScheduleIntervalNumber <= 0) {
                this.ScheduleIntervalNumber = 1;
            } else if (this.ScheduleIntervalNumber > 2147483647) {
                this.ScheduleIntervalNumber = 2147483647;
            }
        } else if (this.tRIWarningOptions.ScheduleType == 'Hours') {
            if (this.ScheduleIntervalNumber <= 0) {
                this.ScheduleIntervalNumber = 1;
            } else if (this.ScheduleIntervalNumber > 2147483647) {
                this.ScheduleIntervalNumber = 2147483647;
            }
        }
        this.valueChanged();
    }

    getServerInfo() {
        this.riWarningScheduleService.getAgentServers().subscribe(data => {
            if (data.agentServers) {
                this.interfaceServer = data.agentServers;
                this.interfaceServer.sort();
            } else {
                this.interfaceServer = [];
            }
        });
    }
}
