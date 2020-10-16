// LINT_TAG 14BC0BD9D2E369DCD45BE1B39CE652EAE4268382C56702A122AE949BA3FCA6DC
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class StatisticalProcessControlController extends ComponentController {
    constructor(name, dataService, statisticalProcessControlDomain, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope, statisticalProcessControlDomain);

        $log.info('Access Control Constructor for[', name, ']');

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
            $log.info("StatisticalProcessControlController tip:logout");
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

export default StatisticalProcessControlController;