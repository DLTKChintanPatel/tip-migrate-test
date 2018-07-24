'use strict';
import $log from 'hlog';
import SpecificCriteriaController from '../specificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class SpecificCriteriaReviewController extends SpecificCriteriaController {
    constructor(specificCriteriaReviewService, dataService, $state, specificcriteriadomain, $stateParams, $q, $scope, $location, $timeout) {
        super('specificCriteriaReview', dataService, specificcriteriadomain,specificCriteriaReviewService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        // this.domain.clear();
        this.specificCriteriaReviewService = specificCriteriaReviewService;
        this.parentScope = $scope.$parent.$parent.vm;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("specificCriteriaReview tip:logout");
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

export default SpecificCriteriaReviewController;
