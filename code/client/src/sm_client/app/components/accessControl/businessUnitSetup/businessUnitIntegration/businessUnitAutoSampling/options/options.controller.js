// LINT_TAG 3B98673AB5B1E949A6BF85EF39BA3F3082BACE938927A1A32B1E94642D10261
'use strict';
import businessUnitAutoSampling from '../businessUnitAutoSampling.controller';
import lodash from 'lodash';

const AGENT_OPTION_KEY = 'TAutoSampOptions.Data';

class optionsController extends businessUnitAutoSampling {
    constructor(businessUnitAutoSamplingService, dataService, $state, businessUnitAutoSamplingDomain, businessUnitSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('options', dataService, businessUnitAutoSamplingDomain, businessUnitSetupDomain, businessUnitAutoSamplingService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = businessUnitAutoSamplingDomain;
        this.userData = this.dataService.getUser().getUserData();
        this.interfaceAgentOptionsData = {};
        this.queryData = {};
        this.interfaceDBType = [ "Oracle", "MSSQL" ];
        this.TAutoSampOptions = {};

        if (!this.objectIsEmpty( this.domain.agentData.agentOptions['TAutoSampOptions.Data'] ) ) {
            this.interfaceAgentOptionsData = angular.copy(this.domain.agentData.agentOptions['TAutoSampOptions.Data']);
        }
        $scope.$on('CANCEL_AUTO_SAMPLING_CHANGES', () => {
            this.interfaceAgentOptionsData = angular.copy(this.domain.agentData.agentOptions['TAutoSampOptions.Data']);
            this.queryData = lodash.cloneDeep(this.domain.agentData);
        });
        $scope.$on('SAVE_AUTO_SAMPLING_CHANGES', () => {
            this.saveScheduleData();
        });
        $scope.$on('INITIALIZE_AUTO_SAMPLING_CRON', () => {
            this.interfaceAgentOptionsData = angular.copy(this.domain.agentData.agentOptions['TAutoSampOptions.Data']);
            this.queryData = lodash.cloneDeep(this.domain.agentData);
        });
    }
}

export default optionsController;
