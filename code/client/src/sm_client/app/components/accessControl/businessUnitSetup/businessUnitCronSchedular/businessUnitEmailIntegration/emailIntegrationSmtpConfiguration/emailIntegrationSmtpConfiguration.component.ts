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
import { EncryptDecryptService } from "src/sm_client/app/sharedTools/encryptdecrypt.service";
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

    /*
     * selectedAuthMethod drives *ngIf visibility of Basic vs OAuth fields in the HTML.
     * It is kept in sync with TEmailOptions.AuthMethod whenever it changes.
     * Default is 'BASIC' so the UI looks identical to today for all existing configs.
     */
    selectedAuthMethod: string = 'BASIC';

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    constructor(private emailIntegrationSmtpConfigurationService: EmailIntegrationSmtpConfigurationService,
        public domain: BusinessUnitEmailIntegrationDomain, public businessSetupDomain: BusinessUnitSetupDomain,
        tipSharedService: TipSharedService, router: Router,
        private encryptDecryptService: EncryptDecryptService) {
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

    // Called after any data load or save. The backend AES-encrypts the client secret
    // for transport (same scheme as Interface Profile passwords). Decrypt it here so
    // the field always shows the plain-text value — no sentinel or placeholder needed.
    private decryptOAuthSecret(emailOptions: TEmailOptions) {
        if (emailOptions && emailOptions.OAuthClientSecret) {
            emailOptions.OAuthClientSecret = this.encryptDecryptService.decrypt('passphrase', emailOptions.OAuthClientSecret);
        }
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    async saveScheduleData() {
        if (this.selectedAuthMethod === 'OAUTH') {
            if (!this.TEmailOptions.OAuthClientId || !this.TEmailOptions.OAuthClientSecret || !this.TEmailOptions.OAuthTenantId) {
                this.showWarningMessage('OAUTH_REQUIRED_FIELDS_MISSING');
                return;
            }
        }
        if (await this.validateLoginId()) {
            let agentOptionsJson = {};
            this.TEmailOptions.SMTPUseTLS = this.TFToStringForm(this.TEmailOptions.SMTPUseTLS);
            this.TEmailOptions.SMTPUserAuth = this.TFToStringForm(this.TEmailOptions.SMTPUserAuth);
            const emailOptionsToSave = lodash.cloneDeep(this.TEmailOptions);
            if (emailOptionsToSave.OAuthClientSecret) {
                // AES-encrypt the plain-text secret for transport — backend will AES-decrypt then bit-shift encrypt for DB
                emailOptionsToSave.OAuthClientSecret = this.encryptDecryptService.encrypt('passphrase', emailOptionsToSave.OAuthClientSecret);
            }
            agentOptionsJson["TEmailOptions.Data"] = emailOptionsToSave;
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
                        this.decryptOAuthSecret(this.TEmailOptions);
                        this.OriginalTEmailOptions = lodash.cloneDeep(this.TEmailOptions);
                        this.TEmailOptions.SMTPUseTLS = this.booleanToTF(this.TEmailOptions.SMTPUseTLS);
                        this.TEmailOptions.SMTPUserAuth = this.booleanToTF(this.TEmailOptions.SMTPUserAuth);
                        this.selectedAuthMethod = this.TEmailOptions.AuthMethod || 'BASIC';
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
        // Restore the dropdown state to match what was last saved
        this.selectedAuthMethod = this.TEmailOptions.AuthMethod || 'BASIC';
    }

    /*
     * Called when user changes the Authentication Method dropdown.
     * Keeps selectedAuthMethod and TEmailOptions.AuthMethod in sync.
     * Does NOT clear OAuth or Basic fields — hidden fields retain their values
     * so switching back and forth doesn't lose data. (Per Riley's requirement.)
     */
    onAuthMethodChange(method: string) {
        this.selectedAuthMethod = method;
        this.TEmailOptions.AuthMethod = method;
        this.valueChanged();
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
                this.decryptOAuthSecret(this.TEmailOptions);
                this.OriginalTEmailOptions = lodash.cloneDeep(this.TEmailOptions);
                this.TEmailOptions.SMTPUseTLS = this.booleanToTF(this.TEmailOptions.SMTPUseTLS);
                this.TEmailOptions.SMTPUserAuth = this.booleanToTF(this.TEmailOptions.SMTPUserAuth);
                this.selectedAuthMethod = this.TEmailOptions.AuthMethod || 'BASIC';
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
        if (this.selectedAuthMethod === 'OAUTH') {
            if (!this.TEmailOptions.OAuthClientId || !this.TEmailOptions.OAuthClientSecret || !this.TEmailOptions.OAuthTenantId) {
                this.showWarningMessage('OAUTH_REQUIRED_FIELDS_MISSING');
                return;
            }
        }

        let params: SmtpConnectionTestRequestDTO = {
            "businessUnit": this.businessSetupDomain.currentBuRecord.businessUnit,
            "smtpServer":   this.TEmailOptions.SMTPServer,
            "smtpPort":     this.TEmailOptions.SMTPPort,
            "smtpUsername": this.TEmailOptions.SMTPUserName,
            "smtpUserAuth": this.TFtoBoolean(this.TEmailOptions.SMTPUserAuth),
            "smtpUseTls":   this.TFtoBoolean(this.TEmailOptions.SMTPUseTLS),
        };

        if (this.selectedAuthMethod === 'OAUTH') {
            // OAuth test — send OAuth credentials, not SMTP password.
            // AES-encrypt the secret for transport; backend AES-decrypts before calling Azure AD.
            params.oauthProvider     = this.TEmailOptions.OAuthProvider;
            params.oauthClientId     = this.TEmailOptions.OAuthClientId;
            params.oauthClientSecret = this.TEmailOptions.OAuthClientSecret
                ? this.encryptDecryptService.encrypt('passphrase', this.TEmailOptions.OAuthClientSecret)
                : '';
            params.oauthTenantId     = this.TEmailOptions.OAuthTenantId;
        } else {
            // Basic Auth test — send password as before
            params.smtpPassword = this.TEmailOptions.SMTPPwd;
        }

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
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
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
