// LINT_TAG DAD5F472A649F21DB68B3715CE4D4B8C8A79F9179E931A3B5400DC0F53EA27B

import ComponentController from './../../../components/components.controller';

class TcmHostInventory extends ComponentController {
    constructor(tcmHostInventoryService, tcmHostInventoryDomain, $timeout, messageDialogBoxService, dataService, $state, $q, $scope) {
        super('tcmHostInventory', dataService, $state, $q, $scope);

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
            self.vari = self.dataService.returnLanguage();
        });

        let self = this;

        $scope.$on('tip:logout', () => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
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