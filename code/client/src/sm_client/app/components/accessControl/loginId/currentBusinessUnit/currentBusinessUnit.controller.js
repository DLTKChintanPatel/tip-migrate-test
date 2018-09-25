// LINT_TAG F675008CEF57A49A9BE3A4A24A9E4D0B05811B10664D960D510E5FDB9251867A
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
