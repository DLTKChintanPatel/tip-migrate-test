'use strict';
import $log from 'hlog';
import SpecificCriteriaController from '../specificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class SpecificCriteriaListController extends SpecificCriteriaController {
    constructor(specificCriteriaDetailService, dataService, $state, specificcriteriadomain, $stateParams, $q, $scope, $location, $timeout) {
        super('specificCriteriaDetail', dataService, specificcriteriadomain,specificCriteriaDetailService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.specificcriteriadomain = specificcriteriadomain;
        this.specificCriteriaDetailService = specificCriteriaDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        this.skillLevelArray = []

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("specificCriteriaDetail tip:logout");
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


        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('CRIT_RECORD_CHANGED', function(event,arg){
            
        });

        // this.loadListData()
        this.skillLevelArray = []

    }
    
  
}

export default SpecificCriteriaListController;
