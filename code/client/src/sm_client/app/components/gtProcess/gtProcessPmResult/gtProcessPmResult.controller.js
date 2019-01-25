// LINT_TAG 388C2B7F93C79CB5612C87B4C28C7A1B3C3B6972C99E5EF2B1E9F68AE2462053
'use strict';
import $log from 'hlog';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class GtProcessPmResultController extends GtProcessController {
    constructor ( gtProcessPmResultService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout) {
        super("gtProcessPmResult", dataService, gtprocessdomain, gtProcessListService, $state, $stateParams, $q, $scope, $timeout);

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

