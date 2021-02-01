// LINT_TAG D0CED4E72EC69D4A4B6E0841EFE1B767A404D59078ED24BD3892F5810E55052C
'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';

class CaTypeListController extends CorrectiveActionController {
    constructor ( caTypeListService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService, $compile ) {
        super( 'caTypeList', dataService, correctiveactiondomain, caTypeListService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService, $compile );

        this.caTypeListGridContainerUI = 'caTypeListGridContainerUI';
        this.caTypeListGridConfig = null;
        this.state = $state;
        this.userData = this.dataService.getUser().getUserData();
        this.caTypeListService = caTypeListService;
        this.fromState = $stateParams.fromState;
        $scope.$on( 'tip:logout', () => {
            $log.info( "caTypeList tip:logout" );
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

        this.getCaTypeList();
    }

    getCaTypeList () {
        this.caTypeListGridConfig = this.getCaTypeListGridConfigs();
        this.caTypeListService.getCaTypeList()
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.caTypeListGridData = data.caTypes;
                    angular.element( '#NcTypeSelect' ).modal( 'show' );
                }
            } );
    }

    getCaTypeListGridConfigs () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caTypeListService.getCaTypeListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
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
        this.domain.setCaData( {} );
        this.domain.setCaRecord( {} );
        this.domain.setIsCaCreating( true );
        this.domain.setIsCaUpdating( false );
        this.domain.setCaType( typeData );
        this.domain.setIsStateFromCaUIConfig( true );
        // this.navigateToIdentification( typeData );
    }
}

export default CaTypeListController;
