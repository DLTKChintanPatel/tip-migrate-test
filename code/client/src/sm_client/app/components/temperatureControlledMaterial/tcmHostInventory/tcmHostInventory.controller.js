// LINT_TAG D970F93D1A862DC3CBD1C4CB773022FF0312D392C42CB8C1B5104918258BD2BC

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