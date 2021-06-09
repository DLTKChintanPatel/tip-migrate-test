// LINT_TAG E8CE881EB1C7A159DE5B6A9174B5E5E0089FC5252C25363CAA4C50CBF0D0531A
'use strict';
import $log from 'hlog';
import AmSpecificCriteriaController from '../amSpecificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridScrollToRow, gridDoubleClick } from '../../../grid/grid.controller';

class AmSpecificCriteriaListController extends AmSpecificCriteriaController {
    constructor ( amSpecificCriteriaService, dataService, amspecificcriteriadomain, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'amSpecificCriteriaList', dataService, amspecificcriteriadomain, amSpecificCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );

        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.dataService = dataService;
        this.amSpecificCriteriaService = amSpecificCriteriaService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;

        this.amSpecificCriteriaListGridContainer = this.enums.AM_SPECIFIC_CRITERIA_LIST_GRID_CONTAINER;
        this.amSpecificCriteriaListGenericName = this.enums.AM_SPECIFIC_CRITERIA_LIST_GENERIC_NAME;
        this.amSpecificCriteriaHistoryListGridContainer = this.enums.AM_SPECIFIC_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.amSpecificCriteriaHistoryListGenericName = this.enums.AM_SPECIFIC_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.amSpecificCriteriaList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.domain.deleteDisable = true;
        if (this.domain.accessType != "E") {
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
        } else {
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
        }
        this.domain.saveDataDisable = true;
        this.updateButtons();

        $scope.$on( 'tip:logout', () => {
            $log.info( "amSpecificCriteriaList tip:logout" );
            this.removeOrAddListeners( false );
            let doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        var self = this;

        if ( this.vari ) {
            this.amSpecificCriteriaListGridConfig = this.listGetGridConfig();
        } else {
            $scope.$on( 'LANGUAGE_READY', () => {
                self.vari = this.dataService.returnLanguage();
                self.amSpecificCriteriaListGridConfig = this.listGetGridConfig();
            } );
        }

        $scope.$on( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', ( event, arg ) => {
            self.changeSelectedRow(self);
        } );

        this.loadListData();
    }

    loadListData () {
        this.amSpecificCriteriaList = this.domain.criteriaGridData ? this.domain.criteriaGridData : [];
        this.pivotGridConfig = updatePivotGridConfig( this.amSpecificCriteriaList );

        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.amSpecificCriteriaList,
            "paginate": false
        } );

        if ( this.domain.newQueryExecuted ) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false;
            this.domain.currentRecordIndex = 0;
        }
        if (!this.amSpecificCriteriaList || this.amSpecificCriteriaList.length == 0) {
            this.domain.deleteDisable = true;
        }
    }

    listGetGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        var self = this;
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.keyExpr = [ 'critSn', 'businessUnit' ];
        gridConfig.focusedRowEnabled = true;
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );

            if ( self.domain.criteriaGridData && self.domain.criteriaGridData.length > 0 /* && this.firstLoad */ ) {
                self.firstLoad = false;
                var dataGrid = getGridInstance( self.amSpecificCriteriaListGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = self.domain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.critRowData = e.component.getSelectedRowsData( 0 )[0];
                    self.domain.setSelectedListRow( self.critRowData );
                    self.domain.currentCritRecordIndex = self.domain.currentGridResults.indexOf( self.critRowData );
                } else if ( lastSelectedRow ) {
                    self.domain.currentCritRecordIndex = self.domain.currentGridResults.indexOf( lastSelectedRow );
                    self.changeSelectedRow(self);
                }

                self.domain.setCurrentGridResults( angular.copy(self.domain.criteriaGridData) );

                self.mapSource.filter( filter ? filter : null );
                self.mapSource.sort( sortOptions ? sortOptions : null );

                self.domain.setCurrentGridResults( self.mapSource.store()._array );

                if ( filter || sortOptions ) {
                    self.mapSource.load()
                        .done( items => {
                            $log.info( 'My filtered datasource', items );
                            self.domain.setCurrentGridResults( items );
                            if ( !self.firstLoad ) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord( ( self.domain.getCurrentGridResults()[self.domain.currentRecordIndex] ), self.parentScope );
                            // } else {
                            //     this.firstLoad = false;
                            }
                        } );
                // } else {
                //     this.firstLoad = false;
                }

                // if ( Object.keys( this.domain.getNcData() ).length == 0 ) {
                //     this.loadSelectedListRow( this.domain.selectedListRow );
                // }

                if ( self.repaintGrid ) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // this.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.$state.go('app.amspecificcriteria.amspecificcriteriadetail');
                } else {
                    self.domain.currentCritRecordIndex = self.domain.currentGridResults.indexOf( e.data );
                    self.setRecord(self.domain.currentGridResults[self.domain.currentCritRecordIndex]);
                }
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.onRowPrepared = (e) => {
            $(e.rowElement).attr({ 'data-row-index': e.rowIndex + 1 });
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.amSpecificCriteriaListGridContainer, this.amSpecificCriteriaListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.amSpecificCriteriaListGridContainer, this.amSpecificCriteriaListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, this.amSpecificCriteriaList );
        };
        return gridConfig;
    }

    changeSelectedRow (self) {
        let dataGrid = getGridInstance( self.amSpecificCriteriaListGridContainer );
        // dataGrid.selectRows( self.domain.selectedListRow, false );
        // self.updateHeaderInfo( self.domain.selectedListRow );

        let key = [ self.domain.selectedListRow.critSn, self.domain.selectedListRow.businessUnit ];
        dataGrid.selectRows([ key ], false);
        dataGrid.option("focusedRowIndex", self.domain.currentCritRecordIndex);
    }

    getListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.SPECIFIC_CRITERIA_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'passFailRequired',
                "caption":   lang.PASS_OR_FAIL_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'minScore',
                "caption":   lang.MINIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'maxScore',
                "caption":   lang.MAXIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'weight',
                "caption":   lang.WEIGHT
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}

export default AmSpecificCriteriaListController;
