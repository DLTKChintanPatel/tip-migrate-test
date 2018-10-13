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

class BusinessUnitActivationController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitActivationService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitActivation', dataService, businessUnitSetupDomain, businessUnitActivationService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitActivationService = businessUnitActivationService;
        // this.loadData();
        this.loadInit();
        
    }

    
    loadInit(){
        this.agencyCodeList = [
            {"id":"D"},
            {"id":"LB"}, 
            {"id":"LD"},
            {"id":"LH"}, 
            {"id":"0"}, 
            {"id":"1"}, 
            {"id":"2"}, 
            {"id":"3"}, 
            {"id":"4"}, 
            {"id":"5"}, 
            {"id":"6"}, 
            {"id":"7"}, 
            {"id":"8"}, 
            {"id":"9"}
        ];
    }

}

export default BusinessUnitActivationController;
