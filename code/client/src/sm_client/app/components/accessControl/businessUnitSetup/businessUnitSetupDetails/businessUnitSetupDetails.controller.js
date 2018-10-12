// LINT_TAG 484C13C29A263420170C86F962BE9B53A69BE6583C6560F3ED44A1848BB500B9
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../businessUnitSetup.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

import TreeListController from '../../../treeList/treeList.controller';

class BusinessUnitSetupDetailsController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitSetupDetailsService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitSetupDetails', dataService, businessUnitSetupDomain, businessUnitSetupDetailsService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitSetupDetailsService = businessUnitSetupDetailsService;
        // this.loadData();
        
    }

}

export default BusinessUnitSetupDetailsController;
