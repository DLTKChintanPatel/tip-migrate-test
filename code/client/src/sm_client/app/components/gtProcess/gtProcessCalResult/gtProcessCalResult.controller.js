// LINT_TAG 5B64BD90DD6ED809F5D81CB3AE375BF7BE72C9EB502652BA1C001DF02E2B745D
'use strict';
import $log from 'hlog';
import GtProcessController from '../gtProcess.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class GtProcessCalResultController extends GtProcessController {
    constructor ( gtProcessCalResultService, dataService, $state, gtprocessdomain, $stateParams, $q, $scope, $location, $timeout) {
        super("gtProcessCalResult", dataService, gtprocessdomain, gtProcessCalResultService, $state, $stateParams, $q, $scope, $timeout);

        this.gtProcessCalResultService = gtProcessCalResultService;

        this.gtToolCriteriaGridContainer = this.enums.GT_TOOL_CRITERIA_GRID_CONTAINER;
        this.gtToolCriteriaGridData = [];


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

        this.activateCal();
    }

    activateCal(){
        this.gtToolCriteriaGridConfig = this.getGridConfig(this.vari[0]);
    }

    getGridConfig ( lang ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.gtProcessCalResultService.getGtToolCriteriaColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'cell',
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'onRowPrepared', e );
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
        };
        return gridConfig;
    }

}

export default GtProcessCalResultController;

