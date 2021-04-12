// LINT_TAG 1BEF52B77F601A7895C6A9B859DC1038ECFB51BF029C8E97AE003381A790D69C
'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';

class IpTypeListController extends IpInspectController {
    constructor ( ipTypeListService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope ) {
        super( 'ipTypeList', dataService, ipinspectdomain, ipTypeListService, $state, $stateParams, $q, $scope );

        this.ipTypeListGridContainerUI = 'ipTypeListGridContainerUI';
        this.ipTypeListGridConfig = null;
        this.state = $state;
        this.userData = this.dataService.getUser().getUserData();
        this.ipTypeListService = ipTypeListService;
        this.fromState = $stateParams.fromState;
        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "ipTypeList tip:logout" );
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

        this.getIpTypeList();
    }

    getIpTypeList () {
        if ( !this.domain.ipTypes ) {
            this.ipTypeListService.getIpTypeList().then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.domain.ipTypes = data.types;
                }
            } );
        }
        this.ipTypeListGridConfig = this.getIpTypeListGridConfigs();
    }

    getIpTypeListGridConfigs () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipTypeListService.getIpTypeListGridColumns( this.vari[0] );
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
        $log.info( 'navigateToIpIdentification', typeData );
        this.domain.clear();
        this.domain.setIpType( typeData );
        this.domain.setIsStateFromIpUIConfig( true );
        this.navigateToIdentTab();
    }
}

export default IpTypeListController;
