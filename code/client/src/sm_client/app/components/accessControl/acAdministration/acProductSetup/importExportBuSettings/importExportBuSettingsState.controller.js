// LINT_TAG D67FF610ADBBE3FFE5DF511C7A11D65E92E53A4677D39A241B44BE5AC3F793D4
'use strict';
import $log from 'hlog';
import ImportExportBuSettingsController from './ImportExportBuSettingsController.controller';

class ImportExportBuSettingsStateController extends ImportExportBuSettingsController {
    constructor(dataService, importExportBuSettingsDomain, importExportBuSettingsService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService) {
        super('importExportBuSettingsController', dataService, importExportBuSettingsDomain, importExportBuSettingsService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default ImportExportBuSettingsStateController;