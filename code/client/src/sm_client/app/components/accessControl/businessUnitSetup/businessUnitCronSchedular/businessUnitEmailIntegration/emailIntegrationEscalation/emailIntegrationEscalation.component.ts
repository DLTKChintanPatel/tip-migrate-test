import { OnInit, OnDestroy, Component } from "@angular/core";
import lodash from "lodash";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../../../businessUnitSetup.domain";
import { BusinessUnitEmailIntegrationDomain } from "../businessUnitEmailIntegration.domain";
import { EmailIntegrationEscalationService } from "./emailIntegrationEscalation.service";
import { EmailIntegrationEscalationCommonController } from "./emailIntegrationEscalationCommon.controller";




@Component({
    selector: 'email-integration-escalation',
    templateUrl: './emailIntegrationEscalation.html',
})
export class EmailIntegrationEscalationComponent extends EmailIntegrationEscalationCommonController implements
OnInit, OnDestroy {

    screenIsViewOnly: boolean;

    constructor(emailIntegrationEscalationService: EmailIntegrationEscalationService, 
        domain: BusinessUnitEmailIntegrationDomain, businessSetupDomain: BusinessUnitSetupDomain,
        tipSharedService: TipSharedService ) {
        super("emailIntegrationEscalation", emailIntegrationEscalationService, domain, businessSetupDomain, tipSharedService);
    }
    ngOnInit(): void {
        super.onInit();
        this.daysList = [ "", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun" ];
        this.TEscalationOptions = {};
        this.agentInfoListEscalation = {};

        if (this.domain.accessType != "E") {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }

        this.subscribeToEventQueueService(this.businessSetupDomain, 'RECORD_CHANGED', () => {
            this.getAgentDetailForEscalation();
        });
        this.getAgentDetailForEscalation();
    }
    
    ngOnDestroy(): void {
       super.onDestroy();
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

}
