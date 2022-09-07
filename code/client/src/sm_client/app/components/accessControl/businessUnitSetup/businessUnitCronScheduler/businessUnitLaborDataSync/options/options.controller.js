// LINT_TAG 219F70D9DCA45FF858717E902EEFABB4CC9470D1F020B923654F885FA682EF6C
'use strict';
import businessUnitLaborDataSync from '../businessUnitLaborDataSync.controller';
import lodash from 'lodash';

const AGENT_OPTION_KEY = 'TLaborDataSyncOptions.Data';

class optionsController extends businessUnitLaborDataSync {
    constructor(businessUnitLaborDataSyncService, dataService, $state, businessUnitLaborDataSyncDomain, businessUnitSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('options', dataService, businessUnitLaborDataSyncDomain, businessUnitSetupDomain, businessUnitLaborDataSyncService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = businessUnitLaborDataSyncDomain;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = lodash.cloneDeep(this.domain.agentData);
        this.interfaceAgentOptionsData = {};
        if (!this.objectIsEmpty(lodash.get(this.domain.agentData, `agentOptions['TLaborDataSyncOptions.Data']`, {}))) {
            this.interfaceAgentOptionsData = lodash.get(this.domain.agentData, `agentOptions['TLaborDataSyncOptions.Data']`);
        }
        $scope.$on('CANCEL_LABOR_DATA_SYNC_CHANGES', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, `agentOptions['TLaborDataSyncOptions.Data']`, {}));
            this.queryData = lodash.cloneDeep(this.domain.agentData);
        });
        $scope.$on('SAVE_LABOR_DATA_SYNC_CHANGES', () => {
            this.saveScheduleData();
        });
        $scope.$on('INITIALIZE_LABOR_DATA_SYNC_CRON', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, `agentOptions['TLaborDataSyncOptions.Data']`, {}));
            this.queryData = lodash.cloneDeep(this.domain.agentData);
        });
    }

    saveScheduleData() {
        let agentOptionsString = this.queryData.agentOptionsString;
        let agentOptionsJson = JSON.parse(agentOptionsString);
        agentOptionsJson[AGENT_OPTION_KEY] = lodash.cloneDeep(this.interfaceAgentOptionsData);
        agentOptionsString = JSON.stringify(agentOptionsJson);
        let params = {
            "agentStatusPk":  this.queryData.agentStatusPk,
            "businessUnit":   this.userData.businessUnit,
            "agentOptions":   agentOptionsString,
            "updateSchedule": true,
            "updateOptions":  false
        };
        this.dataService.saveAgentsInfo(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.recordEdited = false;
                    this.domain.agentData = data.agentInfo ? data.agentInfo : [];
                    this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, `agentOptions['TLaborDataSyncOptions.Data']`, {}));
                    this.queryData = lodash.cloneDeep(this.domain.agentData);
                }
            });
    }
}

export default optionsController;