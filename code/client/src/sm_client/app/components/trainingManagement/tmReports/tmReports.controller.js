// LINT_TAG 81EE7C2ECC8FDEB585AEDDA4805DC8A4E1597F1B1703F58E35B2F70709E21566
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
