// LINT_TAG 2DF28EF75E29D66EB2BAEA7DD0EDE6421D9F6683CF2E71B476EF3819EFDCF508
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';
import GridController from '../../../../grid/grid.controller';

class ncTypeSetupNcTypeListController extends ncTypeSetupController {
    constructor(ncTypeSetupNcTypeListService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupNcTypeList', dataService, nctypesetupdomain, ncTypeSetupNcTypeListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupNcTypeListService = ncTypeSetupNcTypeListService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.ncTypeListGridContainer = 'ncTypeListGridContainer';
        this.ncTypeListGridConfig = null;

        this.$state = $state;
        this.getNcTypeList();
    }

    getNcTypeList () {
        //Clear domain data
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs();
        this.ncTypeSetupNcTypeListService.getNcTypeList()
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.ncTypeListGridData = data.ncTypeList;
                    this.domain.ncTypeNameList = data.ncTypeList.map(x => x.typeCode);
                    // angular.element('#NcTypeSelect').modal('show');
                }
            } );
    }

    getNcTypeListGridConfigs () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncTypeSetupNcTypeListService.getNcTypeListGridColumns( this.vari[0] );
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                let selectedRow = e.component.getSelectedRowsData(0)[0];
                if( selectedRow ){
                    this.domain.ncType = selectedRow
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            this.domain.ncType = e.data;
        };
        return gridConfig;
    }

}

export default ncTypeSetupNcTypeListController;