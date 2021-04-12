// LINT_TAG EC4AAAABF40EEAD7E02E088D2DE0FBEA391E84BF0DF8D55C2DF826F6DCB03443
'use strict';
import $log from 'hlog';
import FracasController from '../fracas.controller';
import GridController from '../../grid/grid.controller';
import { gridDoubleClick, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

//This controller is used by the shopFloorExecution directive.  It just passes the name to shopFloorExecutionController
//Place any required functionality for shopFloorExecution state in shopFloorExecutionController, not here.
class FracasListController extends FracasController {
    constructor ( dataService, fracasDomain, fracasListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super( 'fracasList', dataService, fracasDomain, fracasListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );

        this.fracasListService = fracasListService;

        this.fracasGridContainer = this.enums.FRACAS_LIST_GRID_CONTAINER;
        this.fracasGenericName = this.enums.FRACAS_LIST_GRID_GENERIC_NAME;
        this.fracasGridConfig = this.getGridConfig(this);

        this.domain.mapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.fracasListGridData,
            "paginate": false
        } );
    }

    clearQuery() {
        this.domain.queryFracas = "";
        this.domain.queryDesc = "";
    }

    runQuery() {
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        params.rStatus = this.domain.active ? 'A' : 'I';
        params.fracasIdentifier = this.domain.queryFracas;
        params.description = this.domain.queryDesc;
        let self = this;
        this.fracasListService.getFracasIdentifierList(params).then( data => {
            $log.info("runQuery results: ", data);
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.fracasListGridData = data.gFracasIdentifierList;
            }
        });
    }

    getGridConfig(self) {
        $log.info("getGridConfig");
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.fracasListService.getFracasListColumns( self.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.paginate = false;
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.fracasGridContainer );

            let filter = dataGrid.getCombinedFilter();
            $log.info( 'filter', filter );
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            var lastSelectedRow = self.domain.selectedRow;
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && lastSelectedRow == null ) {
                e.component.selectRowsByIndexes( 0 );
                if ( e.component.getSelectedRowsData( 0 )[0] ) {
                    e.component.selectRowsByIndexes( 0 );
                    //self.setHeaderInfo(e.component.getSelectedRowsData(0)[0], this.parentScope);
                    self.domain.selectedRow = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.currentRecordIndex = 0;
                }
            } else if ( lastSelectedRow ) {
                e.component.selectRowsByIndexes( e.component.getRowIndexByKey( lastSelectedRow ) );
                //self.setHeaderInfo(lastSelectedRow, this.parentScope);
            }

            this.domain.mapSource.filter( filter ? filter : null );
            this.domain.mapSource.sort( sortOptions ? sortOptions : null );

            this.domain.currentGridResults = this.domain.mapSource.store()._array;

            if ( filter || sortOptions ) {
                this.domain.mapSource.load()
                    .done( function ( items ) {
                        $log.info( 'My filtered datasource', items );
                        self.domain.currentGridResults = items;
                        if ( !self.firstLoad ) {
                            self.domain.currentRecordIndex = 0;
                            self.domain.selectedRow = self.domain.currentGridResults[self.domain.currentRecordIndex];
                            self.changeSelectedRow();
                        } else {
                            self.firstLoad = false;
                        }
                    } );
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            superOnRowScroll(e);
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if ( e.key ) {
                    self.domain.selectedRow = e.data;
                    self.domain.origRow = angular.copy(self.domain.selectedRow);
                    self.domain.currentRecordIndex = e.rowIndex;
                }
                if (gridDoubleClick(e)) {
                    this.$state.go("app.fracas.fracasdetail");
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.fracasGridContainer, this.fracasGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.fracasGridContainer, this.fracasGenericName, this.fracasGridConfig, this.vari[0] );

        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.fracasGridContainer );
        dataGrid.selectRows( [ this.domain.selectedRow ], false );
    }
}

export default FracasListController;