// LINT_TAG 90B8F36A219E64474C8CE87795AE5E0962582C585E1F6F8B7FF52A33993F800F
'use strict';
import $log from 'hlog';
import IpInspectController from './ipInspect.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class IpInspectStateController extends IpInspectController {
    constructor ( dataService, ipinspectdomain, ipinspectservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'ipinspect', dataService, ipinspectdomain, ipinspectservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
        if( this.userData.moduleId == this.enums.MODULE_NAME.SFE ){
            this.scope.$emit('SFE_SPLITTER_LOAD');
        }
    }
    activate () {
        $log.info( "IpInspectStateController activate" );
        super.activate();
    }
}

export default IpInspectStateController;