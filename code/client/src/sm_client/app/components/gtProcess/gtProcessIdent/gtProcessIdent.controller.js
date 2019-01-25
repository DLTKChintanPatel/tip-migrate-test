// LINT_TAG 9D982B3F4A24A0D592D4FB0ED83554086098B78C761118E495C7EB4EA7E50364
'use strict';
import $log from 'hlog';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class GtProcessIdentController extends GtProcessController {
    constructor ( gtProcessIdentService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout) {
        super("gtProcessIdent", dataService, gtprocessdomain, gtProcessListService, $state, $stateParams, $q, $scope, $timeout);

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "processIdent tip:logout", event );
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

export default GtProcessIdentController;

