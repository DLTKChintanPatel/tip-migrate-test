// LINT_TAG C21268CAF099B46D9C7F170FE2FB48B388B20B11F00DD2CEB388F4EB91DBE07
'use strict';
import $log from 'hlog';
import TraceableConfigurationController from './traceableConfiguration.controller';

//This controller is used by the documentViewer directive.  It just passes the name to documentViewerController
//Place any required functionality for documentViewer state in documentViewerController, not here.
class TraceableConfigurationStateController extends TraceableConfigurationController {
    constructor ( dataService, traceableconfigurationdomain, traceableconfigurationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'traceableconfiguration', dataService, traceableconfigurationdomain, traceableconfigurationservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
        if( this.userData.moduleId == this.enums.MODULE_NAME.SFE ){
            this.scope.$emit('SFE_SPLITTER_LOAD');
        }
    }
    activate () {
        super.activate();
    }
}

export default TraceableConfigurationStateController;