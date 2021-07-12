// LINT_TAG B0A0336927BE21277BE530630BC3A24953E039C37B0D065CB24F0F7242E2470A
'use strict';
import $log from 'hlog';
import ImportExportBuSettingsController from './ImportExportBuSettings.controller';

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