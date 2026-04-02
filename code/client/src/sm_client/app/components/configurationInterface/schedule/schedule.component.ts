import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { InterfaceAgentOptions } from "src/sm_client/app/common/dataservice/domain/interfaceAgentOptions.model";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { FindFormLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { isNullOrEmptyString, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { ConfigurationInterfaceDomain } from "../configurationInterface.domain";
import { ConfigurationInterfaceService } from "../configurationInterface.service";
import { ConfigurationInterfaceCommonController } from "../configurationInterfaceCommon.controller";
import { ScheduleService } from "./schedule.service";
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@Component({
    selector: 'schedule',
    templateUrl: './schedule.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        LoginIdFindFormComponent,
        TipAttributeDirectivesModule
    ]
})
export class ScheduleComponent extends ConfigurationInterfaceCommonController implements OnInit, OnDestroy {

    scheduledTypes: string[];
    interfaceServer: string[];
    daysList: string[];
    loggingLevel: string[];
    monthList: number[];
    queryData: AgentInfoDTO = {};
    agentServer: string;
    interfaceAgentOptionsData: InterfaceAgentOptions;
    clonedInterfaceAgentOptionsData: InterfaceAgentOptions;
    ScheduleIntervalNumber: number;
    ScheduleTime: string;
    ScheduleDate: number;
    ScheduleDay: string;
    defaultIntervalTime: number;

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    constructor(private scheduleService: ScheduleService,public domain: ConfigurationInterfaceDomain,
        tipSharedService: TipSharedService, configurationInterfaceService: ConfigurationInterfaceService, router: Router) {
        super("schedule",configurationInterfaceService,  domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

       this.subscribeToEventQueueService(this.domain, 'SCHEDULE', (data) => {
            this.queryData = data as AgentInfoDTO;
        });
       this.subscribeToEventQueueService(this.domain, 'CANCEL_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.queryData.agentServer = lodash.cloneDeep(this.agentServer);
            this.interfaceAgentOptionsData = lodash.cloneDeep(this.queryData.agentOptions['TInterfaceAgentOptions.Data']);
            this.setScheduleTime();
        });
       this.subscribeToEventQueueService(this.domain, 'SAVE_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.saveScheduleData();
        });
       this.subscribeToEventQueueService(this.domain, 'AGENT_STATUS_CHANGED', () => {
            this.refreshDataFields();
        });
    }
    ngOnDestroy(): void {
       super.onDestroy();
    }

    onConstructor() {

        this.userData = this.angularDataService.getUser().getUserData();
        this.interfaceServer = [];
        this.scheduledTypes = [ "", "Minutes", "Hours", "Daily", "Weekly", "Monthly" ];
        this.daysList = [ "", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun" ];
        this.monthList = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28 ];
        this.loggingLevel = [ "Errors", "Warnings", "Detailed", "Debugging" ];
        this.queryData = {};
        this.agentServer = '';
        this.interfaceAgentOptionsData = {};
        this.clonedInterfaceAgentOptionsData = {};
        this.getActiveRecords();
        let stateParams = this.tipSharedService.navigationService.getCurrentParams();
        // Bug 2446457: tab [routerLink] navigations don't pass state — fall back to domain
        const agentData = stateParams.agentData || (!objectIsEmpty(this.domain.currentSelectedAgent) ? lodash.cloneDeep(this.domain.currentSelectedAgent) : null);
        if (agentData) {
            this.queryData = agentData;
            if (this.queryData != null) {
                this.agentServer = this.queryData.agentServer;
                let agentName = this.queryData.agentType == "Contract" ? "Project" : this.queryData.agentType;
                this.queryData.agentType = agentName;
            }
            // console.log(JSON.stringify(this.queryData));
            if ((this.queryData) && (this.queryData.agentOptions) && (this.queryData.agentOptions['TInterfaceAgentOptions.Data'])) {
                this.interfaceAgentOptionsData = lodash.cloneDeep(this.queryData.agentOptions['TInterfaceAgentOptions.Data']);
                this.clonedInterfaceAgentOptionsData = lodash.cloneDeep(this.queryData.agentOptions['TInterfaceAgentOptions.Data']);
                if (this.interfaceAgentOptionsData && !this.interfaceAgentOptionsData.NoOfDaysToPurgeLog) {
                    this.interfaceAgentOptionsData.NoOfDaysToPurgeLog = 90;
                }
                this.setScheduleTime();
            }
        }
       
    }

    hourMinuteTimeValidation() {
        if (this.interfaceAgentOptionsData.ScheduleType == 'Minutes' || this.interfaceAgentOptionsData.ScheduleType == 'Hours') {
            if (this.ScheduleIntervalNumber > 2147483647) {
                this.ScheduleIntervalNumber = 2147483647;
            }
        }
        this.valueChanged();
    }
    scheduleTypeChange() {
        if (this.interfaceAgentOptionsData.ScheduleType) {
            if ( this.interfaceAgentOptionsData.ScheduleType == this.clonedInterfaceAgentOptionsData.ScheduleType ) {
                this.setScheduleTime();
            } else {
                if (this.interfaceAgentOptionsData.ScheduleType == 'Minutes' || this.interfaceAgentOptionsData.ScheduleType == 'Hours') {
                    this.ScheduleDay = '';
                    this.ScheduleTime = null;
                    this.ScheduleDate = 1;
                    this.defaultIntervalTime = this.getDefaultIntervalTime();
                    this.ScheduleIntervalNumber = this.defaultIntervalTime;
                }  else if (this.interfaceAgentOptionsData.ScheduleType == 'Daily') {
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                } else if (this.interfaceAgentOptionsData.ScheduleType == 'Weekly') {
                    this.ScheduleDay = this.daysList[1];
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                } else if (this.interfaceAgentOptionsData.ScheduleType == 'Monthly') {
                    this.ScheduleDate = this.monthList[0];
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            }
        }

        this.valueChanged();
    }

    setScheduleTime() {
        if (this.interfaceAgentOptionsData.ScheduleInterval != '' && this.interfaceAgentOptionsData.ScheduleInterval != "undefined") {
            let timeList = this.interfaceAgentOptionsData.ScheduleInterval.split(':');
            if (this.interfaceAgentOptionsData.ScheduleType == 'Daily') {
                if (timeList.length > 1) {
                    this.convertStringToTime(timeList.slice(0));
                } else {
                    timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
               
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Weekly') {
                let i = 0;
                this.ScheduleDay = this.daysList[Number.parseInt(timeList[i]) ? Number.parseInt(timeList[i]) : 1];
                i++;
                if (timeList.length >= 3) {
                    this.convertStringToTime(timeList.slice(1));
                } else {
                    timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Monthly') {
                let i = 0;
                this.ScheduleDay = '';
                this.ScheduleDate = Number.parseInt(timeList[i]) ? Number.parseInt(timeList[i]) : 1;
                i++;
                if (timeList.length >= 3) {
                    this.convertStringToTime(timeList.slice(1));
                } else {
                    timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Minutes' || this.interfaceAgentOptionsData.ScheduleType == 'Hours') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.ScheduleIntervalNumber = Number.parseInt(this.interfaceAgentOptionsData.ScheduleInterval);
                this.defaultIntervalTime = this.getDefaultIntervalTime();
            } else {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
            }
        } else if (this.interfaceAgentOptionsData.ScheduleType) {
            if (this.interfaceAgentOptionsData.ScheduleType == 'Daily') {
                let timeList = [ "01", "00", "00AM" ];
                this.convertStringToTime(timeList.slice(0));
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Minutes' || this.interfaceAgentOptionsData.ScheduleType == 'Hours') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.defaultIntervalTime = this.getDefaultIntervalTime();
                this.ScheduleIntervalNumber = this.defaultIntervalTime;
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Weekly') {
                this.ScheduleDay = this.daysList[1];
                let timeList = [ "01", "00", "00AM" ];
                this.convertStringToTime(timeList.slice(0));
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Monthly') {
                this.ScheduleDate = this.monthList[0];
                let timeList = [ "01", "00", "00AM" ];
                this.convertStringToTime(timeList.slice(0));
            }
        }
    }

    validateScheduleTime() {
        if (this.interfaceAgentOptionsData.ScheduleType) {
            if (this.interfaceAgentOptionsData.ScheduleType == 'Daily') {
                if (!this.ScheduleTime) {
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Weekly') {
                if (!this.ScheduleDay) {
                    this.ScheduleDay = this.daysList[1];
                }
                if (!this.ScheduleTime) {
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Monthly') {
                this.ScheduleDay = '';
                if (!this.ScheduleDate) {
                    this.ScheduleDay = "1";
                }
                if (!this.ScheduleTime) {
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.interfaceAgentOptionsData.ScheduleType == 'Minutes' || this.interfaceAgentOptionsData.ScheduleType == 'Hours') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.ScheduleIntervalNumber = this.ScheduleIntervalNumber && this.ScheduleIntervalNumber > 0 ?
                    this.ScheduleIntervalNumber : this.getDefaultIntervalTime();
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

    convertScheduleTimeToString() {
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

    saveScheduleData() {
        let agentOptionsString = this.queryData.agentOptionsString;
        if (agentOptionsString && this.interfaceAgentOptionsData) {
            this.validateLoginIdHasEmail(this.interfaceAgentOptionsData.AdminLoginId).then(validationResponse => {
                if (validationResponse) {
                    let agentOptionsJson = JSON.parse(agentOptionsString);
                    agentOptionsJson["TInterfaceAgentOptions.Data"] = lodash.cloneDeep(this.interfaceAgentOptionsData);
                    this.validateScheduleTime();
                    agentOptionsJson["TInterfaceAgentOptions.Data"].ScheduleInterval = this.convertScheduleTimeToString();
                    agentOptionsString = JSON.stringify(agentOptionsJson);
                    let params: UpdateAgentStatusViewRequestDTO = {
                        "agentStatusPk":  this.queryData.agentStatusPk,
                        "businessUnit":   this.domain.originalGridDataFromInterface.businessUnit,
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
                                lodash.merge(this.queryData, data.agentInfo);
                                this.domain.currentSelectedAgent = lodash.cloneDeep(this.queryData);
                                this.interfaceAgentOptionsData = lodash.cloneDeep(this.queryData.agentOptions['TInterfaceAgentOptions.Data']);
                                this.setScheduleTime();
                                this.getResults();
                            }
                        });
                } else {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("ADMIN_LOGIN_HAS_NO_EMAIL"), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                       this.doFocus("AdminLoginId");
                    });
                }
            });
        }
    }

    getActiveRecords() {
        this.getServerInfo();
    }
    lookupAssignedTo() {
      
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }
    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        
        this.interfaceAgentOptionsData.AdminLoginId = rows[0].loginId;
        this.valueChanged();
    }

    scheduledTypesShowhide(value) {
        console.log(this.interfaceAgentOptionsData.ScheduleType);
    }

    getServerInfo() {
        this.scheduleService.getAgentServers().subscribe(data => {
            if (data.agentServers) {
                this.interfaceServer = data.agentServers;
                this.interfaceServer.sort();
            } else {
                this.interfaceServer = [];
            }
        });
    }

    refreshDataFields() {
        let params: UpdateAgentStatusViewRequestDTO = {
            "agentStatusPk": this.queryData.agentStatusPk,
            "businessUnit":  this.domain.originalGridDataFromInterface.businessUnit
        };
        this.scheduleService.getAgentInfo(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    lodash.merge(this.queryData, data.agentInfoList[0]);
                    this.interfaceAgentOptionsData = lodash.cloneDeep(this.queryData.agentOptions['TInterfaceAgentOptions.Data']);
                    this.domain.originalGridData = this.domain.originalGridData.map ((agentInfo) => {
                        if (agentInfo.agentPk == this.queryData.agentPk && agentInfo.agentStatusPk == this.queryData.agentStatusPk
                                && agentInfo.agentOptions == this.queryData.agentOptions) {
                            return this.queryData;
                        } else {
                            return agentInfo;
                        }
                    });
                }
            });
    }

    hideLastRecordDate(interfaceType) {
        if (interfaceType == 'QATOORACLE' || interfaceType == 'QATODELTEK') {
            return true;
        }
        return false;
    }

    getDefaultIntervalTime() {
        if (this.interfaceAgentOptionsData.ScheduleType == 'Minutes') {
            return 60;
        } else if (this.interfaceAgentOptionsData.ScheduleType == 'Hours') {
            return 1;
        }
        return null;
    }

    validateLoginIdHasEmail(adminLoginId) {
        if (isNullOrEmptyString(adminLoginId)) {
            return Promise.resolve(false);
        } else {
            let params: FindFormLoginIdRequestDTO = {
                "loginId":      adminLoginId,
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.scheduleService.getLoginIdList(params)).then(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return Promise.resolve(false);
                } else {
                    if (!data.loginIdList || data.loginIdList.length == 0) {
                        return Promise.resolve(false);
                    } else {
                        return Promise.resolve(!isNullOrEmptyString(data.loginIdList[0].email));
                    }
                }
            });
        }
    }

}

