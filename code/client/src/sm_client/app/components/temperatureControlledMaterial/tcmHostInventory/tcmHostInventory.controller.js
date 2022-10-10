// LINT_TAG 64B186A9F76C6F308733BF9B2653796D23212A37AC9ACDC2112A0C15E1183A94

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
        this.tcmHostInventoryGridContainer = this.enums.TCM_HOST_INVENTORY__GRID_CONTAINER;
        this.tcmHostInventoryGenericName = this.enums.TCM_HOST_INVENTORY__GRID_GENERIC_NAME;
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', () => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddeners(false);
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

export default TcmHostInventoryController;