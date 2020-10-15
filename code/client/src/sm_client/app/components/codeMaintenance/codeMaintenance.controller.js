// LINT_TAG CB1D42CE45800E468D820E67892371387E070BA25AA153CEE4176C488596BCF6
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