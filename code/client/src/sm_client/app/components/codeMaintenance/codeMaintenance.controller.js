// LINT_TAG B3DE5DC79AE9D7D1DE00E8BE03D14E7D1177C9F2F96922C917722E89DD8DAFDC
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class CodeMaintenanceController extends ComponentController {
    constructor(name, dataService, codemaintenancedomain, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, $timeout);

        $log.info('Code maintenance Constructor for[', name, ']');

        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("CodeMaintenanceController tip:logout");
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
}

export default CodeMaintenanceController;