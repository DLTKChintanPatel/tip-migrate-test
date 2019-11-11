// LINT_TAG A09372473DFAA3101995292FA6C9BF88388AC2735B23BE20BF03A4CFD5E7D00F
'use strict';
import $log from 'hlog';
import IpInspectController from './ipInspect.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class IpInspectStateController extends IpInspectController {
    constructor ( dataService, ipinspectdomain, ipinspectservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService ) {
        super( 'ipinspect', dataService, ipinspectdomain, ipinspectservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService );
        this.scope = $scope;
        this.activate();
        if ( this.userData.moduleId == this.enums.MODULE_NAME.SFE ) {
            this.scope.$emit('SFE_SPLITTER_LOAD');
        }
    }
    activate () {
        $log.info( "IpInspectStateController activate" );
        super.activate();
    }
}

export default IpInspectStateController;