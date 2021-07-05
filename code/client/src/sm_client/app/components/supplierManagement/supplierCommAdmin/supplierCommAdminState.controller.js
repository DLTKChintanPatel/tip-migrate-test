// LINT_TAG 37901BF0489B897F19D7EE4685353E85F2B761B74E24814392E3B59657E2E826

'use strict';
import $log from 'hlog';
import SupplierCommAdminController from './supplierCommAdmin.controller';

//This controller is used by the SupplierCommAdmin directive.  It just passes the name to SupplierCommAdminController
//Place any required functionality for SupplierCommAdmin state in SupplierCommAdminController, not here.
class SupplierCommAdminStateController extends SupplierCommAdminController {
    constructor(supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('supplierCommAdmin', supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default SupplierCommAdminStateController;