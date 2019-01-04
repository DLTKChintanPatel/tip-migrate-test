'use strict';
import $log from 'hlog';
import TmSetupController from '../tmSetup.controller'
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../../grid/grid.controller';

class TmSetupEscalationController extends TmSetupController {
    constructor(tmSetupEscalationService, dataService, $state, tmsetupdomain, $stateParams, $q, $scope, $location, $timeout, tmsetupservice) {
        super(tmSetupEscalationService, dataService, $state, tmsetupdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.tmSetupEscalationService = tmSetupEscalationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmSetupService = tmsetupservice;
        this.domain = tmsetupdomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.updateGridRow();
        } );

    }   
}

export default TmSetupEscalationController;
