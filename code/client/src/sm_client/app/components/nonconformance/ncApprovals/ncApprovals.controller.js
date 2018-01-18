'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

class NcApprovalsController extends NonconformanceController {
    constructor(ncApprovalsService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ncApprovals', dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $timeout, $location);
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.ncApprovalsService = ncApprovalsService;
    
    }

}
export default NcApprovalsController;
