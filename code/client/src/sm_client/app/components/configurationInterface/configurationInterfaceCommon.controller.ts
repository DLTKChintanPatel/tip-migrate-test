import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { ConfigurationInterfaceDomain, ExtAgentInfoDTO } from "./configurationInterface.domain";
import { ConfigurationInterfaceService } from "./configurationInterface.service";
import $log from 'hlog';
import { isNullOrEmpty, objectIsEmpty } from "../../utils/objectUtils";
import { AgentsInfoRequestDTO } from "../../common/dataservice/dto/agentsInfoRequestDTO.model";
import lodash from "lodash";
import { ChangeAgentStatusRequestDTO } from "../../common/dataservice/dto/changeAgentStatusRequestDTO.model";



export class ConfigurationInterfaceCommonController extends BaseComponentController {

    screenIsViewOnly: boolean;

    constructor(name: string, private configurationInterfaceService: ConfigurationInterfaceService,
        public domain: ConfigurationInterfaceDomain, tipSharedService: TipSharedService) {

        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService)


        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.configurationinterface") && this.name == 'configurationInterface') {
            this.domain.clear();
        } 
        this.domain.currentScreenName = this.name;
        if (this.tipSharedService.uiRouter.globals.params.listData) {
            this.domain.originalGridDataFromInterface = this.tipSharedService.uiRouter.globals.params.listData;
        } 

        this.domain.runOnceEnabled = this.name == 'agentLog';
        this.domain.saveCloseDisabled = this.name == 'agentLog';
        this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';


        tipSharedService.rootScope.$on('UPDATE_LANG',  (event, arg) => {
            this.vari = this.dataService.returnLanguage();
        })
     
        this.activate();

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
                this.domain.originalGridData = data.agentInfoList;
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

    valueChanged() {
        this.domain.recordEdited = true;
    }

    saveChanges(agentStatus) {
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
        return this.tipSharedService.messageDialogBoxAngularService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
            this.tipSharedService.uiRouter.stateService.go(url, {
                'listData':  this.domain.originalGridDataFromInterface,
                'agentData': params
            });

    
        } else {
            this.showWarningMessage('SAVE_DATA_WARNING');
        }
    }

    redirectToSchedule(agent) {
        let params = agent;
        this.domain.currentSelectedAgent = this.domain.originalGridData
            .filter(row => row.agentType == agent.agentType && row.interfaceType == agent.interfaceType)[0];
        //    let base_url = location.href;
        //     console.log(base_url);
        //     console.log(typeof base_url);
        this.domain.dispatchEvent('SCHEDULE', params);
        this.tipSharedService.uiRouter.stateService.go('app.configurationinterface.schedule', { 'listData': this.domain.originalGridDataFromInterface, 'agentData': params });
    }

    goBackToBusinessScreen() {
        if (!this.domain.recordEdited) {
            if (this.tipSharedService.stateInfoService.getCurrentState().includes("configurationinterface.hostmapping")) {
                this.domain.hostOrganizationMapOpen = false;
                this.tipSharedService.uiRouter.stateService.go('app.configurationinterface.agentlog');
            } else {
                this.tipSharedService.uiRouter.stateService.go('app.accesscontrol.businessunitsetup.businessunitinterface.businessunitgeneralinterface');
            }
        }
    }

    openHostOrganizationMapping() {
        if (!this.domain.recordEdited) {
            this.domain.hostOrganizationMapOpen = true;
            this.tipSharedService.uiRouter.stateService.go('app.configurationinterface.hostmapping');
        }
    }

    changeAgentStatus(agent) {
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

    // cleanup(eventType, event) {
    //     $log.info("cleanup eventType =" + eventType);
    //     var doLogout = true;
    //     switch (eventType) {
    //         case "stateChange":
    //             super.cleanup();
    //             // $log.info("goingtostate=", super.getGoingToState());
    //             if (this.domain.recordEdited) {
    //                 if (this.name != 'configurationInterfaceController') {
    //                     this.showWarningMessage('SAVE_DATA_WARNING');
    //                 }
    //                 event.preventDefault();
    //             }
    //             doLogout = false;

    //             break;
    //         case "unloadHandler": {
    //             super.cleanup("unloadHandler");
    //             break;
    //         }
    //         default:
    //             break;
    //     }
    //     return doLogout;
    // }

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