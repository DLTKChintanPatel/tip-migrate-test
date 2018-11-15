// LINT_TAG 11E7DD873D69BBA98751F88320BAD7F6DD45CB222713B86C664CC5EE65EA65D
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