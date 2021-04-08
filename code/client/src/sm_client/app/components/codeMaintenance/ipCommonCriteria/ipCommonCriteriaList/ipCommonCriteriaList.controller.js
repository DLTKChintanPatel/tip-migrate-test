// LINT_TAG B018B8326E2F101EDF6D9E38A1A34CB1A4F5B37641337A61BEA3FF8AA1F8DD78
'use strict';
import $log from 'hlog';
import IpCommonCriteriaController from '../ipCommonCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridScrollToRow, gridDoubleClick } from '../../../grid/grid.controller';

class IpCommonCriteriaListController extends IpCommonCriteriaController {
    constructor ( ipCommonCriteriaService, dataService, ipcommoncriteriadomain, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'ipCommonCriteriaList', dataService, ipcommoncriteriadomain, ipCommonCriteriaService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );

        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.ipcommoncriteriadomain = ipcommoncriteriadomain;
        this.dataService = dataService;
        this.ipCommonCriteriaService = ipCommonCriteriaService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;
        this.messageDialogBoxService =  messageDialogBoxService;
        this.ipCommonCriteriaListGridContainer = this.enums.IP_COMMON_CRITERIA_LIST_GRID_CONTAINER;
        this.ipCommonCriteriaListGenericName = this.enums.IP_COMMON_CRITERIA_LIST_GENERIC_NAME;
        this.ipCommonCriteriaHistoryListGridContainer = this.enums.IP_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.ipCommonCriteriaHistoryListGenericName = this.enums.IP_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.ipCommonCriteriaList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.ipcommoncriteriadomain.deleteDisable = true;
        if (this.ipcommoncriteriadomain.accessType != "E") {
            this.ipcommoncriteriadomain.createNewDisable = true;
            this.ipcommoncriteriadomain.deleteDisable = true;
        } else {
            this.ipcommoncriteriadomain.createNewDisable = false;
            if (!this.objectIsEmpty(this.ipcommoncriteriadomain.selectedListRow)) {
                this.ipcommoncriteriadomain.deleteDisable = false;
            }
        }
        this.ipcommoncriteriadomain.saveDataDisable = true;
        this.updateButtons();

        $scope.$on( 'tip:logout', () => {
            $log.info( "ipCommonCriteriaList tip:logout" );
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
            this.ipCommonCriteriaListGridConfig = this.listGetGridConfig();
        } else {
            $scope.$on( 'LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.ipCommonCriteriaListGridConfig = this.listGetGridConfig();
            } );
        }

        $scope.$on( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', ( event, arg ) => {
            this.changeSelectedRow();
        } );

        this.loadListData();
    }

    loadListData () {
        this.ipCommonCriteriaList = this.ipcommoncriteriadomain.criteriaGridData ? this.ipcommoncriteriadomain.criteriaGridData : [];
        this.pivotGridConfig = updatePivotGridConfig( this.ipCommonCriteriaList );

        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.ipCommonCriteriaList,
            "paginate": false
        } );

        if ( this.ipcommoncriteriadomain.newQueryExecuted ) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.ipcommoncriteriadomain.newQueryExecuted = false;
            this.ipcommoncriteriadomain.currentRecordIndex = 0;
        }
        if (!this.ipCommonCriteriaList || this.ipCommonCriteriaList.length == 0) {
            this.ipcommoncriteriadomain.deleteDisable = true;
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
        gridConfig.keyExpr = [ 'ipCommCritPk', 'businessUnit' ];
        gridConfig.focusedRowEnabled = true;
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

            if ( this.ipcommoncriteriadomain.criteriaGridData && this.ipcommoncriteriadomain.criteriaGridData.length > 0 /* && this.firstLoad */ ) {
                this.firstLoad = false;
                this.ipcommoncriteriadomain.setCurrentGridResults( angular.copy(this.ipcommoncriteriadomain.criteriaGridData) );
                var dataGrid = getGridInstance( this.ipCommonCriteriaListGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = this.ipcommoncriteriadomain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    this.critRowData = e.component.getSelectedRowsData( 0 )[0];
                    this.ipcommoncriteriadomain.setSelectedListRow( this.critRowData );
                } else if ( lastSelectedRow ) {
                    this.ipcommoncriteriadomain.setSelectedListRow( lastSelectedRow );
                }

                this.changeSelectedRow();
                this.mapSource.filter( filter ? filter : null );
                this.mapSource.sort( sortOptions ? sortOptions : null );

                this.ipcommoncriteriadomain.setCurrentGridResults( this.mapSource.store()._array );

                if ( filter || sortOptions ) {
                    this.mapSource.load()
                        .done( items => {
                            $log.info( 'My filtered datasource', items );
                            this.ipcommoncriteriadomain.setCurrentGridResults( items );
                            if ( !this.firstLoad ) {
                                this.ipcommoncriteriadomain.currentRecordIndex = this.ipcommoncriteriadomain.currentCritRecordIndex || 0;
                                this.setRecord( ( this.ipcommoncriteriadomain.getCurrentGridResults()[this.ipcommoncriteriadomain.currentRecordIndex] ), this.parentScope );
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
            this.ipcommoncriteriadomain.createNewDisable = false;
            if (!this.objectIsEmpty(this.ipcommoncriteriadomain.selectedListRow)) {
                this.ipcommoncriteriadomain.deleteDisable = false;
            }
            // this.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.ipcommoncriteria.ipcommoncriteriadetail');
                } else {
                    this.ipcommoncriteriadomain.currentCritRecordIndex = this.ipcommoncriteriadomain.currentGridResults.indexOf( e.data );
                    this.ipcommoncriteriadomain.selectedListRow = this.ipcommoncriteriadomain.currentGridResults[this.ipcommoncriteriadomain.currentCritRecordIndex];
                    this.changeSelectedRow();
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
        gridConfig.stateStoring = initGridStateStoring( this, this.ipCommonCriteriaListGridContainer, this.ipCommonCriteriaListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.ipCommonCriteriaListGridContainer, this.ipCommonCriteriaListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, this.ipCommonCriteriaList );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.ipCommonCriteriaListGridContainer );
        // dataGrid.selectRows( this.ipcommoncriteriadomain.selectedListRow, false );
        let key = [ this.ipcommoncriteriadomain.selectedListRow.ipCommCritPk, this.ipcommoncriteriadomain.selectedListRow.businessUnit ];
        dataGrid.selectRows([ key ], false);
        // this.scrollToSelectedListRow( this.ipcommoncriteriadomain.currentCritRecordIndex );
        this.ipcommoncriteriadomain.currentCritRecordIndex = this.ipcommoncriteriadomain.currentGridResults
            .findIndex( record => record.ipCommCritPk === key[0] && record.businessUnit === key[1] );

        dataGrid.option("focusedRowIndex", this.ipcommoncriteriadomain.currentCritRecordIndex );
        this.updateHeaderInfo( this.ipcommoncriteriadomain.selectedListRow );
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( rowIndex ) {
        if ( rowIndex >= 0 ) {
            gridScrollToRow ( this.ipCommonCriteriaListGridContainer, rowIndex );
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
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang.CLASSIFICATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang.FIRST_ARTICLE
            },
            {
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang.STANDARD_LOT
            },
            {
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang.ENGINEERING
            },
            {
                "alignment": 'center',
                "dataField": 'rework',
                "caption":   lang.REWORK
            },
            {
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang.AQL
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang.QUANTITY_OR_PERCENT
            },
            {
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang.INSPECTION_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'datetime',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang.MEASUREMENT_REQURED
            },
            {
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang.MINIMUM_DECIMAL_PRECISION
            },
            {
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang.MINIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang.MAXIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang.TARGET
            },
            {
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang.NEGATIVE_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang.BILETERAL_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang.POSITIVE_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'measurementType',
                "caption":   lang.ATTRIBUTE_VARIABLE
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceType',
                "caption":   lang.TOLERANCE_CONTROL
            },
            {
                "alignment": 'center',
                "dataField": 'measurementType',
                "caption":   lang.METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataField": 'gdtPrimary',
                "caption":   lang.GDT
            },
            {
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang.GDT_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang.SPC_CRITERIA_SN
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang.DEFECT_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang.REFERENCE_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang.ACCOUNTABILITY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang.CRITERIA_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang.APPROVED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "datetime",
                "caption":   lang.DATE_APPROVED
            },
            {
                "alignment": 'center',
                "dataField": 'completedBy',
                "caption":   lang.COMPLETED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "datetime",
                "caption":   lang.DATE_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'preloadQtyType',
                "caption":   lang.PRELOAD_DATA_CAPTURE_GRID
            },
            {
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang.NUMBER_OF_ROWS_PER_PIECE
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang.REQUIRE_TOOL_NUMBER_ENTRY
            },
            {
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang.MINIMUM_NUM_OF_TOOL_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'showMeasurementLimits',
                "caption":   lang.SHOW_MEASUREMENT_LIMITS
            },
            {
                "alignment": 'center',
                "dataField": 'requireRevision',
                "caption":   lang.REVISION_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'isReviewTextRevised',
                "caption":   lang.REVISION_APPR_COMMENT_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'prvntIfPriorCritIncmp',
                "caption":   lang.PREVENT_PROCESSING_PRIOR_CRIT_CODE_INCOMP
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

export default IpCommonCriteriaListController;
