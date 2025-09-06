import { Router, RouterModule } from '@angular/router';
import { OnInit, OnDestroy, Component } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../../../businessUnitSetup.domain";
import { BusinessUnitEmailIntegrationDomain } from "../businessUnitEmailIntegration.domain";
import { EmailIntegrationEscalationService } from "./emailIntegrationEscalation.service";
import { EmailIntegrationEscalationCommonController } from "./emailIntegrationEscalationCommon.controller";

@Component({
    selector: 'email-integration-escalation',
    templateUrl: './emailIntegrationEscalation.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class EmailIntegrationEscalationComponent extends EmailIntegrationEscalationCommonController implements
OnInit, OnDestroy {

    constructor(emailIntegrationEscalationService: EmailIntegrationEscalationService, 
        domain: BusinessUnitEmailIntegrationDomain, businessSetupDomain: BusinessUnitSetupDomain,
        tipSharedService: TipSharedService, router: Router ) {
        super("emailIntegrationEscalation", emailIntegrationEscalationService, domain, businessSetupDomain, tipSharedService, router);
    }
    ngOnInit(): void {
        super.onInit();
        this.daysList = [ "", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun" ];
        this.TEscalationOptions = {};
        this.agentInfoListEscalation = {};

        this.subscribeToEventQueueService(this.businessSetupDomain, 'RECORD_CHANGED', () => {
            this.getAgentDetailForEscalation();
        });
        this.getAgentDetailForEscalation();
    }
    
    ngOnDestroy(): void {
       super.onDestroy();
    }

}
