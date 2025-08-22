import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { ConfigurationInterfaceDomain, ExtAgentInfoDTO } from "./configurationInterface.domain";
import { ConfigurationInterfaceService } from "./configurationInterface.service";
// TODO: Fix hlog import - import $log from "hlog";
import { isNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import * as lodash from 'lodash';
import { ChangeAgentStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/changeAgentStatusRequestDTO.model";
import { InterfaceOptions } from "src/sm_client/app/common/dataservice/domain/interfaceOptions.model";

export class ConfigurationInterfaceCommonController extends BaseComponentController {

    screenIsViewOnly: boolean;
    SapECCAgents: string[] = ['VendorApproval'];

    constructor(name: string, private configurationInterfaceService: ConfigurationInterfaceService,
        public domain: ConfigurationInterfaceDomain, tipSharedService: TipSharedService) {

        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService);

        this.domain.currentScreenName = this.name;
        this.domain.runOnceEnabled = this.name == 'agentLog';
        this.domain.saveCloseDisabled = this.name == 'agentLog';
        this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        })

    }

    activate() {
        if (isNullOrEmpty(this.domain.originalGridData)) {
            this.getResults();
        }
    }

    getResults() {
        let params: AgentsInfoRequestDTO  = {
            "businessUnit": this.domain.originalGridDataFromInterface.businessUnit,
            "serviceType":  this.domain.originalGridDataFromInterface.mrpType
        };

        this.configurationInterfaceService.getAgentsInfo(params).subscribe(data => {
            if (data.agentInfoList) {
                if (this.domain.originalGridDataFromInterface.mrpType == 'SAP' && this.domain.originalGridDataFromInterface.mrpVersion == this.enums.SAP_VERSION.S4HANA) {
                    this.domain.originalGridData = this.filterOutSapEccAgents(data.agentInfoList);
                } else {
                    this.domain.originalGridData = data.agentInfoList;
                    if (this.domain.originalGridDataFromInterface.mrpType == 'SAP') {
                        let vendorInterfaceOptions: InterfaceOptions;
                        this.domain.originalGridData.forEach((agent)=> {
                            if (agent.agentType == 'Vendor') {
                                vendorInterfaceOptions = agent.interfaceOptions;
                            }
                        });
                        this.setVendorOptionsToVendorApprovalAgent(vendorInterfaceOptions);
                    }
                }
                this.setActiveAgentSliders();
                if (!objectIsEmpty(this.domain.currentSelectedAgent)) {
                    let agnt = this.domain.originalGridData.filter(row => row.agentStatusPk == this.domain.currentSelectedAgent.agentStatusPk)[0];
                    this.clickAgent(agnt);
                }
            } else {
                this.domain.originalGridData = [];
            }
            // console.log(JSON.stringify(data.agentInfoList));
        });
    }

    filterOutSapEccAgents(agentList: ExtAgentInfoDTO[]): ExtAgentInfoDTO[] {
        return agentList.filter((agent: ExtAgentInfoDTO) => {
            return !this.SapECCAgents.includes(agent.agentType);
        });
    }

    setVendorOptionsToVendorApprovalAgent(vendorOptions: InterfaceOptions) {
        this.domain.originalGridData.forEach((agent)=> {
            if (agent.agentType == 'VendorApproval') {
                agent.interfaceOptions["TSAPOptions.Data"].vendorAllowableCompanyCodes = vendorOptions["TSAPOptions.Data"].vendorAllowableCompanyCodes;
                agent.interfaceOptions["TSAPOptions.Data"].vendorPurchasingOrganization = vendorOptions["TSAPOptions.Data"].vendorPurchasingOrganization;
            }
        });
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    saveChanges(agentStatus: string) {
        if (agentStatus == 'Active' || agentStatus == 'Running') {
            this.showWarningMessage('CHANGES_APPLIED_ON_NEXT_CYCLE').then(res => {
                this.domain.dispatchEvent('SAVE_CONFIGURATION_INTERFACE_CHANGES');
            });
        } else {
            this.domain.dispatchEvent('SAVE_CONFIGURATION_INTERFACE_CHANGES');
        }
    }

    runOnce() {
        this.domain.dispatchEvent('RUN_ONCE_CONFIGURATION_INTERFACE');
    }

    cancelChanges() {
        this.domain.recordEdited = false;
        this.domain.dispatchEvent('CANCEL_CONFIGURATION_INTERFACE_CHANGES');
    }

    showWarningMessage(message: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    clickAgent(agent: ExtAgentInfoDTO) {
        if (!this.domain.recordEdited) {
            let params = agent;
            this.domain.currentSelectedAgent = this.domain.originalGridData.filter(row => row.agentType == agent.agentType && row.interfaceType == agent.interfaceType)[0];
            this.domain.disableAgent = (lodash.get(this.domain.currentSelectedAgent, "enableAgent") == 'F') ? true : false;
            let nameToUrl = {
                "agentLog":          'app.configurationinterface.agentlog',
                "schedule":          'app.configurationinterface.schedule',
                "options":           'app.configurationinterface.options',
                "maintainence":      'app.configurationinterface.maintainence',
                "overwriteSettings": 'app.configurationinterface.overwritesettings',
                "hostMapping":       'app.configurationinterface.hostmapping',
            };
            const url = nameToUrl[this.domain.currentScreenName];
            this.tipSharedService.navigationService.goToState(url, {
                'listData':  this.domain.originalGridDataFromInterface,
                'agentData': params
            });

        } else {
            this.showWarningMessage('SAVE_DATA_WARNING');
        }
    }

    goBackToBusinessScreen() {
        if (!this.domain.recordEdited) {
            if (this.tipSharedService.stateInfoService.getCurrentState().includes("configurationinterface.hostmapping")) {
                this.domain.hostOrganizationMapOpen = false;
                this.tipSharedService.navigationService.goToState('app.configurationinterface.agentlog');
            } else {
                this.tipSharedService.navigationService.goToState('app.accesscontrol.businessunitsetup.businessunitinterface.businessunitgeneralinterface');
            }
        }
    }

    openHostOrganizationMapping() {
        if (!this.domain.recordEdited) {
            this.domain.hostOrganizationMapOpen = true;
            this.tipSharedService.navigationService.goToState('app.configurationinterface.hostmapping');
        }
    }

    changeAgentStatus(agent: ExtAgentInfoDTO) {
        let params: ChangeAgentStatusRequestDTO = {
            "agentStatusPk":    agent.agentStatusPk,
            "status":           agent.agentStatusValue,
            "scheduleInterval": agent.agentOptions.interfaceAgentOptionsData.ScheduleInterval,
            "scheduleType":     agent.agentOptions.interfaceAgentOptionsData.ScheduleType,
            "businessUnit":     this.domain.originalGridDataFromInterface.businessUnit,
            "mrpType":          agent.mrpType
        };
        if (this.domain.currentSelectedAgent && this.domain.currentSelectedAgent.agentType == agent.agentType) {
            this.domain.currentSelectedAgent = this.domain.originalGridData.filter(row => row.agentType == agent.agentType)[0];
        }
        this.configurationInterfaceService.changeAgentStatus(params)
            .subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                }

                if (!data.message || (data.message && data.messageType == 'INFO')) {
                    this.domain.dispatchEvent('AGENT_STATUS_CHANGED');
                }

                this.getResults();
            });
    }

    setActiveAgentSliders() {
        if (!isNullOrEmpty(this.domain.originalGridData)) {
            for (let i = 0; i < this.domain.originalGridData.length; ++i) {
                this.domain.originalGridData[i].agentStatusValue = 'Stopped';
                if (this.domain.originalGridData[i].agentStatus == 'Active' || this.domain.originalGridData[i].agentStatus == 'Running') {
                    this.domain.originalGridData[i].agentStatusValue = 'Active';
                }
            }
        }
    }

    isInboundAgent() {
        return this.domain.currentSelectedAgent &&
             this.domain.currentSelectedAgent.interfaceType &&
             this.domain.currentSelectedAgent.interfaceType.includes('TOQA');
    }

}
