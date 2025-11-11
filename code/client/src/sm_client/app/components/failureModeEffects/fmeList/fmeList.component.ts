'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { FailureModeEffectsCommonController } from "../failureModeEffectsCommon.controller";
import { FmeListService } from "./fmeList.service";
import { FailureModeEffectsDomain } from "../failureModeEffects.domain";
import { FailureModeEffectsService } from "../failureModeEffects.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { TipGridColumn, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import DataSource from 'devextreme/data/data_source';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { Column } from 'devextreme/ui/data_grid';
import { FmeListResultDTO } from 'src/sm_client/app/common/dataservice/dto/fmeListResultDTO.model';
import { storeState } from 'src/sm_client/app/utils/tipUtils';

@Component({
    selector: 'fme-list',
    templateUrl: './fmeList.html'
})
export class FmeListComponent extends FailureModeEffectsCommonController implements OnInit, OnDestroy, AfterViewInit {
    passedQuery: any;
    fmeListGridContainer: string;
    fmeListGenericName: string;
    fmeListgridCanEdit: boolean;
    firstLoad: boolean;
    fmeListGridData: FmeListResultDTO[];
    fmeMapSource: DataSource;
    filter: any;
    sortOptions: any;
    autoload: boolean;
    addCol:  {[key: string]: QueryBuilderField;};
    queryArg: QueryBuilderConfig;
    qfQuery: QueryBuilderQueryType;
    fmeListGridConfig: TipGridConfig<FmeListResultDTO>;
    clickTimer: any;
    lastRowCLickedId: number;
    fmeListGridHelper: GridHelper;
    shouldTriggerSelectionChange: boolean = true;
    @ViewChild(GridComponent) fmeListGridComponent: GridComponent;

    constructor(public fmeListService: FmeListService, 
            public domain: FailureModeEffectsDomain, 
            public failureModeEffectsService: FailureModeEffectsService,
            public tipSharedService: TipSharedService,
            public notificationService: NotificationService) {
        super('fmeList', failureModeEffectsService, domain, tipSharedService, notificationService);
    }

    ngOnInit(): void {
        super.onInit();

        let stateParams = this.tipSharedService.uiRouter.globals.params;
        if (stateParams.data) {
            this.passedQuery = stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }

        this.fmeListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FAILURE_MODE_EFFECTS_LIST_GRID_CONTAINER;
        this.fmeListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FAILURE_MODE_EFFECTS_LIST_GRID_GENERIC_NAME;
        this.fmeListgridCanEdit = false;
        this.firstLoad = true;
        this.fmeListGridData = [];
        this.fmeMapSource = null;
        this.filter = null;
        this.sortOptions = null;
        this.domain.setProcessEnabled( false );

        this.autoload = ((this.domain.currentGridResults && this.domain.currentGridResults.length > 0) || this.passedQuery) ? false : true;
        this.addCol = {};
        this.addCol.showLine = { "val": this.domain.showDetailed === true, "display": "SHOW_TASK_PLANNING_DETAIL" };
        this.queryArg = {
            "queryType":    'FME',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     this.autoload,
            "addCol":       this.addCol
        };

        if (this.passedQuery) {
            this.loadFmeList(this.passedQuery);
            this.passedQuery = null;
        } else if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
            this.qfQuery = this.domain.qfQuery;
            this.fmeListGridData = lodash.cloneDeep(this.domain.originalFmeGridData);
            this.fmeMapSource = new DataSource( {
                "store":    this.fmeListGridData.slice(),
                "paginate": false,
                "pageSize": 8
            } );
            setTimeout(() => {
                this.buildAdditionalGridColumns();
            }, 0);
            this.domain.currentGridResults = this.fmeListGridData;
        } else {
            this.refreshData();
        };

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            this.changeSelectedRow(true); // Pass true to show selection when returning to list tab
            this.subscribeForRecordLockNotification();
        } );

        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0 && this.domain.selectedFmeListRow ) {
            this.setCurrentRecord( this.domain.selectedFmeListRow );
        }
        this.domain.currentTab = this.name;

        
        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
           this.refreshData();
        });
        if(this.domain.isRecordRefreshing) {
            this.refreshData();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.fmeListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.fmeListGridContainer, this.fmeListGenericName, this.fmeListGridComponent.getGridInstance());
        if ( this.vari ) {
            this.fmeListGridConfig = this.getListGridConfig(this.vari);
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.angularDataService.returnLanguage();
                this.fmeListGridConfig = this.getListGridConfig(this.vari);
            } );
        }
    }

    getListGridConfig(vari) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.fmeListGridContainer, true);
        gridConfig.columns = this.fmeListService.getListGridColumns(vari[0], this);
        gridConfig.columnAutoWidth = true;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady( e );
            $log.info( 'onContentReady', e );
           
            let dataGrid = this.fmeListGridComponent.getGridInstance();
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0 && this.firstLoad) {
                this.firstLoad = false;
                dataGrid.option("paging.pageIndex", 0);
                let lastSelectedRow = this.domain.selectedFmeListRow;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    // Suppress onSelectionChanged for initial selection
                    this.shouldTriggerSelectionChange = false;
                    e.component.selectRowsByIndexes([0]);
                    if (e.component.getSelectedRowsData()[0]) {
                        this.setCurrentRecord(this.domain.currentGridResults[0]);
                    }
                } else if (lastSelectedRow) {
                    this.setCurrentRecord(lastSelectedRow);
                }

            }

            if (this.fmeListGridData && this.fmeListGridData.length > 0) {
                let newFilter = dataGrid.getCombinedFilter();
                let newSortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(this.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(this.sortOptions)) {
                    this.sortOptions = newSortOptions;
                    this.filter = newFilter;
                    if (this.fmeMapSource) {
                        this.fmeMapSource.filter(this.filter ? this.filter : null);
                        this.fmeMapSource.sort(this.sortOptions ? this.sortOptions : null);
                        this.domain.currentGridResults = this.fmeMapSource.store() ? (this.fmeMapSource.store() as any)._array.slice() : [];
                        if (newFilter || newSortOptions) {
                            this.fmeMapSource.load()
                                .then((items) => {
                                    $log.info('My filtered datasource', items);
                                    this.domain.currentGridResults = items;
                                    if (this.domain.selectedFmeListRow) {
                                        this.domain.currentFmeRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedFmeListRow);
                                        this.changeSelectedRow(false);
                                    }
                                });
                        }
                    }
                }
            }
          
           e.component.endUpdate();
           storeState(e.component, this.domain.setGridSettings.bind(this.domain));           
        };

        gridConfig.onSelectionChanged = ( e ) => {
            // Skip processing if we're programmatically updating selections
            // This matches CA/NC behavior (shouldTriggerGridSelectionChange flag)
            if (!this.shouldTriggerSelectionChange) {
                this.shouldTriggerSelectionChange = true;
                return;
            }

            // Skip processing if a row click is in progress to prevent race conditions
            if (this.clickTimer) {
                return;
            }

            let previousSelectedRows = this.domain.allSelectedFmeListRows || [];
            this.domain.allSelectedFmeListRows = e.selectedRowsData;

            // Find the newly selected row by comparing current selection with previous selection
            // This allows us to load the "last clicked" row's details when multiple rows are selected
            if (e.selectedRowsData && e.selectedRowsData.length > 0) {
                let newlySelectedRow = null;

                // If selection increased, find the newly added row
                if (e.selectedRowsData.length > previousSelectedRows.length) {
                    newlySelectedRow = e.selectedRowsData.find(row =>
                        !previousSelectedRows.some(prevRow =>
                            prevRow.fmesn === row.fmesn && prevRow.businessUnit === row.businessUnit
                        )
                    );
                } else if (e.selectedRowsData.length === 1) {
                    // If only one row is selected, use it
                    newlySelectedRow = e.selectedRowsData[0];
                }

                // Load the newly selected row's details if it's different from currently loaded record
                if (newlySelectedRow && this.domain.selectedFmeListRow !== newlySelectedRow) {
                    this.setCurrentRecord(newlySelectedRow);
                    if (this.userData.restrictSupplier) {
                        this.getDefaultContacts(newlySelectedRow);
                    }
                }
            }
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                // Update grid selection immediately to match CA/NC behavior
                // This clears previous selections and selects only the clicked row
                let dataGrid = this.fmeListGridComponent.getGridInstance();
                if (dataGrid) {
                    // Suppress onSelectionChanged processing for this programmatic update
                    this.shouldTriggerSelectionChange = false;
                    dataGrid.selectRows([e.data], false);
                }
                // Update domain array to match grid selection
                this.domain.allSelectedFmeListRows = [e.data];

                // Double Click
                if (( this.clickTimer && this.lastRowCLickedId === e.rowIndex )) {
                    $log.info("rowIndex: ", e.rowIndex);
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    this.getDataAndGo(e.data);
                } else {
                    this.lastRowCLickedId = e.rowIndex;
                    $log.info("lastRowCLickedId: ", this.lastRowCLickedId);
                    this.clickTimer = setTimeout(() => {
                        //single click
                        $log.info("single");
                        if (e.data) {
                            this.setCurrentRecord(e.data);
                            if (this.userData.restrictSupplier) {
                                this.getDefaultContacts(e.data);
                            }
                        }
                    }, 400);
                }
                this.lastRowCLickedId = e.rowIndex;
            }
        };


        gridConfig.stateStoring = this.fmeListGridHelper.initGridStateStoring(this.domain.getGridSettings());
        gridConfig.toolbar = this.fmeListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        
        return gridConfig;
    }

    getDataAndGo(source: FmeListResultDTO) {
        this.getFmeData( source ).subscribe( data => {
            $log.info( 'Received Selected Row Data: ', data );
            if ( data.message ) {
                this.showWarningMessage(data.message);
            } else if ( data ) {
                this.domain.currentFmeRecordIndex = this.domain.currentGridResults.findIndex(item => item.fmesn == source.fmesn && item.businessUnit == source.businessUnit);
                this.domain.selectedFmeListRow = this.domain.currentGridResults[this.domain.currentFmeRecordIndex];
                // Update originalCurrentSelectedRow so cancel returns to the correct record
                // This is needed because double-click cancels the single-click timeout
                // which would have called setCurrentRecord and updated this
                this.setOriginalCurrentFmeRecord();
                if(!this.domain.isRecordRefreshing) {
                    this.navigateToIdentification();
                }
                this.domain.isRecordRefreshing = false;
            }
        } );
    }

    queryData(queryParams: QueryParamsType) {
        if (queryParams.querySource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(queryParams.params);
        }
        this.loadFmeList(queryParams.params)
    }

    loadFmeList (params: QueryBuilderQueryType) {
        this.domain.currentFmeRecordIndex = 0;
        this.domain.query = params;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        this.fmeListService.queryFmeList( params )
            .subscribe( data => {
                $log.info( 'loadFmeList Received: ', data );
                if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                    this.showWarningMessage(data.message);
                } else {
                    $log.info( "loadFmeList.messageType: " + data.messageType );
                    this.fmeListGridData = data.fmeResultDTOList ? data.fmeResultDTOList : [];
                    this.buildAdditionalGridColumns();
                    this.firstLoad = true;
                    this.domain.originalFmeGridData = this.fmeListGridData;
                    this.fmeMapSource = new DataSource( {
                        "store":    this.fmeListGridData,
                        "paginate": false,
                        "pageSize": 8
                    } );
                    this.domain.currentGridResults = this.fmeListGridData;
                    this.domain.currentFmeRecordIndex = 0;
                    this.domain.selectedFmeListRow = this.fmeListGridData[0];
                    this.domain.setHeaderInfo(this.domain.selectedFmeListRow);
                    this.updateColumns(params.showLine, this.vari);
                    if (this.fmeListGridData && this.fmeListGridData.length == 1 && params.previewQuery != true) {
                        this.getDataAndGo(this.domain.selectedFmeListRow);
                    }
                }
            } );
    }

    updateColumns(showDetailed: boolean, vari) {
        this.domain.showDetailed = showDetailed;
        let dataGrid = this.fmeListGridComponent.getGridInstance();
        dataGrid.beginUpdate();
        let detailedColumns = this.fmeListService.getDetailedPartListGridColumns(vari[0], this);
        detailedColumns.forEach((col) => {
            dataGrid.columnOption(col['dataField'], "visible", showDetailed);
        })
        dataGrid.endUpdate();
        dataGrid.state(this.domain.getGridSettings());
    }

    refreshData () {
        if ( this.domain.query ) {
            this.queryArg.autoLoad = false;
            var params = this.domain.query;
            this.loadFmeList( params );
        }
    }

    changeSelectedRow(shouldUpdateDatagrid: boolean = false) {
        let dataGrid = this.fmeListGridComponent.getGridInstance();
        if (dataGrid && shouldUpdateDatagrid) {
            if (dataGrid.pageSize() != 8) {
                dataGrid.pageSize(8);
            }
            this.shouldTriggerSelectionChange = false;
            if (this.domain.allSelectedFmeListRows && this.domain.allSelectedFmeListRows.length > 1) {
                dataGrid.selectRows( this.domain.allSelectedFmeListRows, false );
            } else {
                dataGrid.selectRows( [this.domain.selectedFmeListRow], false );
            }
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentFmeRecordIndex, this.domain.selectedFmeListRow);
        }
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.fmeListGridComponent.getGridInstance();
        let columns: TipGridColumn[] = this.fmeListService.getListGridColumns(this.vari[0], this);
        GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.fmeListGridData, columns, []);
    }

    getRpnColor(row, rpn) {
        if (row && row.riskPriorityExtrThres && row.riskPriorityHighThres
                && row.riskPriorityMedThres
                && row.riskPriorityExtrColor && row.riskPriorityHighColor
                && row.riskPriorityMedColor && row.riskPriorityLowColor) {
            if (rpn >= row.riskPriorityExtrThres) {
                return row.riskPriorityExtrColor;
            } else if (rpn >= row.riskPriorityHighThres && rpn < row.riskPriorityExtrThres) {
                return row.riskPriorityHighColor;
            } else if (rpn >= row.riskPriorityMedThres && rpn < row.riskPriorityHighThres) {
                return row.riskPriorityMedColor;
            } else if (rpn < row.riskPriorityMedThres) {
                return row.riskPriorityLowColor;
            } else {
                return '#00ff00';
            }
        } else {
            return '#00ff00';
        }
    }

    setBackgroundColorForScheduleStatus(scheduleStatus: string) {
        switch (scheduleStatus) {
            case 'Green':
                return 'tip-green-background fme-schedule-status';
            case 'Yellow':
                return 'tip-yellow-background fme-schedule-status';
            case 'Red':
                return 'tip-red-background-dropdown fme-schedule-status';
            default:
                return 'fme-schedule-status';
        }
    }
}