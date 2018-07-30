// LINT_TAG AD4F6B7B9297535B66B3CDF6B41397B5970910833F3910D887ACB6C3393EA5B3
'use strict';
import $log from 'hlog';
import IpCommonCriteriaController from './ipCommonCriteria.controller';

class IpCommonCriteriaStateController extends IpCommonCriteriaController {
    constructor ( dataService, ipcommoncriteriadomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'ipcommoncriteria', dataService, ipcommoncriteriadomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "IpCommonCriteriaStateController activate" );
        super.activate();
    }
}

export default IpCommonCriteriaStateController;