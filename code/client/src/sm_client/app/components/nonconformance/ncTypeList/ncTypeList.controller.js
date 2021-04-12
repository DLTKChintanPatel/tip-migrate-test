// LINT_TAG 4CD6839B3572249DF7FAEC1E3D2319CEA55EA28530BA60471FAE8234C36141FD
'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';

class NcTypeListController extends NonconformanceController {
    constructor ( ncTypeListService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $compile, $timeout, $location ) {
        super( 'ncTypeListService', dataService, nonconformancedomain, ncTypeListService, $state, $stateParams, $q, $scope, $compile, $timeout, $location );

        this.ncTypeListGridContainerUI = 'ncTypeListGridContainerUI';
        this.ncTypeListGridConfig = null;

        this.state = $state;
        this.userData = this.dataService.getUser().getUserData();
        this.ncTypeListService = ncTypeListService;
        this.fromState = $stateParams.fromState;
        this.getNcTypeList();
    }

    getNcTypeList () {
        //Clear domain data
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs();
        this.ncTypeListService.getNcTypeList()
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.ncTypeListGridData = data.ncTypeList;
                    // angular.element('#NcTypeSelect').modal('show');
                }
            } );
    }

    getNcTypeListGridConfigs () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncTypeListService.getNcTypeListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.navigateToIdentificationTab( e.data );
            }
        };
        return gridConfig;
    }

    navigateToIdentificationTab ( typeData ) {
        $log.info( 'navigateToAuditIdentification', typeData );
        this.domain.clear();
        this.domain.setNcType( typeData );
        this.domain.setIsStateFromNcUIConfig( true );
        this.navigateToIdentification( typeData );
    }
}

export default NcTypeListController;
