// LINT_TAG 58FFBEF021623B3A19B60F9F7D51B6022A33D912BCC1208A1E576F08F1235FC2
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