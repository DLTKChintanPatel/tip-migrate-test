// LINT_TAG F159BD260523DA45BC226407321972FC639CCF8BDE10F722ADD5747E4C38A183
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

const SERVICE_TYPE = 'CRONS';
// const AGENT_TYPE = 'PODETAIL';
const AGENT_TYPE = 'LABORDATASYNC';
const AGENT_STATUS_OPTIONS = {
    "ACTIVE":  'Active',
    "STOPPED": 'Stopped'
};

class businessUnitLaborDataSyncController extends ComponentController {
    constructor(name, dataService, businessUnitLaborDataSyncDomain, businessUnitSetupDomain, businessUnitLaborDataSyncService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = businessUnitLaborDataSyncDomain;
        this.businessSetupDomain = businessUnitSetupDomain;
        this.businessUnitLaborDataSyncService = businessUnitLaborDataSyncService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        let self = this;
        if (!this.$state.previousState.name.includes("app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync") && this.name == 'businessUnitLaborDataSyncController') {
            this.domain.clear();
        }

        this.messageDialogBoxService = messageDialogBoxService;

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("businessUnitLaborDataSyncController tip:logout");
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
            this.getResults();
        } else {
            this.screenIsViewOnly = true;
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
                this.Scope.$broadcast('INITIALIZE_PO_DETAIL_CRON');
            });
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    saveChanges() {
        // this.showWarningMessage('CHANGES_APPLIED_ON_NEXT_CYCLE').then(res => {
        this.Scope.$broadcast('SAVE_PO_DETAIL_CHANGES');
        // });
    }

    cancelChanges() {
        this.domain.recordEdited = false;
        this.Scope.$broadcast('CANCEL_PO_DETAIL_CHANGES');
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    changeAgentStatus() {
        const agent = this.domain.agentData;
        let params = {
            "agentStatusPk":    agent.agentStatusPk,
            // "scheduleInterval": agent.agentOptions.poDetailOptionsData.ScheduleInterval,
            // "scheduleType":     agent.agentOptions.poDetailOptionsData.ScheduleType,
            "scheduleInterval": agent.agentOptions.poDetailOptionsData.ScheduleInterval,
            "scheduleType":     agent.agentOptions.poDetailOptionsData.ScheduleType,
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
                    if (this.name != 'businessUnitLaborDataSyncController') {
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
}
export default businessUnitLaborDataSyncController;
