// LINT_TAG 1E5E42BE42EEFE1231665D09999DDCF18B42F344F6EBC325E2F8F1C14796D8FC
'use strict';
import $log from 'hlog';
import businessUnitRiRoutings from '../businessUnitRiRoutings.controller';
import ComponentController from '../../../../../components.controller';

const SERVICE_TYPE = 'CRONS';
const AGENT_TYPE = 'riRoutings';
const AGENT_STATUS_OPTIONS = {
    "ACTIVE":  'Active',
    "STOPPED": 'Stopped'
};

class businessUnitriRoutingsController extends ComponentController {
    constructor(name, dataService, businessUnitriRoutingsDomain, businessUnitSetupDomain, businessUnitriRoutingsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = businessUnitriRoutingsDomain;
        this.businessSetupDomain = businessUnitSetupDomain;
        this.businessUnitriRoutingsService = businessUnitriRoutingsService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        let self = this;
        if (!this.$state.previousState.name.includes("app.accesscontrol.businessunitsetup.businessunitintegration.businessunitriRoutings") && this.name == 'businessUnitriRoutingsController') {
            this.domain.clear();
        }

        this.messageDialogBoxService = messageDialogBoxService;

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("businessUnitriRoutingsController tip:logout");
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
        if (this.businessSetupDomain && !this.objectIsEmpty(this.businessSetupDomain.currentBuRecord)) {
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
            "businessUnit": this.businessSetupDomain.currentBuRecord.businessUnit,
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
            "scheduleInterval": agent.agentOptions.riRoutingsOptionsData.ScheduleInterval,
            "scheduleType":     agent.agentOptions.riRoutingsOptionsData.ScheduleType,
            "businessUnit":     this.userData.businessUnit,
            "mrpType":          agent.mrpType
        };
        if (agent.agentStatus == AGENT_STATUS_OPTIONS.STOPPED) {
            params.status = AGENT_STATUS_OPTIONS.ACTIVE;
        } else {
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
                    if (this.name != 'businessUnitriRoutingsController') {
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
export default businessUnitriRoutingsController;
