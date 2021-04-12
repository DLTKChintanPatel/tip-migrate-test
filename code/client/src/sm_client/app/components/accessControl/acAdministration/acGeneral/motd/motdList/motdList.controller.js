// LINT_TAG DAA0A094D17B1D20321E9F71EDBE1375FFDCC051F497B850096CF7E2DA7162B4
'use strict';
import $log from 'hlog';
import MotdController from '../motd.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridDoubleClick, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class MotdListController extends MotdController {
    constructor ( dataService, motdDomain, motdListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService ) {
        super("motdList", motdListService, dataService, $state, motdDomain, $stateParams, $q, $scope,  $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.motdListService = motdListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.motdListGridContainer = this.enums.MOTD_LIST_GRID_CONTAINER;
        this.motdListGridGenericName = this.enums.MOTD_LIST_GRID_GENERIC_NAME;
        //this.motdGridConfig = this.getGridConfig(this);
        let self = this;

        this.motdListGridData = [];

        $scope.$on('MOTD_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('DELETE_DATA', function (event, arg) {
            self.loadData();
            self.changeSelectedRow();
        });

        this.domain.mapSource = new DevExpress.data.DataSource( {
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        } );
        this.loadData();
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.motdListGridContainer);
        dataGrid.selectRows(this.domain.selectedRow, false);
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.motdListGridData = this.domain.originalGridData;
        } else {
            this.motdListGridData = [];
        }
        this.motdGridConfig = this.getGridConfig(this);
    }

    clearQuery() {
        this.domain.queryMotdTitle = "";
        this.domain.queryMotdDateExpire = "";
    }

    // runQuery() {
    //     let params = {};
    //     params.businessUnit = this.userData.businessUnit;
    //     params.motdTitle = this.domain.queryMotdTitle;
    //     params.motdDateExpire = this.domain.queryMotdDateExpire;
    //     let self = this;
    //     this.motdListService.getMotdList(params).then( data => {
    //         $log.info("runQuery results: ", data);
    //         if (data.message) {
    //             let warningMessage = self.getVariMessage(data.message);
    //             self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
    //         } else {
    //             self.domain.motdListGridData = data.gMotdList;
    //         }
    //     });
    // }

    loadMotdMemo() {
        if (this.domain.selectedRow && this.domain.selectedRow.motdMtsn != null && this.domain.selectedRow.motdMtsn != 0) {
            let motdTextParams = {
                "moduleType":   "G",
                "rStatus":      "A",
                "mtsn":         this.domain.selectedRow.motdMtsn,
                "businessUnit": this.userData.businessUnit
            };

            this.motdListService.getMemoText( motdTextParams )
                .then( data => {
                    this.domain.selectedRow.motdTextUpdated = false;
                    this.domain.selectedRow.motdCommentText = data.text;
                    //this.domain.preserveSelectedRow.motdCommentText = data.text;
                } );
        }
    }

    getGridConfig(self) {
        $log.info("getGridConfig");
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.motdListService.getMotdListColumns( self.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        gridConfig.paginate = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            var dataGrid = getGridInstance( this.motdListGridContainer );

            let filter = dataGrid.getCombinedFilter();
            $log.info( 'filter', filter );
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            if (this.domain.originalGridData.length > 0) {
                var lastSelectedRow = self.domain.selectedRow;
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    if ( e.component.getSelectedRowsData( 0 )[0] ) {
                        e.component.selectRowsByIndexes( 0 );
                        self.domain.selectedRow = e.component.getSelectedRowsData( 0 )[0];
                        self.domain.currentRecordIndex = 0;
                    }
                } else if ( lastSelectedRow ) {
                    e.component.selectRowsByIndexes( e.component.getRowIndexByKey( lastSelectedRow ) );
                }

                if (lastSelectedRow) {
                    this.loadMotdMemo();
                }

                this.domain.mapSource.filter( filter ? filter : null );
                this.domain.mapSource.sort( sortOptions ? sortOptions : null );

                this.domain.currentMotdGridResults = this.domain.mapSource.store()._array.slice();

                if ( filter || sortOptions ) {
                    this.domain.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self.domain.currentMotdGridResults = items;
                            if ( !self.firstLoad ) {
                                self.domain.currentRecordIndex = 0;
                                self.domain.selectedRow = self.domain.currentMotdGridResults[self.domain.currentRecordIndex];
                                self.changeSelectedRow();
                            } else {
                                self.firstLoad = false;
                            }
                        } );
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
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
                    this.$state.go("app.motd.motddetail");
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.motdListGridContainer, this.motdListGridGenericName );
        gridConfig.onToolbarPreparing = ( e ) => getToolBarConfig( e, this, this.motdListGridContainer, this.motdListGridGenericName, this.gridConfigList, this.vari[0] );

        return gridConfig;
    }
}

export default MotdListController;
