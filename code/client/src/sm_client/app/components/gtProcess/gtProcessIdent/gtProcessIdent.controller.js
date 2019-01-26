// LINT_TAG 93C4C32FE8AC1CB0F547DA12F8A3D49F5F71251A699652447D280B25DF33BBB4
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

