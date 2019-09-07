// LINT_TAG 877D57C07361D9F9714719A84A1089C5D178599956D04885223FD278C6C913F9
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';

const SERVICE_TYPE = 'CRONS';
const AGENT_TYPE = 'SRMNTHRSLT';
const AGENT_STATUS_OPTIONS = {
    "ACTIVE":  'Active',
    "STOPPED": 'Stopped'
};

class businessUnitSrMonthlyResultController extends ComponentController {
    constructor(name, dataService, businessUnitSrMonthlyResultDomain, businessUnitSetupDomain, businessUnitSrMonthlyResultService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = businessUnitSrMonthlyResultDomain;
        this.businessSetupDomain = businessUnitSetupDomain;
        this.businessUnitSrMonthlyResultService = businessUnitSrMonthlyResultService;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        let self = this;
        if (!this.$state.previousState.name.includes("app.accesscontrol.businessunitsetup.businessunitintegration.businessunitsrmonthlyresult") && this.name == 'businessUnitSrMonthlyResultController') {
            this.domain.clear();
        }

        this.messageDialogBoxService = messageDialogBoxService;

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("businessUnitSrMonthlyResultController tip:logout");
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
                this.Scope.$broadcast('INITIALIZE_SR_MONTHLY_RESULT_CRON');
            });
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    saveChanges() {
        // this.showWarningMessage('CHANGES_APPLIED_ON_NEXT_CYCLE').then(res => {
        this.Scope.$broadcast('SAVE_SR_MONTHLY_RESULT_CHANGES');
        // });
    }

    cancelChanges() {
        this.domain.recordEdited = false;
        this.Scope.$broadcast('CANCEL_SR_MONTHLY_RESULT_CHANGES');
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.domain.recordEdited) {
                    if (this.name != 'businessUnitSrMonthlyResultController') {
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
export default businessUnitSrMonthlyResultController;
