// LINT_TAG 79CBA0DC567CC46FC0A53D5A2C012A0A5D65B5AA74BFCB8B9624D3FF0E37F9CC
'use strict';
import $log from 'hlog';
import AmSpecificCriteriaController from './amSpecificCriteria.controller';

class AmSpecificCriteriaStateController extends AmSpecificCriteriaController {
    constructor ( dataService, amspecificcriteriadomain, amSpecificCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'amspecificcriteria', dataService, amspecificcriteriadomain, amSpecificCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "AmSpecificCriteriaStateController activate" );
        super.activate();
    }
}

export default AmSpecificCriteriaStateController;