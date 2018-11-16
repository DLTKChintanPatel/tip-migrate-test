// LINT_TAG 8BC66310B0854A6BF5E6DB413717A577D8223F1AF19DC0685146674AFCF760BC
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