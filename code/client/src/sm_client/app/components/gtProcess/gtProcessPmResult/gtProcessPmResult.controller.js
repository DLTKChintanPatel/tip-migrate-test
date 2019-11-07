// LINT_TAG 3D1EE5A72706145A17912ACC0A9D4BBD8E2D4FF3DC31783959323BFB8D1B0651
'use strict';
import $log from 'hlog';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class GtProcessPmResultController extends GtProcessController {
    constructor ( gtProcessPmResultService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, notificationService) {
        super("gtProcessPmResult", dataService, gtprocessdomain, gtProcessListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService);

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

