// LINT_TAG 71220017ED9D3A3CEC49C89A4D2543792360F246DC880C9017C6510193A2B7AC
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

const SERVICE_TYPE = 'CRONS';
const AGENT_TYPE = 'RIROUTINGS';
const AGENT_STATUS_OPTIONS = {
    "ACTIVE":  'Active',
    "STOPPED": 'Stopped'
};

class businessUnitRiRoutingsController extends ComponentController {
    constructor(name, dataService, businessUnitRiRoutingsDomain, businessUnitSetupDomain, businessUnitRiRoutingsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = businessUnitRiRoutingsDomain;
        this.businessSetupDomain = businessUnitSetupDomain;
        this.businessUnitRiRoutingsService = businessUnitRiRoutingsService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        let self = this;
        if (!this.$state.previousState.name.includes("app.accesscontrol.businessunitsetup.businessunitintegration.businessunitriroutings") && this.name == 'businessUnitRiRoutingsController') {
            this.domain.clear();
        }

        this.messageDialogBoxService = messageDialogBoxService;

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("businessUnitRiRoutingsController tip:logout");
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
        $scope.$on('RECORD_CHANGED', () => {
            this.domain.clear();
            this.initializeComponent();
        });
        this.initializeComponent();
    }

    initializeComponent() {
        if (this.businessSetupDomain) {
            //TODO: need to change the key to business Unit
            this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';
            this.activate();
        } else {
            this.screenIsViewOnly = true;
        }
    }

    activate() {
        if (this.objectIsEmpty(this.domain.agentData)) {
            this.getResults();
        }
    }

    getResults() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "serviceType":  SERVICE_TYPE,
            "agentType":    AGENT_TYPE,
        };

        this.dataService.getAgentDetail(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (data.agentInfoList && data.agentInfoList.length) {
                    this.domain.agentData = data.agentInfoList[0];
                } else {
                    this.domain.agentData = {};
                }
                this.Scope.$broadcast('INITIALIZE_RI_ROUTINGS_CRON');
            });
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    saveChanges() {
        // this.showWarningMessage('CHANGES_APPLIED_ON_NEXT_CYCLE').then(res => {
        this.Scope.$broadcast('SAVE_RI_ROUTINGS_CHANGES');
        // });
    }

    cancelChanges() {
        this.domain.recordEdited = false;
        this.Scope.$broadcast('CANCEL_RI_ROUTINGS_CHANGES');
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    changeAgentStatus() {
        const agent = this.domain.agentData;
        let params = {
            "agentStatusPk":    agent.agentStatusPk,
            "scheduleInterval": agent.agentOptions.tRiRoutingsOptions.ScheduleInterval,
            "scheduleType":     agent.agentOptions.tRiRoutingsOptions.ScheduleType,
            "businessUnit":     this.userData.businessUnit,
            "mrpType":          agent.mrpType,
            "status":           agent.agentStatus,
        };
        if (agent.agentStatus == AGENT_STATUS_OPTIONS.STOPPED) {
            this.domain.agentData.agentStatus = AGENT_STATUS_OPTIONS.ACTIVE;
            params.status = AGENT_STATUS_OPTIONS.ACTIVE;
        } else {
            this.domain.agentData.agentStatus = AGENT_STATUS_OPTIONS.STOPPED;
            params.status = AGENT_STATUS_OPTIONS.STOPPED;
        }
        this.dataService.changeAgentStatus(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.getResults();
                }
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
                    if (this.name != 'businessUnitRiRoutingsController') {
                        this.showWarningMessage('SAVE_DATA_WARNING');
                    }
                    event.preventDefault();
                }
                doLogout = false;

                break;
            default:
                super.cleanup();
                break;
        }
        return doLogout;
    }
}
export default businessUnitRiRoutingsController;
