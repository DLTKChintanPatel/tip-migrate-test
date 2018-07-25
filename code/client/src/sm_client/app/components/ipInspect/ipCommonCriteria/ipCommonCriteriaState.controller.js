'use strict';
import $log from 'hlog';
import IpCommonCriteriaController from './ipCommonCriteria.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class IpCommonCriteriaStateController extends IpCommonCriteriaController {
    constructor ( dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, ipCommonCriteriaService, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'ipcommoncriteria', dataService, $state, ipcommoncriteriadomain, ipinspectdomain, shopfloorexecutiondomain, ipCommonCriteriaService, $stateParams, $q, $scope, $location, $timeout );
        this.scope = $scope;
        this.activate();
    }
    activate () {
        $log.info( "IpCommonCriteriaStateController activate" );
        super.activate();
    }
}

export default IpCommonCriteriaStateController;