// LINT_TAG 2EAED60E7EFF615E957720AE22261CD27384B187B31ADF5EFCBB832343926B50
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class SupplierManagementController extends ComponentController {
    constructor(name, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope, suppliermanagementdomain);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.userData = this.dataService.getUser().getUserData();
        let self = this;
        super.activate();
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("suppliermanagement tip:logout");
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

export default SupplierManagementController;

