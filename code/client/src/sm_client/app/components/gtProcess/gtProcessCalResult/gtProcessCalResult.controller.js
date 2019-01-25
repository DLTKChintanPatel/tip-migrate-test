// LINT_TAG 74BF2180ABC48CBC38B04A11D3D163F891736C63164CAEC63406A3F81C73F779
'use strict';
import $log from 'hlog';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class GtProcessCalResultController extends GtProcessController {
    constructor ( gtProcessCalResultService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout) {
        super("gtProcessCalResult", dataService, gtprocessdomain, gtProcessListService, $state, $stateParams, $q, $scope, $timeout);

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "processCalResult tip:logout", event );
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

export default GtProcessCalResultController;

