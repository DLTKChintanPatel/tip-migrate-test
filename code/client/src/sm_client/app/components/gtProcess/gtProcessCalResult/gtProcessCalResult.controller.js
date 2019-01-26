// LINT_TAG 13A603F651C6C50C25E342744A5F65B2F8AA080F6B05F4B367C9D2FB0FFB8EE5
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

