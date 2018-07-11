'use strict';
import $log from 'hlog';
import MasterDataController from '../masterData.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';

class MDWorkOrderController extends MasterDataController {
    constructor(mdWorkOrderService, dataService, $state, masterdatadomain, $stateParams, $q, $scope, $location, $timeout) {
        super('mdWorkOrder', dataService, masterdatadomain, mdWorkOrderService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.mdWorkOrderService = mdWorkOrderService;
        this.parentScope = $scope.$parent.$parent.vm;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("mdWorkOrder tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

    }
    
  
}

export default MDWorkOrderController;
