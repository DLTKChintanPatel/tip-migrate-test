// LINT_TAG D10C93A230CE0C3D6C9D67C145B36900615E4ADAEF96C3FE870662FE2984F7C5
'use strict';
import $log from 'hlog';
import SpecificCalibrationController from '../specificCalibration.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridScrollToRow, gridDoubleClick } from '../../../grid/grid.controller';

class SpecificCalibrationListController extends SpecificCalibrationController {
    constructor ( specificCalibrationService, dataService, specificcalibrationdomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'specificCalibrationList', dataService, specificcalibrationdomain, specificCalibrationService, $state, $stateParams, $q, $scope, $location, $timeout );

        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.specificcalibrationdomain = specificcalibrationdomain;
        this.dataService = dataService;
        this.specificCalibrationService = specificCalibrationService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;

        this.specificCalibrationListGridContainer = this.enums.IP_COMMON_CRITERIA_LIST_GRID_CONTAINER;
        this.specificCalibrationListGenericName = this.enums.IP_COMMON_CRITERIA_LIST_GENERIC_NAME;
        this.specificCalibrationHistoryListGridContainer = this.enums.IP_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.specificCalibrationHistoryListGenericName = this.enums.IP_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.specificCalibrationList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.specificcalibrationdomain.deleteDisable = true;
        if (this.specificcalibrationdomain.accessType != "E") {
            this.specificcalibrationdomain.createNewDisable = true;
            this.specificcalibrationdomain.deleteDisable = true;
        } else {
            this.specificcalibrationdomain.createNewDisable = false;
            this.specificcalibrationdomain.deleteDisable = false;
        }
        this.specificcalibrationdomain.saveDataDisable = true;
        this.updateButtons();

        $scope.$on( 'tip:logout', () => {
            $log.info( "specificCalibrationList tip:logout" );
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
            this.specificCalibrationListGridConfig = this.listGetGridConfig();
        } else {
            $scope.$on( 'LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.specificCalibrationListGridConfig = this.listGetGridConfig();
            } );
        }

        $scope.$on( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', ( event, arg ) => {
            this.changeSelectedRow();
        } );

        this.loadListData();
    }

    loadListData () {
        this.specificCalibrationList = this.specificcalibrationdomain.criteriaGridData ? this.specificcalibrationdomain.criteriaGridData : [];
        this.pivotGridConfig = updatePivotGridConfig( this.specificCalibrationList );

        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.specificCalibrationList,
            "paginate": false
        } );

        if ( this.specificcalibrationdomain.newQueryExecuted ) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.specificcalibrationdomain.newQueryExecuted = false;
            this.specificcalibrationdomain.currentRecordIndex = 0;
        }
        if (!this.specificCalibrationList || this.specificCalibrationList.length == 0) {
            this.specificcalibrationdomain.deleteDisable = true;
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

            if ( this.specificcalibrationdomain.criteriaGridData && this.specificcalibrationdomain.criteriaGridData.length > 0 /* && this.firstLoad */ ) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( this.specificCalibrationListGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = this.specificcalibrationdomain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    this.critRowData = e.component.getSelectedRowsData( 0 )[0];
                    this.specificcalibrationdomain.setSelectedListRow( this.critRowData );
                    this.specificcalibrationdomain.toolNum = this.critRowData.toolNum;
                    this.specificcalibrationdomain.currentCritRecordIndex = this.specificcalibrationdomain.currentGridResults.indexOf( this.critRowData );
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                this.specificcalibrationdomain.setCurrentGridResults( angular.copy(this.specificcalibrationdomain.criteriaGridData) );

                this.mapSource.filter( filter ? filter : null );
                this.mapSource.sort( sortOptions ? sortOptions : null );

                this.specificcalibrationdomain.setCurrentGridResults( this.mapSource.store()._array );

                if ( filter || sortOptions ) {
                    this.mapSource.load()
                        .done( items => {
                            $log.info( 'My filtered datasource', items );
                            this.specificcalibrationdomain.setCurrentGridResults( items );
                            if ( !this.firstLoad ) {
                                this.specificcalibrationdomain.currentRecordIndex = 0;
                                this.setRecord( ( this.specificcalibrationdomain.getCurrentGridResults()[this.specificcalibrationdomain.currentRecordIndex] ), this.parentScope );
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
                    this.$state.go('app.specificcalibration.specificcalibrationdetail');
                } else {
                    this.specificcalibrationdomain.currentCritRecordIndex = this.specificcalibrationdomain.currentGridResults.indexOf( e.data );
                    this.specificcalibrationdomain.selectedListRow = this.specificcalibrationdomain.currentGridResults[this.specificcalibrationdomain.currentCritRecordIndex];
                    this.specificcalibrationdomain.toolNum = this.specificcalibrationdomain.selectedListRow.toolNum;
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
        gridConfig.stateStoring = initGridStateStoring( this, this.specificCalibrationListGridContainer, this.specificCalibrationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.specificCalibrationListGridContainer, this.specificCalibrationListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, this.specificCalibrationList );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.specificCalibrationListGridContainer );
        dataGrid.selectRows( this.specificcalibrationdomain.selectedListRow, false );
        this.scrollToSelectedListRow( this.specificcalibrationdomain.currentCritRecordIndex );
        this.updateHeaderInfo( this.specificcalibrationdomain.selectedListRow );
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( rowIndex ) {
        if ( rowIndex >= 0 ) {
            gridScrollToRow ( this.specificCalibrationListGridContainer, rowIndex );
        }
    }

    getListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.ASSET_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.SPECIFIC_CRIT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang.MEASUREMENT_REQURED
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
                "dataField": 'units2',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang.CLASSIFICATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'passFailRequired',
                "caption":   lang.PASS_OR_FAIL_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceType',
                "caption":   lang.TOLERANCE_CONTROL
            },
            {
                "alignment": 'center',
                "dataField": 'preloadQtyType',
                "caption":   lang.PRELOAD_DATA_CAPTURE_GRID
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
                "dataField": 'gdtPrimary',
                "caption":   lang.GDT
            },
            {
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang.GDT_DESC
            }
        ];
        return columns;
    }
}

export default SpecificCalibrationListController;
