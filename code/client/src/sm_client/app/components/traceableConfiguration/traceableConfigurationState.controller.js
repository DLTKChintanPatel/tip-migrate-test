'use strict';
import $log from 'hlog';
import TraceableConfigurationController from './TraceableConfiguration.controller';
import { showFirstPane } from '../splitter/splitter'

//This controller is used by the documentViewer directive.  It just passes the name to documentViewerController
//Place any required functionality for documentViewer state in documentViewerController, not here.
class TraceableConfigurationStateController extends TraceableConfigurationController {
    constructor ( dataService, traceableconfigurationdomain, traceableconfigurationservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( 'traceableconfiguration', dataService, traceableconfigurationdomain, traceableconfigurationservice, $state, $stateParams, $q, $scope, $timeout );
        this.scope = $scope;
        this.activate();
        //showFirstPane("ShopFloorSplitter");
    }
    activate () {
        super.activate();
    }
}

export default TraceableConfigurationStateController;