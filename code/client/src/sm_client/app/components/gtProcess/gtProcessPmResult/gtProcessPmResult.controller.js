// LINT_TAG 5E3657B747A8CC5AF80FA2041FD1FDE5C20BF266482AB64AB458B0DB9958F81D
'use strict';
import $log from 'hlog';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class GtProcessPmResultController extends GtProcessController {
    constructor ( gtProcessPmResultService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("gtProcessPmResult", dataService, gtprocessdomain, gtProcessListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "processPmResult tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
    }
}

export default GtProcessPmResultController;

