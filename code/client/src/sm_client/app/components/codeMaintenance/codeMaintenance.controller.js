// LINT_TAG F439E5265BA44E1C58C812265D35D03358AC5FE558CE62776BE0C80BA5C351BB
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class CodeMaintenanceController extends ComponentController {
    constructor(name, dataService, codemaintenancedomain, $state, $stateParams, $q, $scope, $timeout, $compile) {
        super(name, dataService, $state, $q, $scope, codemaintenancedomain);

        $log.info('Code maintenance Constructor for[', name, ']');

        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        super.activate();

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