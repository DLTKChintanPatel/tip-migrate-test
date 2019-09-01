// LINT_TAG FC720639E287E988A255FBCAF0ACCB3566D032E3BB31E06F0C8E0B7324ECCECF
'use strict';
import businessUnitRiRoutings from '../businessUnitRiRoutings.controller';
import lodash from 'lodash';

const AGENT_OPTION_KEY = 'TRIRoutingsOptions.Data';

class optionsController extends businessUnitRiRoutings {
    constructor(businessUnitRiRoutingsService, dataService, $state, businessUnitRiRoutingsDomain, businessUnitSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('options', dataService, businessUnitRiRoutingsDomain, businessUnitSetupDomain, businessUnitRiRoutingsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = businessUnitRiRoutingsDomain;
        this.userData = this.dataService.getUser().getUserData();
        this.interfaceAgentOptionsData = {};
        this.queryData = {};
        this.interfaceDBType = [ "Oracle", "MSSQL" ];
        this.TRIRoutingsOptions = {};

        if (!this.objectIsEmpty(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}))) {
            this.interfaceAgentOptionsData = lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions');
        }
        $scope.$on('CANCEL_RI_ROUTINGS_CHANGES', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}));
            this.queryData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}));
        });
        $scope.$on('SAVE_RI_ROUTINGS_CHANGES', () => {
            this.saveScheduleData();
        });
        $scope.$on('INITIALIZE_RI_ROUTINGS_CRON', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}));
            this.queryData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}));
        });

        this.activate();
    }

    activate() {
        this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}));
        this.queryData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}));
    }

    addInterfaceProfile() {
        this.queryData = {};
        angular.element("#interfaceProfileModal").modal("show");
    }

    testConnection() {
        const params = {
            "dbConnUrl":      this.queryData.dbConnUrl,
            "schemaName":     this.queryData.schemaName,
            "schemaPassword": this.queryData.schemaPassword
        };

        this.dataService.testDbConnection(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element("#interfaceProfileWarningModal").modal("show");
            } else {
                angular.element("#interfaceProfileModal").modal("hide");
            }
        });
    }

    editProfile(query) {
        this.queryData = query;
        angular.element("#interfaceProfileModal").modal("show");
    }

    saveScheduleData() {
        let agentOptionsJson = {};
        this.TRIRoutingsOptions = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.tRiRoutingsOptions', {}));
        this.TRIRoutingsOptions.InterfaceDbType = this.queryData.interfaceDbType;
        this.TRIRoutingsOptions.DbConnUrl = this.queryData.dbConnUrl;
        this.TRIRoutingsOptions.SchemaName = this.queryData.schemaName;
        this.TRIRoutingsOptions.Password = this.queryData.schemaPassword;
        if (this.queryData.profileName) {
            this.TRIRoutingsOptions.HostProfileName = this.queryData.profileName;
        }
        agentOptionsJson["TRIRoutingsOptions.Data"] = angular.copy(this.TRIRoutingsOptions);
        let agentOptionsString = JSON.stringify(agentOptionsJson);

        let params = {
            "agentStatusPk":  this.domain.agentData.agentStatusPk,
            "businessUnit":   this.userData.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false
        };

        this.dataService.saveAgentsInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#interfaceProfileWarningModal").modal("show");
                } else {
                    // this.recordEdited = false;
                    this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(data.agentInfo, 'agentOptions.tRiRoutingsOptions', {}));
                    this.queryData = lodash.cloneDeep(lodash.get(data.agentInfo, 'agentOptions.tRiRoutingsOptions', {}));
                    angular.element("#interfaceProfileModal").modal("hide");
                }
            });
    }
}

export default optionsController;
