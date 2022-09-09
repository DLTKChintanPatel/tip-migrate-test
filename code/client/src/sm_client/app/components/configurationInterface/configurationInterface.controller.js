// LINT_TAG 1169F007501A55323D00F0574612DFE1668F4E73609197AF71CEF2C8B5422211
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';

class configurationInterfaceController extends ComponentController {
    constructor(name, dataService, configurationInterfacedomain, configurationInterfaceservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = configurationInterfacedomain;
        this.configurationInterfaceservice = configurationInterfaceservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        let self = this;
        if (!this.$state.previousState.name.includes("app.configurationinterface") && this.name == 'configurationInterfaceController') {
            this.domain.clear();
        }
        this.domain.currentScreenName = this.name;
        if ($stateParams) {
            this.domain.originalGridDataFromInterface = $stateParams.listData;
        }

        this.domain.runOnceEnabled = this.name == 'agentLog';
        this.domain.saveCloseDisabled = this.name == 'agentLog';
        this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';

        this.messageDialogBoxService = messageDialogBoxService;

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        this.activate();
    }

    activate() {
        if (this.isNullOrEmpty(this.domain.originalGridData)) {
            this.getResults();
        }
    }

    getResults() {
        let params = {
            "businessUnit": this.domain.originalGridDataFromInterface.businessUnit,
            "serviceType":  this.domain.originalGridDataFromInterface.mrpType
        };

        this.dataService.getAgentsInfo(params).then(data => {
            if (data.data.agentInfoList) {
                this.domain.originalGridData = data.data.agentInfoList;
                this.setActiveAgentSliders();
                if (!this.objectIsEmpty(this.domain.currentSelectedAgent)) {
                    let agnt = this.domain.originalGridData.filter(row => row.agentStatusPk == this.domain.currentSelectedAgent.agentStatusPk)[0];
                    this.clickAgent(agnt);
                }
            } else {
                this.domain.originalGridData = [];
            }
            // console.log(JSON.stringify(data.data.agentInfoList));
        });
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    saveChanges(agentStatus) {
        if (agentStatus == 'Active' || agentStatus == 'Running') {
            this.showWarningMessage('CHANGES_APPLIED_ON_NEXT_CYCLE').then(res => {
                this.Scope.$broadcast('SAVE_CONFIGURATION_INTERFACE_CHANGES');
            });
        } else {
            this.Scope.$broadcast('SAVE_CONFIGURATION_INTERFACE_CHANGES');
        }
    }

    runOnce() {
        this.Scope.$broadcast('RUN_ONCE_CONFIGURATION_INTERFACE');
    }

    cancelChanges() {
        this.domain.recordEdited = false;
        this.Scope.$broadcast('CANCEL_CONFIGURATION_INTERFACE_CHANGES');
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    clickAgent(agent) {
        if (!this.domain.recordEdited) {
            let params = agent;
            this.domain.currentSelectedAgent = this.domain.originalGridData.filter(row => row.agentType == agent.agentType && row.interfaceType == agent.interfaceType)[0];
            this.enableOrDisableAgent().then((enableDisableAgent) => {
                this.domain.disableAgent = (enableDisableAgent == 'F') ? true : false;
            });
            let nameToUrl = {
                "agentLog":          'app.configurationinterface.agentlog',
                "schedule":          'app.configurationinterface.schedule',
                "options":           'app.configurationinterface.options',
                "maintainence":      'app.configurationinterface.maintainence',
                "overwriteSettings": 'app.configurationinterface.overwritesettings',
                "hostMapping":       'app.configurationinterface.hostmapping',
            };
            const url = nameToUrl[this.domain.currentScreenName];
            this.$state.go(url, {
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
        this.scope.$broadcast('SCHEDULE', params);
        this.$state.go('app.configurationinterface.schedule', { 'listData': this.domain.originalGridDataFromInterface, 'agentData': params });
    }

    goBackToBusinessScreen() {
        if (!this.domain.recordEdited) {
            if (this.$state.current.name.includes("configurationinterface.hostmapping")) {
                this.domain.hostOrganizationMapOpen = false;
                this.$state.go('app.configurationinterface.agentlog');
            } else {
                this.$state.go('app.accesscontrol.businessunitsetup.businessunitinterface.businessunitgeneralinterface');
            }
        }
    }

    openHostOrganizationMapping() {
        if (!this.domain.recordEdited) {
            this.domain.hostOrganizationMapOpen = true;
            this.$state.go('app.configurationinterface.hostmapping');
        }
    }

    changeAgentStatus(agent) {
        let params = {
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
        this.dataService.changeAgentStatus(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                }

                if (!data.message || (data.message && data.messageType == 'INFO')) {
                    this.Scope.$broadcast('AGENT_STATUS_CHANGED');
                }

                this.getResults();
            });
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.domain.recordEdited) {
                    if (this.name != 'configurationInterfaceController') {
                        this.showWarningMessage('SAVE_DATA_WARNING');
                    }
                    event.preventDefault();
                }
                doLogout = false;

                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            default:
                break;
        }
        return doLogout;
    }

    setActiveAgentSliders() {
        if (!this.isNullOrEmpty(this.domain.originalGridData)) {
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

    enableOrDisableAgent() {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "agentOptionsPk": this.domain.currentSelectedAgent.agentOptionsPk
        };
        return this.dataService.getAgentsEnableDisableCondition(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                return data.data.enableAgent;
            }
        });
    }
}
export default configurationInterfaceController;
