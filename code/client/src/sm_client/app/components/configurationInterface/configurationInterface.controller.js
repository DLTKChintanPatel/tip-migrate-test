// LINT_TAG A7C7A9D93E4D25E59F6A47F5F5646491265117F1B11573E7AA332FA62352A8E7
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../components.controller';

class configurationInterfaceController extends ComponentController {
    constructor(name, dataService, configurationInterfacedomain, configurationInterfaceservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = configurationInterfacedomain;
        this.configurationInterfaceservice = configurationInterfaceservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.Scope = $scope;
        this.vari = this.dataService.returnLanguage();
        let self = this;
        this.activate();
        if($stateParams) {
            this.domain.originalGridDataFromInterface = $stateParams.listData;
        }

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
    }

    activate() {
        this.getResults();
    }
    
    getResults() {
        let params = {
            "businessUnit": this.domain.originalGridDataFromInterface.businessUnit,
            "serviceType": this.domain.originalGridDataFromInterface.mrpType
        };

        this.dataService.getAgentsInfo(params).then(data => {
            if (data.data.agentInfoList) {
                this.domain.originalGridData = data.data.agentInfoList;
            } else {
                this.domain.originalGridData = [];
            }
            console.log(JSON.stringify(data.data.agentInfoList));
        });
    }

    redirectToSchedule(agent) {
        let params = agent;
    //    let base_url = location.href;
    //     console.log(base_url);
    //     console.log(typeof base_url);
        this.scope.$broadcast('SCHEDULE', params);
        this.$state.go('app.configurationinterface.schedule', {'listData': this.domain.originalGridDataFromInterface, 'agentData': params});
    }

}
export default configurationInterfaceController;