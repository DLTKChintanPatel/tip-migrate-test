// LINT_TAG 188E0625F74D038854DA6554948833661DA328304F66FD6F0D26DAB2492E2AB8
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class CurrentBusinessUnitController extends LoginIdController {
    constructor(currentBusinessUnitService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('currentBusinessUnit', dataService, loginIdDomain, currentBusinessUnitService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.currentBusinessUnitService = currentBusinessUnitService;
        this.parentScope = $scope.$parent.$parent.vm;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("currentBusinessUnit tip:logout");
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
    
    currentBusinessUnitAuditTrail() {

    }

    changeBusinessUnit() {

    }

    changeWorkShift() {
        
    }
  
}

export default CurrentBusinessUnitController;
