// LINT_TAG C4B45112046F7E922026BBE85C424FA760EE80DB9A82F9F33F9E4AFD160841F9
'use strict';
import businessUnitPoDetail from '../businessUnitPoDetail.controller';
import lodash from 'lodash';

const AGENT_OPTION_KEY = 'TPODetailOptions.Data';

class optionsController extends businessUnitPoDetail {
    constructor(businessUnitPoDetailService, dataService, $state, businessUnitPoDetailDomain, businessUnitSetupDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('options', dataService, businessUnitPoDetailDomain, businessUnitSetupDomain, businessUnitPoDetailService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = businessUnitPoDetailDomain;
        this.userData = this.dataService.getUser().getUserData();
        this.queryData = lodash.cloneDeep(this.domain.agentData);
        this.interfaceAgentOptionsData = {};
        if (!this.objectIsEmpty(lodash.get(this.domain.agentData, 'agentOptions.poDetailOptionsData', {}))) {
            this.interfaceAgentOptionsData = lodash.get(this.domain.agentData, 'agentOptions.poDetailOptionsData');
        }
        $scope.$on('CANCEL_PO_DETAIL_CHANGES', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.poDetailOptionsData', {}));
            this.queryData = lodash.cloneDeep(this.domain.agentData);
        });
        $scope.$on('SAVE_PO_DETAIL_CHANGES', () => {
            this.saveScheduleData();
        });
        $scope.$on('INITIALIZE_PO_DETAIL_CRON', () => {
            this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.poDetailOptionsData', {}));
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
                    this.interfaceAgentOptionsData = lodash.cloneDeep(lodash.get(this.domain.agentData, 'agentOptions.poDetailOptionsData', {}));
                    this.queryData = lodash.cloneDeep(this.domain.agentData);
                }
            });
    }
}

export default optionsController;