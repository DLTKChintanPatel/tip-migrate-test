'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class AccessControlController extends ComponentController {
    constructor(name, dataService, accessControlDomain, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);

        $log.info('Access Control Constructor for[', name, ']');

        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("AccessControlController tip:logout");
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

export default AccessControlController;