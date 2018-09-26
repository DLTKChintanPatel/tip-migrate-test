// LINT_TAG 8862AB6BF9D763556113A39FAE574334B0FC393699C3428D7BEE519C4232E4F8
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
        $scope.$on('CANCEL_EDIT_MODE', function(event,arg){

        });
        if(!this.domain.currentSelectedLoginIdDetail.loginid) {
            this.loadLoginIdDetails();
        }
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

    currentBusinessUnitDataChanged() {
        this.domain.currentBusinessUnitDataModified = true;
        this.dataModified();
    }
  
}

export default CurrentBusinessUnitController;
