// LINT_TAG 3897BE743F9602F5B7276EF241AE1DF517A046EBC263C5724178376CF89B22AF
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class GeneralController extends ComponentController {
    constructor(name, dataService, generaldomain, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, $timeout);

        $log.info('General Constructor for[', name, ']');

        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("GeneralController tip:logout");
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

export default GeneralController;