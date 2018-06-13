'use strict';
import $log from 'hlog';
import TcManageIndentureController from '../tcManageIndenture.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class TcManageIndentureConfigController extends TcManageIndentureController {
    constructor (tcManageIndentureConfigService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super(tcManageIndentureConfigService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout );
        
        this.tcManageIndentureConfigService = tcManageIndentureConfigService; 

    }

}

export default TcManageIndentureConfigController;
