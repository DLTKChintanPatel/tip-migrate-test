// LINT_TAG 66D07221D080DE99F5F3DB6EC4BA26D9C4BEA9181E32B6AACAAC89C7F32E2EB3
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

const SERVICE_TYPE = 'CRONS';
const AGENT_TYPE = 'PODETAIL';
const AGENT_STATUS_OPTIONS = {
    "ACTIVE":  'Active',
    "STOPPED": 'Stopped'
};

class businessUnitPoDetailController extends ComponentController {
    constructor(name, dataService, businessUnitPoDetailDomain, businessUnitPoDetailService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = businessUnitPoDetailDomain;
        this.businessUnitPoDetailService = businessUnitPoDetailService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        let self = this;
        if (!this.$state.previousState.name.includes("app.accesscontrol.businessunitsetup.businessunitintegration.businessunitpodetail") && this.name == 'businessUnitPoDetailController') {
            this.domain.clear();
        }

        //TODO: need to change the key to business Unit
        this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';

        this.messageDialogBoxService = messageDialogBoxService;

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("businessUnitPoDetailController tip:logout");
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
            "scheduleInterval": agent.agentOptions.poDetailOptions.ScheduleInterval,
            "scheduleType":     agent.agentOptions.poDetailOptions.ScheduleType,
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
                    if (this.name != 'businessUnitPoDetailController') {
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
export default businessUnitPoDetailController;