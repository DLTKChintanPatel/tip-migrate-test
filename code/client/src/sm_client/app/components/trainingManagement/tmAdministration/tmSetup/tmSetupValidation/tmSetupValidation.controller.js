'use strict';
import $log from 'hlog';
import TmSetupController from '../tmSetup.controller'
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../../grid/grid.controller';

class TmSetupValidationController extends TmSetupController {
    constructor(tmSetupValidationService, dataService, $state, tmsetupdomain, $stateParams, $q, $scope, $location, $timeout, tmsetupservice) {
        super(tmSetupValidationService, dataService, $state, tmsetupdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.tmSetupValidationService = tmSetupValidationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmSetupService = tmsetupservice;
        this.domain = tmsetupdomain;

        this.validationTypes = ['O','L','V', 'N', 'D'];
        this.testInfoTypes = ['N','M','P'];

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.updateGridRow();
        } );

    }   
}

export default TmSetupValidationController;
