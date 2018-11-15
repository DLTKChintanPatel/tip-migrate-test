// LINT_TAG A348A9031FDF929219BCCD2EAD9D2E3737B920465EE121C417EB35513FB497CF
'use strict';
import $log from 'hlog';
import AmCommonCriteriaController from './amCommonCriteria.controller';

class AmCommonCriteriaStateController extends AmCommonCriteriaController {
    constructor ( dataService, amcommoncriteriadomain, amCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'amcommoncriteria', dataService, amcommoncriteriadomain, amCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "AmCommonCriteriaStateController activate" );
        super.activate();
    }
}

export default AmCommonCriteriaStateController;