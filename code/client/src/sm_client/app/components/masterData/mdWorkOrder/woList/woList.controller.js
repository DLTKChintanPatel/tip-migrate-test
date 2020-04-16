// LINT_TAG 2B71B6EFE06554B9411EB5012981B390228E87F65ED190A5FDE8C0CD0E0F81A3
'use strict';
import $log from 'hlog';
//import MDWorkOrderController from '../mdWorkOrder.controller';
import MasterDataController from '../../masterData.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';

class WOListController extends MasterDataController {
    constructor(woListService, dataService, $state, mdworkorderdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('woList', dataService, mdworkorderdomain, woListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.userData = dataService.getUser().getUserData();
        this.domain = mdworkorderdomain;
        this.woListService = woListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.woListGridContainer = this.enums.WO_LIST_GRID_CONTAINER;
        this.woListGridGenericName = this.enums.WO_LIST_GRID_GENERIC_NAME;
        this.woListgridCanEdit = this.gridCanEdit;

        var self = this;
        if ( this.vari ) {
            this.woListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.woListGridConfig = self.listGetGridConfig( self );
            } );
        }

        if (this.domain.getCurrentGridResults()) {
            this.woListGridData = this.domain.getCurrentGridResults();
            this.mapSource = new DevExpress.data.DataSource( {
                "store":    this.woListGridData,
                "paginate": false
            } );
        } else {
            this.woListGridData = [];
        }

        $scope.$on( 'tip:logout', () => {
            $log.info("woList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on( 'WO_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        } );

        $scope.$on( 'WORK_ORDER_CHANGED', function (event, arg) {
            self.updateGridRow();
        } );

        // $scope.$on('WORK_ORDER_CREATE', function(event,arg){
        //     this.$state.go('app.masterdata.mdworkorder.workorder');
        // });
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.woListGridContainer );
        dataGrid.selectRows(this.domain.selectedListRow, false );
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.woListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e, true);
            var dataGrid = getGridInstance( this.woListGridContainer );
            if ( this.domain.getCurrentGridResults().length > 0 ) {
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                var lastSelectedRow = this.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    if ( e.component.getSelectedRowsData( 0 )[0] ) {
                        self.domain.setSelectedListRow( e.component.getSelectedRowsData( 0 )[0] );
                        this.woRowData = e.component.getSelectedRowsData( 0 )[0];
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                this.mapSource.filter( filter ? filter : null );
                this.mapSource.sort( sortOptions ? sortOptions : null );

                this.domain.setCurrentGridResults( this.mapSource.store()._array );

                let self_ = this;
                if ( filter || sortOptions ) {
                    this.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self_.domain.setCurrentGridResults( items );
                            if ( !self_.firstLoad ) {
                                self_.domain.currentWoRecordIndex = 0;
                                //self_.setRecord( ( self_.domain.getCurrentGridResults()[self_.domain.currentWoRecordIndex] ), self_.parentScope );
                                self.changeSelectedRow();
                            } else {
                                self_.firstLoad = false;
                            }
                        } );
                }
            }
            self.setVisibility(self.woListGridContainer, 'routeReleased', !self.domain.isBUOracleERPIntegrated);
        };
        gridConfig.onSelectionChanged = ( e ) => {

        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data) {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.masterdata.mdworkorder.workorder');
                } else {
                    this.domain.currentWoRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    //this.domain.currentGridResults([this.domain.currentWORecordIndex]);
                    this.domain.setSelectedListRow(e.data);
                }
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.woListGridContainer, self.woListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.woListGridContainer, self.woListGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.woListGridContainer );
        dataGrid.selectRows( this.domain.selectedListRow, false );
    }
}

export default WOListController;
