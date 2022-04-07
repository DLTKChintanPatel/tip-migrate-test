// LINT_TAG 5D464D4C675142FA20843C87549FEBFBF9DB0121FC35EB537B97631E076D0739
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
