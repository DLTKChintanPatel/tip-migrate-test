// LINT_TAG 88A21EFA1C5ECB877F5EB9EA4F4061F2EEDEB710904E73ADC24B5D5836802C14
'use strict';

import ComponentController from '../../components.controller';

class TmReportsController extends ComponentController {
    constructor(name, dataService, tmreportsdomain, tmreportsservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = tmreportsdomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        let self = this;
        super.activate();
        $scope.$on('tip:logout', () => {
            $log.info("tmreports tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    getTmPwadmin() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getTmPwadmin(params)
            .then(data => {
                if (data.data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.domain.tmPwadmin = data.data.tmPwadmin;
                }
            });
    }
}

export default TmReportsController;
