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

 

}
