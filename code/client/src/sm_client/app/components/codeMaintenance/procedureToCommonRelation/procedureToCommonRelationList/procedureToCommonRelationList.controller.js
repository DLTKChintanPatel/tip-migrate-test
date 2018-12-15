// LINT_TAG 21E52733BF6A8A3C2974881E1C2379B56D698ECAED51D2BAD4E0419E6F56670E
'use strict';
import $log from 'hlog';
import ProcedureToCommonRelationController from '../procedureToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridScrollToRow, gridDoubleClick } from '../../../grid/grid.controller';

class ProcedureToCommonRelationListController extends ProcedureToCommonRelationController {
    constructor ( procedureToCommonRelationService, dataService, proceduretocommonrelationdomain, $state, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'procedureToCommonRelationList', dataService, proceduretocommonrelationdomain, procedureToCommonRelationService, $state, $stateParams, $q, $scope, $location, $timeout );

        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.proceduretocommonrelationdomain = proceduretocommonrelationdomain;
        this.dataService = dataService;
        this.procedureToCommonRelationService = procedureToCommonRelationService;
        this.userData = this.dataService.getUser().getUserData();
        this.scope = $scope;

        this.procedureToCommonRelationListGridContainer = this.enums.IP_COMMON_CRITERIA_LIST_GRID_CONTAINER;
        this.procedureToCommonRelationListGenericName = this.enums.IP_COMMON_CRITERIA_LIST_GENERIC_NAME;
        this.procedureToCommonRelationHistoryListGridContainer = this.enums.IP_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.procedureToCommonRelationHistoryListGenericName = this.enums.IP_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.procedureToCommonRelationList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.proceduretocommonrelationdomain.deleteDisable = true;
        if(this.proceduretocommonrelationdomain.accessType != "E"){
            this.proceduretocommonrelationdomain.createNewDisable = true;
            this.proceduretocommonrelationdomain.deleteDisable = true;
        }
        else{
            this.proceduretocommonrelationdomain.createNewDisable = false;
            this.proceduretocommonrelationdomain.deleteDisable = false;
        }
        this.proceduretocommonrelationdomain.saveDataDisable = true;
        this.updateButtons();

        $scope.$on( 'tip:logout', () => {
            $log.info( "procedureToCommonRelationList tip:logout" );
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
            this.procedureToCommonRelationListGridConfig = this.listGetGridConfig();
        } else {
            $scope.$on( 'LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.procedureToCommonRelationListGridConfig = this.listGetGridConfig();
            } );
        }

        $scope.$on( 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', ( event, arg ) => {
            this.changeSelectedRow();
        } );

        this.loadListData();
    }

    loadListData () {
        this.procedureToCommonRelationList = this.proceduretocommonrelationdomain.criteriaGridData ? this.proceduretocommonrelationdomain.criteriaGridData : [];
        this.pivotGridConfig = updatePivotGridConfig( this.procedureToCommonRelationList );

        this.mapSource = new DevExpress.data.DataSource( {
            "store":    this.procedureToCommonRelationList,
            "paginate": false
        } );

        if ( this.proceduretocommonrelationdomain.newQueryExecuted ) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.proceduretocommonrelationdomain.newQueryExecuted = false;
            this.proceduretocommonrelationdomain.currentRecordIndex = 0;
        }
        if(!this.procedureToCommonRelationList || this.procedureToCommonRelationList.length == 0){
            this.proceduretocommonrelationdomain.deleteDisable = true;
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

            if ( this.proceduretocommonrelationdomain.criteriaGridData && this.proceduretocommonrelationdomain.criteriaGridData.length > 0 /* && this.firstLoad */ ) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( this.procedureToCommonRelationListGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = this.proceduretocommonrelationdomain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    this.critRowData = e.component.getSelectedRowsData( 0 )[0];
                    this.proceduretocommonrelationdomain.setSelectedListRow( this.critRowData );
                    this.proceduretocommonrelationdomain.currentCritRecordIndex = this.proceduretocommonrelationdomain.currentGridResults.indexOf( this.critRowData );
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                this.proceduretocommonrelationdomain.setCurrentGridResults( angular.copy(this.proceduretocommonrelationdomain.criteriaGridData) );

                this.mapSource.filter( filter ? filter : null );
                this.mapSource.sort( sortOptions ? sortOptions : null );

                this.proceduretocommonrelationdomain.setCurrentGridResults( this.mapSource.store()._array );

                if ( filter || sortOptions ) {
                    this.mapSource.load()
                        .done( items => {
                            $log.info( 'My filtered datasource', items );
                            this.proceduretocommonrelationdomain.setCurrentGridResults( items );
                            if ( !this.firstLoad ) {
                                this.proceduretocommonrelationdomain.currentRecordIndex = 0;
                                this.setRecord( ( this.proceduretocommonrelationdomain.getCurrentGridResults()[this.proceduretocommonrelationdomain.currentRecordIndex] ), this.parentScope );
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
                this.$state.go('app.proceduretocommonrelation.proceduretocommonrelationdetail');
            } else {
                this.proceduretocommonrelationdomain.currentCritRecordIndex = this.proceduretocommonrelationdomain.currentGridResults.indexOf( e.data );
                this.proceduretocommonrelationdomain.selectedListRow = this.proceduretocommonrelationdomain.currentGridResults[this.proceduretocommonrelationdomain.currentCritRecordIndex];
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
        gridConfig.stateStoring = initGridStateStoring( this, this.procedureToCommonRelationListGridContainer, this.procedureToCommonRelationListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.procedureToCommonRelationListGridContainer, this.procedureToCommonRelationListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, this.vari[0], this.pivotGridConfig, this.procedureToCommonRelationList );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.procedureToCommonRelationListGridContainer );
        dataGrid.selectRows( this.proceduretocommonrelationdomain.selectedListRow, false );
        this.scrollToSelectedListRow( this.proceduretocommonrelationdomain.currentCritRecordIndex );
        this.updateHeaderInfo( this.proceduretocommonrelationdomain.selectedListRow );
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( rowIndex ) {
        if ( rowIndex >= 0 ) {
            gridScrollToRow ( this.procedureToCommonRelationListGridContainer, rowIndex );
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
                "dataField": 'bileteralTolerance',
                "caption":   lang.BILETERAL_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang.POSITIVE_TOLERANCE
            },
            {
               alignment: 'center',
               dataField: 'measurementType',
               caption: lang.ATTRIBUTE_VARIABLE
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
                "dataType":  "date",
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
                "dataType":  "date",
                "caption":   lang.DATE_COMPLETED
            },
            {
               alignment: 'center',
               dataField: 'preloadQtyType',
               caption: lang.PRELOAD_DATA_CAPTURE_GRID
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
               alignment: 'center',
               dataField: 'showMeasurementLimits',
               caption: lang.SHOW_MEASUREMENT_LIMITS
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

export default ProcedureToCommonRelationListController;
