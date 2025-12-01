import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { TipTrueFalseValueDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../../../../businessUnitSetup.domain";
import { BusinessUnitEmailIntegrationDomain } from "../../businessUnitEmailIntegration.domain";
import { EmailIntegrationEscalationService } from "../emailIntegrationEscalation.service";
import { EmailIntegrationEscalationCommonController } from "../emailIntegrationEscalationCommon.controller";
import { ScheduleService } from "./schedule.service";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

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
export class ScheduleComponent extends EmailIntegrationEscalationCommonController implements  OnInit, OnDestroy {

    scheduledTypes: string[];
    monthList: number[];
    loggingLevel: string[];
    agentServerList: string[];
    adminLoginId: string;
    daysList: string[];

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent)  set loginIdFindInit(element:   LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    constructor(private scheduleService: ScheduleService, emailIntegrationEscalationService: EmailIntegrationEscalationService,
        public domain: BusinessUnitEmailIntegrationDomain, public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, router: Router) {
            super("agentLog", emailIntegrationEscalationService, domain, businessSetupDomain, tipSharedService, router);
        }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'INITIALIZE_ESCALATION_CRON', () => {
            this.setAgentInfos();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    onConstructor(): void {  
        this.userData = this.angularDataService.getUser().getUserData();
        this.agentServerList = [];
        this.daysList = [ "", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun" ];
        this.scheduledTypes = [ "", "Minutes", "Hours", "Daily", "Weekly", "Monthly" ];
        this.monthList = [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28 ];
        this.loggingLevel = [ "Errors", "Warnings", "Detailed", "Debugging" ];
        this.getAgentServerList();
        this.refreshDataFields();
    }

    valueChanged() {
        this.recordEdited = true;
    }

    saveScheduleData() {
        let agentOptionsJson = {};
        this.TEscalationOptions.SendCC = this.TFToStringForm(this.TEscalationOptions.SendCC);
        agentOptionsJson["TEscalationOptions.Data"] = lodash.cloneDeep(this.TEscalationOptions);
        this.validateScheduleTime();
        agentOptionsJson["TEscalationOptions.Data"].ScheduleInterval = this.convertScheduleTimeToString();
        let agentOptionsString = JSON.stringify(agentOptionsJson);
        let params: UpdateAgentStatusViewRequestDTO = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.businessSetupDomain.currentBuRecord.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false,
            "agentServer":    this.agentInfoListEscalation.agentServer
        };
        this.scheduleService.saveAgentsInfo(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.recordEdited = false;
                    this.agentInfoListEscalation = lodash.cloneDeep(data.agentInfo);
                    this.queryData = lodash.cloneDeep(data.agentInfo);
                    this.OriginalTEscalationOptions = lodash.cloneDeep(data.agentInfo.agentOptions['TEscalationOptions.Data']);
                    this.setScheduleTime();
                    this.TEscalationOptions = lodash.cloneDeep(this.OriginalTEscalationOptions);
                    this.TEscalationOptions.SendCC = this.booleanToTF(this.TEscalationOptions.SendCC);
                }
            });
    }

    cancelSaving() {
        this.recordEdited = false;
        this.TEscalationOptions = lodash.cloneDeep(this.OriginalTEscalationOptions);
        this.agentInfoListEscalation = lodash.cloneDeep(this.queryData);
        this.TEscalationOptions.SendCC = this.booleanToTF(this.TEscalationOptions.SendCC);
        this.setScheduleTime();
    }

    getAgentServerList() {
        this.scheduleService.getAgentServers().subscribe(data => {
            if (data.agentServers) {
                this.agentServerList = data.agentServers;
            } else {
                this.agentServerList = [];
            }
        });
    }

    lookupAssignedTo() {
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    hourMinuteTimeValidation() {
        if (this.TEscalationOptions.ScheduleType == 'Minutes') {
            if (this.ScheduleIntervalNumber <= 0) {
                this.ScheduleIntervalNumber = 1;
            } else if (this.ScheduleIntervalNumber > 2147483647) {
                this.ScheduleIntervalNumber = 2147483647;
            }
        } else if (this.TEscalationOptions.ScheduleType == 'Hours') {
            if (this.ScheduleIntervalNumber <= 0) {
                this.ScheduleIntervalNumber = 1;
            } else if (this.ScheduleIntervalNumber > 2147483647) {
                this.ScheduleIntervalNumber = 2147483647;
            }
        }
        this.valueChanged();
    }

    loginIdFindFormGridClickOK(rows) {
        this.adminLoginId = rows[0].loginId;
        this.TEscalationOptions.AdminLoginId = rows[0].loginId;
        this.valueChanged();
    }

    refreshDataFields() {
        this.getAgentDetailForEscalation();
    }

    validateScheduleTime() {
        if (this.TEscalationOptions.ScheduleType) {
            if (this.TEscalationOptions.ScheduleType == 'Daily') {
                if (!this.ScheduleTime) {
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.TEscalationOptions.ScheduleType == 'Weekly') {
                if (!this.ScheduleDay) {
                    this.ScheduleDay = this.daysList[1];
                }
                if (!this.ScheduleTime) {
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.TEscalationOptions.ScheduleType == 'Monthly') {
                this.ScheduleDay = '';
                if (!this.ScheduleDate) {
                    this.ScheduleDay = "1";
                }
                if (!this.ScheduleTime) {
                    let timeList = [ "01", "00", "00AM" ];
                    this.convertStringToTime(timeList.slice(0));
                }
            } else if (this.TEscalationOptions.ScheduleType == 'Minutes') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.ScheduleIntervalNumber = this.ScheduleIntervalNumber ? this.ScheduleIntervalNumber : 60;
            } else if (this.TEscalationOptions.ScheduleType == 'Hours') {
                this.ScheduleDay = '';
                this.ScheduleTime = null;
                this.ScheduleDate = 1;
                this.ScheduleIntervalNumber = this.ScheduleIntervalNumber ? this.ScheduleIntervalNumber : 1;
            }
        }
    }
}// Missing CommonModule export
