// LINT_TAG E78D44165B05795056A97BA0C9FF91219E12640CA23E49112B6D6FC0EF0FC2D8
'use strict';
import $log from 'hlog';
import ExportLicenseController from './ExportLicense.controller';

class ExportLicenseStateController extends ExportLicenseController {
    constructor(dataService, exportlicensedomain, exportlicenseservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('exportlicense', dataService, exportlicensedomain, exportlicenseservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default ExportLicenseStateController;