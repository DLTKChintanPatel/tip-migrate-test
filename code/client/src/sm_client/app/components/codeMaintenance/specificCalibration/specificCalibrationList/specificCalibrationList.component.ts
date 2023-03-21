// LINT_TAG 8A736957AE828CF788B8E88CD32833E28CC41F40736D3D2A129B88CB3650D25B
'use strict';

import $log from 'hlog';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import lodash from "lodash";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../../common/enums-angular";
import { GridComponent, gridDoubleClick } from "../../../tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import { TipGridDataSource } from "../../../tipBasicComponents/grid/gridDataSource.util";
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import { GridDataType, SpecificCalibrationDomain } from "../specificCalibration.domain";
import { SpecificCalibrationService } from "../specificCalibration.service";
import { SpecificCalibrationCommonController } from "../specificCalibrationCommon.controller";
import { SpecificCalibrationListService } from "./specificCalibrationList.service";
import dxDataGrid from 'devextreme/ui/data_grid';


@Component({
    selector: 'specific-calibration-list',
    templateUrl: './specificCalibrationList.html',
})

export class SpecificCalibrationListComponent extends SpecificCalibrationCommonController implements OnInit, OnDestroy, AfterViewInit {
    specificCalibrationListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    specificCalibrationListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    specificCalibrationHistoryListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    specificCalibrationHistoryListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    specificCalibrationList: GridDataType[];
    gridCanEdit: boolean;
    queryButton: boolean;
    repaintGrid: boolean;
    firstLoad: boolean;
    specificCalibrationListGridConfig: TipGridConfig<GridDataType>;
    angularDataService: AngularDataService;
    gridHelper: GridHelper;
    dataSource: TipGridDataSource<GridDataType>;
    critRowData: GridDataType;

    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor ( public specificCalibrationService: SpecificCalibrationService, public specificCalibrationListService: SpecificCalibrationListService,
        public domain: SpecificCalibrationDomain, public tipSharedService: TipSharedService ) {
        super( 'specificCalibrationList', specificCalibrationService, domain, tipSharedService );
        this.angularDataService = this.tipSharedService.angularDataService;
    }
    ngOnInit(): void {
        super.onInit();

        this.specificCalibrationList = [];
        this.gridCanEdit = false;
        this.queryButton = false;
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
        this.domain.allowCopyWizardInCurrentScreen = true;

        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.specificCalibrationListGridConfig = this.listGetGridConfig();
        });

        this.subscribeToEventQueueService(this.domain, 'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
            this.changeSelectedRow();
        });
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngAfterViewInit(): void {
        this.specificCalibrationListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_LIST_GRID_CONTAINER;
        this.specificCalibrationListGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_LIST_GENERIC_NAME;
        this.specificCalibrationHistoryListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER;
        this.specificCalibrationHistoryListGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME;
        this.gridHelper = new GridHelper(this.tipSharedService.dataService, this.specificCalibrationListGridContainer, this.specificCalibrationListGenericName, this.dataGrid.getGridInstance());
        this.dataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getSelectedRowIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setSelectedRowIndex.bind(this.domain)
        );
        
        this.specificCalibrationListGridConfig = this.listGetGridConfig();
        this.updateButtons();
        this.loadListData();
    }

    loadListData () {
        this.specificCalibrationList = this.domain.criteriaGridData ? this.domain.criteriaGridData : [];
        
        this.domain.allowCopyHeader = this.domain.criteriaGridData ? true : false;

        if ( this.domain.newQueryExecuted ) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false;
            this.domain.currentRecordIndex = 0;
            this.domain.currentGridResults = lodash.cloneDeep(this.domain.criteriaGridData);
        }
        if (lodash.isEmpty(this.domain.currentGridResults/* specificCalibrationList */) || lodash.size(this.domain.currentGridResults/* specificCalibrationList */) == 0) {
            this.domain.deleteDisable = true;
        }
    }

    listGetGridConfig (): TipGridConfig<GridDataType> {
        let gridConfig: TipGridConfig<GridDataType> = GridComponent.getGridDefaultConfig(this.specificCalibrationListGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.specificCalibrationListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig['bindingOptions'] = { // TODO: check if needed or not
            'dataSource':            'results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );

            if ( lodash.size(this.domain.criteriaGridData) > 0 /* && this.firstLoad */ ) {
                this.firstLoad = false;
                this.dataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true,
                    changeRecordSelection: this.changeSelectedRow.bind(this),
                });
                this.dataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.changeSelectedRow.bind(this),
                });
                e.component.endUpdate();
                this.dataSource.storeState(e.component, this.domain.setGridState.bind(this.domain));

                // TODO: below code will be checked and and removed if not needed
                let gridData: dxDataGrid = this.dataGrid.getGridInstance();
                /* let filter = gridData.getCombinedFilter(); // TODO: no need
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null; */

                /* let lastSelectedRow: GridDataType = this.domain.getSelectedListRow();
                let keys: string[] = gridData.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( [0] );
                    this.critRowData = e.component.getSelectedRowsData()[0];
                    this.domain.setSelectedListRow( this.critRowData );
                    this.domain.toolNum = this.critRowData.toolNum;
                    this.domain.currentCritRecordIndex = this.domain.currentGridResults.indexOf( this.critRowData );
                } else if ( !lodash.isEmpty(lastSelectedRow) ) {
                    this.changeSelectedRow();
                } */

                /* this.mapSource.filter( filter ? filter : null ); // TODO: no need
                this.mapSource.sort( sortOptions ? sortOptions : null ); */

                /* if ( filter || sortOptions ) { // TODO: no need
                    this.mapSource.load()
                        .done( items => {
                            $log.info( 'My filtered datasource', items );
                            this.domain.setCurrentGridResults( items );
                            if ( !this.firstLoad ) {
                                this.domain.currentRecordIndex = 0;
                                this.setRecord( ( this.domain.getCurrentGridResults()[this.domain.currentRecordIndex] ), this.parentScope );
                                this.changeSelectedRow();
                            // } else {
                            //     this.firstLoad = false;
                            }
                        } );
                // } else {
                //     this.firstLoad = false;
                } */

                // if ( Object.keys( this.domain.getNcData() ).length == 0 ) {
                //     this.loadSelectedListRow( this.domain.selectedListRow );
                // }

                if ( this.repaintGrid ) { // grid isn't always loading showing all data
                    this.repaintGrid = false;
                    gridData.repaint();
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
                    // this.$state.go('app.specificcalibration.specificcalibrationdetail');
                    this.uiRouter.stateService.go('app.specificcalibration.specificcalibrationdetail');
                } else {
                    this.domain.currentCritRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentCritRecordIndex];
                    this.domain.toolNum = this.domain.selectedListRow.toolNum;
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.onRowRemoved = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.onRowPrepared = (e) => {
            $(e.rowElement).attr({ 'data-row-index': e.rowIndex + 1 });
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring( this.domain.getGridState() );
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid: dxDataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows( [this.domain.selectedListRow], false );
        // this.scrollToSelectedListRow( this.domain.currentCritRecordIndex );
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentCritRecordIndex, this.domain.getSelectedListRow());
        this.updateHeaderInfo( this.domain.selectedListRow );
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    /* scrollToSelectedListRow ( rowIndex ) { // TODO: no need
        if ( rowIndex >= 0 ) {
            gridScrollToRow ( this.specificCalibrationListGridContainer, rowIndex );
        }
    } */
}
