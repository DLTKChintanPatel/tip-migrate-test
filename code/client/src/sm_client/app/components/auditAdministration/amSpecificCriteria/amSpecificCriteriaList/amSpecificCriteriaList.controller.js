// LINT_TAG 1D0A9732B5158595C908309B0B246EF73771D794B010893BFE016A2E77A4DF9C
'use strict';
import $log from 'hlog';
import AmSpecificCriteriaController from '../amSpecificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridScrollToRow, gridDoubleClick } from '../../../grid/grid.controller';

class AmSpecificCriteriaListController extends AmSpecificCriteriaController {
    constructor ( amSpecificCriteriaService, dataService, amspecificcriteriadomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'amSpecificCriteriaList', dataService, amspecificcriteriadomain, amSpecificCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );

        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.amspecificcriteriadomain = amspecificcriteriadomain;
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
        this.amspecificcriteriadomain.deleteDisable = true;
        if(this.amspecificcriteriadomain.accessType != "E"){
            this.amspecificcriteriadomain.createNewDisable = true;
            this.amspecificcriteriadomain.deleteDisable = true;
        }
        else{
            this.amspecificcriteriadomain.createNewDisable = false;
            this.amspecificcriteriadomain.deleteDisable = false;
        }
        this.amspecificcriteriadomain.saveDataDisable = true;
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

        if ( this.vari ) {
            this.amSpecificCriteriaListGridConfig = this.listGetGridConfig();
        } else {
            $scope.$on( 'LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.amSpecificCriteriaListGridConfig = this.listGetGridConfig();
            } );
        }

        $scope.$on( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', ( event, arg ) => {
            this.changeSelectedRow();
        } );

        this.loadListData();
    }

    loadListData () {
        this.amSpecificCriteriaList = this.amspecificcriteriadomain.criteriaGridData ? this.amspecificcriteriadomain.criteriaGridData : [];
        this.pivotGridConfig = updatePivotGridConfig( this.amSpecificCriteriaList );

        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.amSpecificCriteriaList,
            "paginate": false
        } );

        if ( this.amspecificcriteriadomain.newQueryExecuted ) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.amspecificcriteriadomain.newQueryExecuted = false;
            this.amspecificcriteriadomain.currentRecordIndex = 0;
        }
        if(!this.amSpecificCriteriaList || this.amSpecificCriteriaList.length == 0){
            this.amspecificcriteriadomain.deleteDisable = true;
        }
    }

    listGetGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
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

            if ( this.amspecificcriteriadomain.criteriaGridData && this.amspecificcriteriadomain.criteriaGridData.length > 0 /* && this.firstLoad */ ) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( this.amSpecificCriteriaListGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = this.amspecificcriteriadomain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    this.critRowData = e.component.getSelectedRowsData( 0 )[0];
                    this.amspecificcriteriadomain.setSelectedListRow( this.critRowData );
                    this.amspecificcriteriadomain.currentCritRecordIndex = this.amspecificcriteriadomain.currentGridResults.indexOf( this.critRowData );
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                this.amspecificcriteriadomain.setCurrentGridResults( angular.copy(this.amspecificcriteriadomain.criteriaGridData) );

                this.mapSource.filter( filter ? filter : null );
                this.mapSource.sort( sortOptions ? sortOptions : null );

                this.amspecificcriteriadomain.setCurrentGridResults( this.mapSource.store()._array );

                if ( filter || sortOptions ) {
                    this.mapSource.load()
                        .done( items => {
                            $log.info( 'My filtered datasource', items );
                            this.amspecificcriteriadomain.setCurrentGridResults( items );
                            if ( !this.firstLoad ) {
                                this.amspecificcriteriadomain.currentRecordIndex = 0;
                                this.setRecord( ( this.amspecificcriteriadomain.getCurrentGridResults()[this.amspecificcriteriadomain.currentRecordIndex] ), this.parentScope );
                                this.changeSelectedRow();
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

                if ( this.repaintGrid ) { // grid isn't always loading showing all data
                    this.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // this.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.amspecificcriteria.amspecificcriteriadetail');
            } else {
                this.amspecificcriteriadomain.currentCritRecordIndex = this.amspecificcriteriadomain.currentGridResults.indexOf( e.data );
                this.amspecificcriteriadomain.selectedListRow = this.amspecificcriteriadomain.currentGridResults[this.amspecificcriteriadomain.currentCritRecordIndex];
                this.changeSelectedRow();
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.onRowPrepared = (e) => {
            $(e.rowElement).attr({'data-row-index': e.rowIndex + 1});
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.amSpecificCriteriaListGridContainer, this.amSpecificCriteriaListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.amSpecificCriteriaListGridContainer, this.amSpecificCriteriaListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, this.amSpecificCriteriaList );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.amSpecificCriteriaListGridContainer );
        dataGrid.selectRows( this.amspecificcriteriadomain.selectedListRow, false );
        this.scrollToSelectedListRow( this.amspecificcriteriadomain.currentCritRecordIndex );
        this.updateHeaderInfo( this.amspecificcriteriadomain.selectedListRow );
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( rowIndex ) {
        if ( rowIndex >= 0 ) {
            gridScrollToRow ( this.amSpecificCriteriaListGridContainer, rowIndex );
        }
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
                "dataField": 'critDesc',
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
                "dataField": 'scoringMinimum',
                "caption":   lang.MINIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'scoringMaximum',
                "caption":   lang.MAXIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'scoringWeight',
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
