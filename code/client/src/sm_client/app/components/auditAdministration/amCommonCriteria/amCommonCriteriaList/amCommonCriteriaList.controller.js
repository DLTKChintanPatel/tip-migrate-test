// LINT_TAG 57888DFEDBDA16678FC9E0F3749513A0BF1BF6A1D0708BF384E1796F09DF1325
'use strict';
import $log from 'hlog';
import AmCommonCriteriaController from '../amCommonCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridScrollToRow, gridDoubleClick } from '../../../grid/grid.controller';

class AmCommonCriteriaListController extends AmCommonCriteriaController {
    constructor ( amCommonCriteriaService, dataService, amcommoncriteriadomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'amCommonCriteriaList', dataService, amcommoncriteriadomain, amCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout );

        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.amcommoncriteriadomain = amcommoncriteriadomain;
        this.dataService = dataService;
        this.amCommonCriteriaService = amCommonCriteriaService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;

        this.amCommonCriteriaListGridContainer = this.enums.AM_COMMON_CRITERIA_LIST_GRID_CONTAINER;
        this.amCommonCriteriaListGenericName = this.enums.AM_COMMON_CRITERIA_LIST_GENERIC_NAME;
        this.amCommonCriteriaHistoryListGridContainer = this.enums.AM_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.amCommonCriteriaHistoryListGenericName = this.enums.AM_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.amCommonCriteriaList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.amcommoncriteriadomain.deleteDisable = true;
        if(this.amcommoncriteriadomain.accessType != "E"){
            this.amcommoncriteriadomain.createNewDisable = true;
            this.amcommoncriteriadomain.deleteDisable = true;
        }
        else{
            this.amcommoncriteriadomain.createNewDisable = false;
            this.amcommoncriteriadomain.deleteDisable = false;
        }
        this.amcommoncriteriadomain.saveDataDisable = true;
        this.updateButtons();

        $scope.$on( 'tip:logout', () => {
            $log.info( "amCommonCriteriaList tip:logout" );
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
            this.amCommonCriteriaListGridConfig = this.listGetGridConfig();
        } else {
            $scope.$on( 'LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.amCommonCriteriaListGridConfig = this.listGetGridConfig();
            } );
        }

        $scope.$on( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', ( event, arg ) => {
            this.changeSelectedRow();
        } );

        this.loadListData();
    }

    loadListData () {
        this.amCommonCriteriaList = this.amcommoncriteriadomain.criteriaGridData ? this.amcommoncriteriadomain.criteriaGridData : [];
        this.pivotGridConfig = updatePivotGridConfig( this.amCommonCriteriaList );

        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.amCommonCriteriaList,
            "paginate": false
        } );

        if ( this.amcommoncriteriadomain.newQueryExecuted ) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.amcommoncriteriadomain.newQueryExecuted = false;
            this.amcommoncriteriadomain.currentRecordIndex = 0;
        }
        if(!this.amCommonCriteriaList || this.amCommonCriteriaList.length == 0){
            this.amcommoncriteriadomain.deleteDisable = true;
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

            if ( this.amcommoncriteriadomain.criteriaGridData && this.amcommoncriteriadomain.criteriaGridData.length > 0 /* && this.firstLoad */ ) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( this.amCommonCriteriaListGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = this.amcommoncriteriadomain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    this.critRowData = e.component.getSelectedRowsData( 0 )[0];
                    this.amcommoncriteriadomain.setSelectedListRow( this.critRowData );
                    this.amcommoncriteriadomain.currentCritRecordIndex = this.amcommoncriteriadomain.currentGridResults.indexOf( this.critRowData );
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                this.amcommoncriteriadomain.setCurrentGridResults( angular.copy(this.amcommoncriteriadomain.criteriaGridData) );

                this.mapSource.filter( filter ? filter : null );
                this.mapSource.sort( sortOptions ? sortOptions : null );

                this.amcommoncriteriadomain.setCurrentGridResults( this.mapSource.store()._array );

                if ( filter || sortOptions ) {
                    this.mapSource.load()
                        .done( items => {
                            $log.info( 'My filtered datasource', items );
                            this.amcommoncriteriadomain.setCurrentGridResults( items );
                            if ( !this.firstLoad ) {
                                this.amcommoncriteriadomain.currentRecordIndex = 0;
                                this.setRecord( ( this.amcommoncriteriadomain.getCurrentGridResults()[this.amcommoncriteriadomain.currentRecordIndex] ), this.parentScope );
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
                this.$state.go('app.amcommoncriteria.amcommoncriteriadetail');
            } else {
                this.amcommoncriteriadomain.currentCritRecordIndex = this.amcommoncriteriadomain.currentGridResults.indexOf( e.data );
                this.amcommoncriteriadomain.selectedListRow = this.amcommoncriteriadomain.currentGridResults[this.amcommoncriteriadomain.currentCritRecordIndex];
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
        gridConfig.stateStoring = initGridStateStoring( this, this.amCommonCriteriaListGridContainer, this.amCommonCriteriaListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.amCommonCriteriaListGridContainer, this.amCommonCriteriaListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, this.amCommonCriteriaList );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.amCommonCriteriaListGridContainer );
        dataGrid.selectRows( this.amcommoncriteriadomain.selectedListRow, false );
        this.scrollToSelectedListRow( this.amcommoncriteriadomain.currentCritRecordIndex );
        this.updateHeaderInfo( this.amcommoncriteriadomain.selectedListRow );
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( rowIndex ) {
        if ( rowIndex >= 0 ) {
            gridScrollToRow ( this.amCommonCriteriaListGridContainer, rowIndex );
        }
    }

    getListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.COMMON_CRITERIA_CODE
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

export default AmCommonCriteriaListController;
