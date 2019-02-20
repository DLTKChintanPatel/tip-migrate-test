// LINT_TAG 49908C3D74BE75609B06D43235CF1D2753AFABD71A103D2BD08CA11F7705D857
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
            "agentServer": "BUILDER-V710",
            "businessUnit": "PRD",
            "mrpType": "ORACLE"
        };

        this.dataService.getAgentsInfo(params).then(data => {
            if (data.data.agentInfoList) {
                this.domain.originalGridData = data.data.agentInfoList;
            } else {
                this.domain.securityGroupList = [];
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