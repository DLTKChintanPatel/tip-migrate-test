// LINT_TAG B8A1347C83A1887E5F183450EAE5D4A4B06347AC94B9E230E581CDEB629B938D
'use strict';
import $log from 'hlog';
import CommonCalibrationController from '../commonCalibration.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridScrollToRow, gridDoubleClick } from '../../../grid/grid.controller';

class CommonCalibrationListController extends CommonCalibrationController {
    constructor ( commonCalibrationService, dataService, commoncalibrationdomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'commonCalibrationList', dataService, commoncalibrationdomain, commonCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout );

        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.commoncalibrationdomain = commoncalibrationdomain;
        this.dataService = dataService;
        this.commonCalibrationService = commonCalibrationService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;

        this.commonCalibrationListGridContainer = this.enums.IP_COMMON_CRITERIA_LIST_GRID_CONTAINER;
        this.commonCalibrationListGenericName = this.enums.IP_COMMON_CRITERIA_LIST_GENERIC_NAME;
        this.commonCalibrationHistoryListGridContainer = this.enums.IP_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.commonCalibrationHistoryListGenericName = this.enums.IP_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.commonCalibrationList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.commoncalibrationdomain.deleteDisable = true;
        if (this.commoncalibrationdomain.accessType != "E") {
            this.commoncalibrationdomain.createNewDisable = true;
            this.commoncalibrationdomain.deleteDisable = true;
        } else {
            this.commoncalibrationdomain.createNewDisable = false;
            this.commoncalibrationdomain.deleteDisable = false;
        }
        this.commoncalibrationdomain.saveDataDisable = true;
        this.updateButtons();

        $scope.$on( 'tip:logout', () => {
            $log.info( "commonCalibrationList tip:logout" );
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
            this.commonCalibrationListGridConfig = this.listGetGridConfig();
        } else {
            $scope.$on( 'LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.commonCalibrationListGridConfig = this.listGetGridConfig();
            } );
        }

        $scope.$on( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', ( event, arg ) => {
            this.changeSelectedRow();
        } );

        this.loadListData();
    }

    loadListData () {
        this.commonCalibrationList = this.commoncalibrationdomain.criteriaGridData ? this.commoncalibrationdomain.criteriaGridData : [];
        this.pivotGridConfig = updatePivotGridConfig( this.commonCalibrationList );

        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.commonCalibrationList,
            "paginate": false
        } );

        if ( this.commoncalibrationdomain.newQueryExecuted ) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.commoncalibrationdomain.newQueryExecuted = false;
            this.commoncalibrationdomain.currentRecordIndex = 0;
        }
        if (!this.commonCalibrationList || this.commonCalibrationList.length == 0) {
            this.commoncalibrationdomain.deleteDisable = true;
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

            if ( this.commoncalibrationdomain.criteriaGridData && this.commoncalibrationdomain.criteriaGridData.length > 0 /* && this.firstLoad */ ) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( this.commonCalibrationListGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = this.commoncalibrationdomain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    this.critRowData = e.component.getSelectedRowsData( 0 )[0];
                    this.commoncalibrationdomain.setSelectedListRow( this.critRowData );
                    this.commoncalibrationdomain.currentCritRecordIndex = this.commoncalibrationdomain.currentGridResults.indexOf( this.critRowData );
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                this.commoncalibrationdomain.setCurrentGridResults( angular.copy(this.commoncalibrationdomain.criteriaGridData) );

                this.mapSource.filter( filter ? filter : null );
                this.mapSource.sort( sortOptions ? sortOptions : null );

                this.commoncalibrationdomain.setCurrentGridResults( this.mapSource.store()._array );

                if ( filter || sortOptions ) {
                    this.mapSource.load()
                        .done( items => {
                            $log.info( 'My filtered datasource', items );
                            this.commoncalibrationdomain.setCurrentGridResults( items );
                            if ( !this.firstLoad ) {
                                this.commoncalibrationdomain.currentRecordIndex = 0;
                                this.setRecord( ( this.commoncalibrationdomain.getCurrentGridResults()[this.commoncalibrationdomain.currentRecordIndex] ), this.parentScope );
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
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.commoncalibration.commoncalibrationdetail');
                } else {
                    this.commoncalibrationdomain.currentCritRecordIndex = this.commoncalibrationdomain.currentGridResults.indexOf( e.data );
                    this.commoncalibrationdomain.selectedListRow = this.commoncalibrationdomain.currentGridResults[this.commoncalibrationdomain.currentCritRecordIndex];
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
        gridConfig.stateStoring = initGridStateStoring( this, this.commonCalibrationListGridContainer, this.commonCalibrationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.commonCalibrationListGridContainer, this.commonCalibrationListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, this.commonCalibrationList );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.commonCalibrationListGridContainer );
        dataGrid.selectRows( this.commoncalibrationdomain.selectedListRow, false );
        this.scrollToSelectedListRow( this.commoncalibrationdomain.currentCritRecordIndex );
        this.updateHeaderInfo( this.commoncalibrationdomain.selectedListRow );
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( rowIndex ) {
        if ( rowIndex >= 0 ) {
            gridScrollToRow ( this.commonCalibrationListGridContainer, rowIndex );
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
                "dataField": 'critRev',
                "caption":   lang.REVISION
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
                "dataField": 'measurementReq',
                "caption":   lang.MEASUREMENT_REQURED
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'inspectionLevel',
            //     "caption":   lang.INSPECTION_LEVEL
            // },
            // {
            //     "alignment": 'center',
            //     "dataField": 'critRev',
            //     "caption":   lang.REVISION
            // },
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
                "dataField": 'measurementReq',
                "caption":   lang.MEASUREMENT_REQURED
            },
            {
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang.MINIMUM_DECIMAL_PRECISION
            },
            {
                "alignment":    'center',
                "dataField":    'specMin',
                "caption":      lang.MINIMUM,
                "cellTemplate": function ( container, options ) {
                    if (options.data.specMin != null && options.data.minimumDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.specMin).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.specMin;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'specMax',
                "caption":      lang.MAXIMUM,
                "cellTemplate": function ( container, options ) {
                    if (options.data.specMax != null && options.data.minimumDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.specMax).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.specMax;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'target',
                "caption":      lang.TARGET,
                "cellTemplate": function ( container, options ) {
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.target).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.target;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'negativeTolerance',
                "caption":      lang.NEGATIVE_TOLERANCE,
                "cellTemplate": function ( container, options ) {
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.negativeTolerance).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.negativeTolerance;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'bilateralTolerance',
                "caption":      lang.BILETERAL_TOLERANCE,
                "cellTemplate": function ( container, options ) {
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.bilateralTolerance).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.bilateralTolerance;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'positiveTolerance',
                "caption":      lang.POSITIVE_TOLERANCE,
                "cellTemplate": function ( container, options ) {
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        container[0].innerText = Number(options.data.positiveTolerance).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        container[0].innerText = options.data.positiveTolerance;
                    }
                }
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
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}

export default CommonCalibrationListController;
