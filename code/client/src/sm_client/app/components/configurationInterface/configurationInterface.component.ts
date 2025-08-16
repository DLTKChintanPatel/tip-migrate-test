import { Component, OnDestroy, OnInit } from "@angular/core";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { objectIsEmpty } from "../../utils/objectUtils";
import { ConfigurationInterfaceDomain, ExtAgentInfoDTO } from "./configurationInterface.domain";
import { ConfigurationInterfaceService } from "./configurationInterface.service";
import { ConfigurationInterfaceCommonController } from "./configurationInterfaceCommon.controller";
import $log from 'hlog';
import lodash from "lodash";



@Component({
    selector: 'configuration-interface',
    templateUrl: './configurationInterface.html',
    standalone: false
})
export class ConfigurationInterfaceComponent extends ConfigurationInterfaceCommonController implements OnInit, OnDestroy {

    constructor(configurationInterfaceService: ConfigurationInterfaceService,public domain: ConfigurationInterfaceDomain,
        tipSharedService: TipSharedService) {
        super("configurationInterface",configurationInterfaceService,  domain, tipSharedService);
        
    }
    ngOnInit(): void {
        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.configurationinterface") && this.name == 'configurationInterface') {
            this.domain.clear();
        } 
        if (this.tipSharedService.uiRouter.globals.params.listData) {
            this.domain.originalGridDataFromInterface = lodash.cloneDeep(this.tipSharedService.uiRouter.globals.params.listData);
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
        return this.domain.originalGridData.filter(item => {
            return item.interfaceType.includes(interfaceType)
        });
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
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
    
    getAgentText(agents: ExtAgentInfoDTO): string {
        if (agents.agentType === 'MaterialTransactions') {
            return this.vari[0].MATERIAL_TRANSACTIONS;
        } else if (agents?.agentType == 'Contract') {
            return this.vari[0].PROJECT;
        } else if (agents.mrpType === 'SAP' && agents.agentType === 'VendorApproval') {
            return this.vari[0].VENDOR_APPROVAL;
        } else {
            return agents.agentType;
        }
    }
}

