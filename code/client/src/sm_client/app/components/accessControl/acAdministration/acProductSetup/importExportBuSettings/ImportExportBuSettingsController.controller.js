// LINT_TAG 6382BF070F4E194D95D72029A3B49B5F933A4710ADB8C4188B1E8EB8B2DE8E55
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../../components.controller';

class ImportExportBuSettingsController extends ComponentController {
    constructor(name, dataService, importExportBuSettingsDomain, importExportBuSettingsService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, importExportBuSettingsDomain);
        this.domain = importExportBuSettingsDomain;
        this.Scope = $scope.vm;
        this.timeout = $timeout;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.importExportBuSettingsService = importExportBuSettingsService;
        this.messageDialogBoxService = messageDialogBoxService;

        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        super.activate();

        this.domain.isScreenReadOnly = this.userData.menuAccessMap.ACfrmImportExportBuSettings332.accessType == 'E' ? false : "T";
        this.isScreenReadOnly = false;
        this.loadData();

        let self = this;
        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });
    }

    loadData() {
        this.loadDefaultData();
        this.dataService.getVersionInfo().then(data => {
            this.tipQaVersion = data.data.buildNumber;
        });
    }

    loadDefaultData() {
        this.currentBuSettings = {
            "acParameters":       "T",
            "ipParameters":       "T",
            "riParameters":       "T",
            "snParameters":       "T",
            "spcParameters":      "T",
            "tmParameters":       "T",
            "tcmParameters":      "T",
            "includeUiConfig":    "T",
            "exportDataSegments": "T"
        };
    }

    onIncludeUiConfigChanged() {
        if (this.currentBuSettings.includeUiConfig == "T") {
            this.currentBuSettings.exportDataSegments = "T";
        }
    }
}

export default ImportExportBuSettingsController;
