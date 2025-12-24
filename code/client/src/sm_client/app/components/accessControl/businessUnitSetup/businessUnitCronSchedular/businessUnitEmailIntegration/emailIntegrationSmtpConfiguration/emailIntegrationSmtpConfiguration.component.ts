import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { TEmailOptions } from "src/sm_client/app/common/dataservice/domain/tEmailOptions.model";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { SmtpConnectionTestRequestDTO } from "src/sm_client/app/common/dataservice/dto/smtpConnectionTestRequestDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { TipTrueFalseValueDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { BusinessUnitSetupDomain } from "../../../businessUnitSetup.domain";
import { BusinessUnitEmailIntegrationDomain } from "../businessUnitEmailIntegration.domain";
import { BusinessUnitEmailIntegrationCommonController } from "../businessUnitEmailIntegrationCommon.controller";
import { EmailIntegrationSmtpConfigurationService } from "./emailntegrationSmtpConfiguration.service";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';

@Component({
    selector: 'email-integration-smtp-configuration',
    templateUrl: './emailIntegrationSmtpConfiguration.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        LoginIdFindFormComponent,
        TipTrueFalseValueDirective
    ],
})
export class EmailIntegrationSmtpConfigurationComponent extends BusinessUnitEmailIntegrationCommonController
 implements OnInit, OnDestroy {

    recordEdited: boolean;
    TEmailOptions: TEmailOptions;
    queryData: AgentInfoDTO;
    agentInfoListEmail: AgentInfoDTO;
    OriginalTEmailOptions: TEmailOptions;
    agentServerList: string[];
    adminLoginId: string;
    agentServer: string;
    screenIsViewOnly: boolean;
    enableEmailAgent: boolean;

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    constructor(private emailIntegrationSmtpConfigurationService: EmailIntegrationSmtpConfigurationService, 
        public domain: BusinessUnitEmailIntegrationDomain, public businessSetupDomain: BusinessUnitSetupDomain,
        tipSharedService: TipSharedService, router: Router) {
           super("emailIntegrationSmtpConfiguration", domain, businessSetupDomain, tipSharedService, router);
       }

    ngOnInit(): void {
        super.onInit();

        this.agentServer = null;
        this.agentServerList = [];
        this.agentInfoListEmail = {};
        this.TEmailOptions = {};

        this.subscribeToEventQueueService( this.businessSetupDomain, 'RECORD_CHANGED', () => {
            this.getAgentDetailForEmail();
            this.enableEmailAgent = this.TFtoBoolean(lodash.get(this.businessSetupDomain, 'currentBuRecord.gBusinessUnitExt.enableEmailAgent'));
        });

        this.subscribeToEventQueueService(this.businessSetupDomain, 'CANCEL_DATA', () => {
            this.enableEmailAgent = this.TFtoBoolean(lodash.get(this.businessSetupDomain, 'currentBuRecord.gBusinessUnitExt.enableEmailAgent'));
        });

        this.getAgentDetailForEmail();
        this.getAgentServerList();
        if (this.businessSetupDomain.accessType != "E") {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }
        this.enableEmailAgent = this.TFtoBoolean(lodash.get(this.businessSetupDomain, 'currentBuRecord.gBusinessUnitExt.enableEmailAgent'));
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    valueChanged() {
        this.recordEdited = true;
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    async saveScheduleData() {
        if (await this.validateLoginId()) {
            let agentOptionsJson = {};
            this.TEmailOptions.SMTPUseTLS = this.TFToStringForm(this.TEmailOptions.SMTPUseTLS);
            this.TEmailOptions.SMTPUserAuth = this.TFToStringForm(this.TEmailOptions.SMTPUserAuth);
            agentOptionsJson["TEmailOptions.Data"] = lodash.cloneDeep(this.TEmailOptions);
            let agentOptionsString = JSON.stringify(agentOptionsJson);
            let params: UpdateAgentStatusViewRequestDTO = {
                "agentStatusPk":  this.queryData.agentStatusPk,
                "businessUnit":   this.businessSetupDomain.currentBuRecord.businessUnit,
                "agentOptions":   agentOptionsString,
                "updateSchedule": true,
                "updateOptions":  false,
                "agentServer":    this.agentInfoListEmail.agentServer
            };
            this.emailIntegrationSmtpConfigurationService.saveAgentsInfo(params)
                .subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.recordEdited = false;
                        this.queryData = lodash.cloneDeep(data.agentInfo);
                        this.agentInfoListEmail = lodash.cloneDeep(data.agentInfo);
                        this.TEmailOptions = lodash.cloneDeep(data.agentInfo.agentOptions['TEmailOptions.Data']);
                        this.OriginalTEmailOptions = lodash.cloneDeep(data.agentInfo.agentOptions['TEmailOptions.Data']);
                        this.TEmailOptions.SMTPUseTLS = this.booleanToTF(this.TEmailOptions.SMTPUseTLS);
                        this.TEmailOptions.SMTPUserAuth = this.booleanToTF(this.TEmailOptions.SMTPUserAuth);
                    }
                });
        }
    }

    cancelSaving() {
        this.recordEdited = false;
        this.TEmailOptions = lodash.cloneDeep(this.OriginalTEmailOptions);
        this.agentInfoListEmail = lodash.cloneDeep(this.queryData);
        this.TEmailOptions.SMTPUseTLS = this.booleanToTF(this.TEmailOptions.SMTPUseTLS);
        this.TEmailOptions.SMTPUserAuth = this.booleanToTF(this.TEmailOptions.SMTPUserAuth);
    }

    getAgentServerList() {
        this.emailIntegrationSmtpConfigurationService.getAgentServers().subscribe(data => {
            if (data.agentServers) {
                this.agentServerList = data.agentServers;
                this.agentServerList.sort();
            } else {
                this.agentServerList = [];
            }
        });
    }

    getAgentDetailForEmail() {
        let params: AgentsInfoRequestDTO = {
            "businessUnit":  this.businessSetupDomain.currentBuRecord.businessUnit,
            "agentType":     "EMAIL",
            "interfaceType": "CRONS"
        };
        this.emailIntegrationSmtpConfigurationService.getAgentDetail(params).subscribe(data => {
            let p = 1;
            if (data.agentInfoList && data.agentInfoList.length > 0) {
                this.agentInfoListEmail = lodash.cloneDeep(data.agentInfoList[0]);
                this.queryData = lodash.cloneDeep(data.agentInfoList[0]);
                this.TEmailOptions = lodash.cloneDeep(data.agentInfoList[0].agentOptions['TEmailOptions.Data']);
                this.OriginalTEmailOptions = lodash.cloneDeep(data.agentInfoList[0].agentOptions['TEmailOptions.Data']);
                this.TEmailOptions.SMTPUseTLS = this.booleanToTF(this.TEmailOptions.SMTPUseTLS);
                this.TEmailOptions.SMTPUserAuth = this.booleanToTF(this.TEmailOptions.SMTPUserAuth);
            } else {
                this.agentInfoListEmail = {};
                this.TEmailOptions = {};
            }
        });
    }

    lookupAssignedTo() {
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm();
        })
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        this.adminLoginId = rows[0].loginId;
        this.TEmailOptions.AdminLoginId = rows[0].loginId;
        this.valueChanged();
    }

    async validateLoginId() {
        if (this.TEmailOptions.AdminLoginId) {
            let params: NcBaseDTO = {
                "loginId": this.TEmailOptions.AdminLoginId,
            };
            let data = await firstValueFrom(this.emailIntegrationSmtpConfigurationService.validateAssignToData(params, true));
            if (data) {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                } else {
                    return true;
                }
            }
        } else {
            return true;
        }
    }

    testConnection() {
        let params: SmtpConnectionTestRequestDTO = {
            "smtpServer":   this.TEmailOptions.SMTPServer,
            "smtpPort":     this.TEmailOptions.SMTPPort,
            "smtpUsername": this.TEmailOptions.SMTPUserName,
            "smtpPassword": this.TEmailOptions.SMTPPwd,
            "smtpUserAuth": this.TFtoBoolean(this.TEmailOptions.SMTPUserAuth),
            "smtpUseTls":   this.TFtoBoolean(this.TEmailOptions.SMTPUseTLS),
        };
        this.emailIntegrationSmtpConfigurationService.testSMTPConnection(params)
            .subscribe(data => {
                this.showWarningMessage(data.message);
            });
    }

    toggleSwitchToEnableDisableEmailAgent() {
        this.enableEmailAgent = !this.enableEmailAgent;
        this.businessSetupDomain.currentBuRecord.gBusinessUnitExt.enableEmailAgent = this.enableEmailAgent ? "T" : "F";
        this.businessSetupDomain.saveDataDisable = false;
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

}// Missing CommonModule export
