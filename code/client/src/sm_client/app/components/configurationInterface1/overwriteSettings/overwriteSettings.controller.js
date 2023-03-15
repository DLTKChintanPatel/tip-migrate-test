// LINT_TAG 3C80F57B08FC6CB084797BD3065A9365365B2F05CE82658BA3D89B0CCA28264B
'use strict';
import $log from 'hlog';
import configurationInterface from '../configurationInterface.controller';
import GridController from '../../grid/grid.controller';

class overwriteSettingsController extends configurationInterface {
    constructor(overwriteSettingsService, dataService, $state, configurationInterfacedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('overwriteSettings', dataService, configurationInterfacedomain, overwriteSettingsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = configurationInterfacedomain;
        this.overwriteSettingsService = overwriteSettingsService;
        this.userData = this.dataService.getUser().getUserData();
        this.gridAgentOverwriteSettingsContainer = this.enums.GRID_AGENT_OVERWRITE_SETTINGS_CONTAINER;
        if ($stateParams) {
            this.queryData = $stateParams.agentData;
        }
        $scope.$on('CANCEL_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.cancelOverwriteSettingsChanges();
        });
        $scope.$on('SAVE_CONFIGURATION_INTERFACE_CHANGES', () => {
            this.saveOverwriteSettings();
        });
        this.overwriteSettings = [];
        this.clonedOverwriteSettings = [];
        this.getOverWriteSettings();
        this.gridAgentOverwriteSettingsConfig = this.getGridAgentOverwriteSettingsConfig();
    }

    getOverWriteSettings() {
        if (this.queryData.interfaceType) {
            let params = {
                "interfaceType": this.queryData.interfaceType,
                "agentType":     this.queryData.agentType,
                "businessUnit":  this.queryData.businessUnit,
                "mrpType":       this.queryData.mrpType
            };
            this.dataService.getAgentOverwriteSettings(params)
                .then(result => result.data)
                .then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.clonedOverwriteSettings = data.overwriteSettings ? data.overwriteSettings : [];
                        this.cancelOverwriteSettingsChanges();
                    }
                });
        }
    }

    getGridAgentOverwriteSettingsConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.overwriteSettingsService.getGridAgentOverwriteSettingsColumns(this.vari[0]);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !this.screenIsViewOnly && !this.domain.disableAgent,
        };
        gridConfig.onRowUpdated = () => {
            this.domain.recordEdited = true;
        };
        return gridConfig;
    }

    cancelOverwriteSettingsChanges() {
        this.overwriteSettings = angular.copy(this.clonedOverwriteSettings);
        this.domain.recordEdited = false;
    }

    saveOverwriteSettings() {
        // let pkToSettingMap = {};
        // this.clonedOverwriteSettings.forEach(row => {
        //     pkToSettingMap[row.gagentOverwriteSettingsPk] = row.overwriteSetting;
        // });
        // let paramList = this.overwriteSettings.filter(row => pkToSettingMap[row.gagentOverwriteSettingsPk] != row.overwriteSetting);
        let params = {
            "overwriteSettings": this.overwriteSettings,
            "interfaceType":     this.queryData.interfaceType,
            "agentType":         this.queryData.agentType,
            "businessUnit":      this.queryData.businessUnit,
            "mrpType":           this.queryData.mrpType
        };
        return this.dataService.saveAgentOverwriteSettings(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.clonedOverwriteSettings = data.overwriteSettings ? data.overwriteSettings : [];
                    this.cancelOverwriteSettingsChanges();
                }
            });
    }
}

export default overwriteSettingsController;
