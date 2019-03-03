// LINT_TAG ED132CA9B8B335501622FC4DC88BC6832A0D5ECD0E4FC88BE0E2D8341955D31F
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class CodeMaintenanceController extends ComponentController {
    constructor(name, dataService, codemaintenancedomain, $state, $stateParams, $q, $scope, $timeout, $compile) {
        super(name, dataService, $state, $q, $scope, $timeout, $compile);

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