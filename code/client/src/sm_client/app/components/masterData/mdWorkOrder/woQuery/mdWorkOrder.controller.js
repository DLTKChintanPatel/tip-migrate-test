'use strict';
import $log from 'hlog';
import MDWorkOrderController from '../mdWorkOrder.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';

class WOQueryController extends MDWorkOrderController {
    constructor(woQueryService, dataService, $state, masterdatadomain, $stateParams, $q, $scope, $location, $timeout) {
        super('woQuery', dataService, masterdatadomain, woQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.woQueryService = woQueryService;
        this.parentScope = $scope.$parent.$parent.vm;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("woQuery tip:logout");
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

export default WOQueryController;
