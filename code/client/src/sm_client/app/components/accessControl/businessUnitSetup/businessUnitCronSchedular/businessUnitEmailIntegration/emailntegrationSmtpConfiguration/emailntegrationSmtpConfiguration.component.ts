import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import lodash from "lodash";
import { TEmailOptions } from "src/sm_client/app/common/dataservice/domain/tEmailOptions.model";
import { AgentInfoDTO } from "src/sm_client/app/common/dataservice/dto/agentInfoDTO.model";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { SmtpConnectionTestRequestDTO } from "src/sm_client/app/common/dataservice/dto/smtpConnectionTestRequestDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { BusinessUnitSetupDomain } from "../../../businessUnitSetup.domain";
import { BusinessUnitEmailIntegrationDomain } from "../businessUnitEmailIntegration.domain";
import { BusinessUnitEmailIntegrationCommonController } from "../businessUnitEmailIntegrationCommon.controller";
import { EmailIntegrationSmtpConfigurationService } from "./emailntegrationSmtpConfiguration.service";
import $log from 'hlog';

@Component({
    selector: 'email-integration-smtp-configuration',
    templateUrl: './emailntegrationSmtpConfiguration.html',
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
    authMethods: string[];
    smtpServers: string[];
    oAuthStatus: string;

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    constructor(private emailIntegrationSmtpConfigurationService: EmailIntegrationSmtpConfigurationService, 
        public domain: BusinessUnitEmailIntegrationDomain, public businessSetupDomain: BusinessUnitSetupDomain,
        tipSharedService: TipSharedService) {
           super("emailIntegrationSmtpConfiguration", domain, businessSetupDomain, tipSharedService);
       }

    ngOnInit(): void {
        super.onInit();
        this.agentServer = null;
        this.agentServerList = [];
        this.agentInfoListEmail = {};
        this.authMethods = [ "Basic Authentication", "Open Authorization" ];
        this.smtpServers = [ "smtp.deltek.com", "smtp.gmail.com" ];
        this.TEmailOptions = {
            SMTPServer: this.smtpServers[0],
            AuthMethod: this.authMethods[0]
        };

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
        
        // Ensure default AuthMethod is set if not present
        if (!this.TEmailOptions.AuthMethod) {
            this.TEmailOptions.AuthMethod = this.authMethods[0]; // "Basic Authentication"
        }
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
                
                // Set default AuthMethod if not present
                if (!this.TEmailOptions.AuthMethod) {
                    this.TEmailOptions.AuthMethod = this.authMethods[0]; // "Basic Authentication"
                }
            } else {
                this.agentInfoListEmail = {};
                this.TEmailOptions = {
                    SMTPServer: this.smtpServers[0],
                    AuthMethod: this.authMethods[0] // "Basic Authentication" as default
                };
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
            "clientId":     this.TEmailOptions.ClientId,
            "clientSecret": this.TEmailOptions.ClientSecret,
            "tenantId":     this.TEmailOptions.TenantId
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
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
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

    isBasicAuth() {
        return this.TEmailOptions.AuthMethod == this.authMethods[0];
    }

    isOAuth() {
        return this.TEmailOptions.AuthMethod == this.authMethods[1];
    }

    isOutlookServer() {
        return this.TEmailOptions.SMTPServer == this.smtpServers[0];
    }

    isOAuthConfigValid() {
        if (!this.isOAuth()) {
            return false;
        }
        
        const hasClientId = this.TEmailOptions.ClientId && this.TEmailOptions.ClientId.trim() !== '';
        const hasClientSecret = this.TEmailOptions.ClientSecret && this.TEmailOptions.ClientSecret.trim() !== '';
        const hasUsername = this.TEmailOptions.SMTPUserName && this.TEmailOptions.SMTPUserName.trim() !== '';
        
        if (this.isOutlookServer()) {
            const hasTenantId = this.TEmailOptions.TenantId && this.TEmailOptions.TenantId.trim() !== '';
            return hasClientId && hasClientSecret && hasUsername && hasTenantId;
        } else {
            return hasClientId && hasClientSecret && hasUsername;
        }
    }

    authorizeOAuth() {
        if (!this.isOAuthConfigValid()) {
            this.showWarningMessage("Please fill in all required OAuth fields before authorization.");
            return;
        }

        this.oAuthStatus = "Testing OAuth configuration...";
        
        // Test OAuth connection to validate credentials and generate tokens
        // The service account flow in OAuthSmtpEmailService will handle token generation automatically
        this.testOAuthConnection();
    }

    private testOAuthConnection() {
        let params: SmtpConnectionTestRequestDTO = {
            "smtpServer":   this.TEmailOptions.SMTPServer,
            "smtpPort":     this.TEmailOptions.SMTPPort,
            "smtpUsername": this.TEmailOptions.SMTPUserName,
            "smtpPassword": "", // Not needed for OAuth
            "smtpUserAuth": true, // Always true for OAuth
            "smtpUseTls":   true, // Always true for OAuth
            "clientId":     this.TEmailOptions.ClientId,
            "clientSecret": this.TEmailOptions.ClientSecret,
            "tenantId":     this.TEmailOptions.TenantId
        };

        this.oAuthStatus = "Validating OAuth credentials and generating access token...";

        this.emailIntegrationSmtpConfigurationService.testSMTPConnection(params)
            .subscribe(data => {
                if (data.message === "CONNECTION_SUCCESS") {
                    this.oAuthStatus = "✅ OAuth authorization successful! Access tokens have been generated and stored securely. Your email configuration is ready to use.";
                    
                    // Mark configuration as authorized
                    this.TEmailOptions.AccessToken = "authorized"; // Placeholder - real token is managed by service
                    this.valueChanged(); // Mark form as changed to enable save
                } else if (data.message === "INVALID_OAUTH_CONFIGURATION") {
                    this.oAuthStatus = "❌ Invalid OAuth configuration. Please check your Client ID, Client Secret" + 
                                     (this.isOutlookServer() ? ", and Tenant ID" : "") + ".";
                } else if (data.message === "OAUTH_CONNECTION_FAILED") {
                    this.oAuthStatus = "❌ OAuth connection failed. This could be due to:\n" +
                                     "• Invalid Client ID or Client Secret\n" +
                                     (this.isOutlookServer() ? "• Invalid Tenant ID\n" : "") +
                                     "• OAuth application not properly configured\n" +
                                     "• Network connectivity issues\n\n" +
                                     "Please verify your OAuth application settings and try again.";
                } else {
                    this.oAuthStatus = "❌ OAuth authorization failed: " + data.message;
                }
            },
            error => {
                this.oAuthStatus = "❌ OAuth authorization failed due to network error. Please try again.";
                console.error("OAuth authorization error:", error);
            });
    }

    private generateStateParameter(): string {
        // Generate a random state parameter for CSRF protection
        return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    }

    private getOAuthRedirectUri(): string {
        // This should be configured based on your application's OAuth callback endpoint
        return window.location.origin + '/oauth/callback';
    }
}