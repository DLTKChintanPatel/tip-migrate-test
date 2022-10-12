// LINT_TAG 72DF125956FED8E0566342476C201131529788AD742535C5C150A97054D2F815

import ComponentController from './../../../components/components.controller';
import $log from 'hlog';

class TcmHostInventoryController extends ComponentController {
    constructor(name, tcmHostInventoryService, tcmHostInventoryDomain, $timeout, messageDialogBoxService, dataService, $state, $q, $scope) {
        super(name, dataService, $state, $q, $scope, tcmHostInventoryDomain);

        this.domain = tcmHostInventoryDomain;
        this.dataService = dataService;
        this.tcmHostInventoryService = tcmHostInventoryService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on('UPDATE_LANG', function () {
            this.vari = this.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', ( ) => {
            $log.info("ViewTransactionsController tip:logout");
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

export default TcmHostInventoryController;