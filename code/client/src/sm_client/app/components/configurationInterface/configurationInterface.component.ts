import { RouterModule, Router } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { TipTrueFalseValueDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { ConfigurationInterfaceDomain, ExtAgentInfoDTO } from "./configurationInterface.domain";
import { ConfigurationInterfaceService } from "./configurationInterface.service";
import { ConfigurationInterfaceCommonController } from "./configurationInterfaceCommon.controller";
import * as lodash from 'lodash';
import { FeatureFlagService } from "src/sm_client/app/common/featureFlag/featureFlag.service";
import { FeatureFlagKeys } from "src/sm_client/app/common/featureFlag/feature-flag-keys";

@Component({
    selector: 'configuration-interface',
    templateUrl: './configurationInterface.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        TipTrueFalseValueDirective
    ],
})
export class ConfigurationInterfaceComponent extends ConfigurationInterfaceCommonController implements OnInit, OnDestroy {

    constructor(configurationInterfaceService: ConfigurationInterfaceService,public domain: ConfigurationInterfaceDomain,
        tipSharedService: TipSharedService, router: Router, private featureFlagService: FeatureFlagService) {
        super("configurationInterface",configurationInterfaceService,  domain, tipSharedService, router);

    }
    ngOnInit(): void {
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/configurationinterface") && this.name == 'configurationInterface') {
            this.domain.clear();
        } 
        if (this.tipSharedService.navigationService.getCurrentParams().listData) {
            this.domain.originalGridDataFromInterface = lodash.cloneDeep(this.tipSharedService.navigationService.getCurrentParams().listData);
        } 
        super.onInit();
        super.activate();

    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    isRunOnceButtonDisabled() {
        return this.domain.disableAgent || this.screenIsViewOnly || objectIsEmpty(this.domain.currentSelectedAgent) || this.domain.currentSelectedAgent.agentStatus != 'Stopped';
    }

    filterOriginalGridData(interfaceType: string) {
        // Bug 2193780: sort by the *displayed* text (via getAgentText) so renamed
        // agentTypes (e.g. 'Contract' -> Project) appear in alphabetical position
        // of the user-visible label, not of the internal code.
        const filtered = this.domain.originalGridData
            .filter(item => item.interfaceType.includes(interfaceType));
        if (this.featureFlagService.isEnabled(FeatureFlagKeys.INBOUND_AGENT_ALPHA_SORT)) {
            return filtered.sort((a, b) => this.getAgentText(a).localeCompare(this.getAgentText(b)));
        }
        return filtered;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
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
    
    getAgentText(agents: ExtAgentInfoDTO): string {
        if (agents.agentType === 'MaterialTransactions') {
            return this.lang().MATERIAL_TRANSACTIONS;
        } else if (agents?.agentType == 'Contract') {
            return this.lang().PROJECT;
        } else if (agents.mrpType === 'SAP' && agents.agentType === 'VendorApproval') {
            return this.lang().VENDOR_APPROVAL;
        } else {
            return agents.agentType;
        }
    }
}

