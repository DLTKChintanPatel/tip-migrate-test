'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { FailureModeEffectsCommonController } from "../failureModeEffectsCommon.controller";
import { FmeListService } from "./fmeList.service";
import { FailureModeEffectsDomain } from "../failureModeEffects.domain";
import { FailureModeEffectsService } from "../failureModeEffects.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.svc";
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import DataSource from 'devextreme/data/data_source';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { Column } from 'devextreme/ui/data_grid';
import { FmeListResultDTO } from 'src/sm_client/app/common/dataservice/dto/fmeListResultDTO.model';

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
    fmeListGridConfig: TipGridConfig<FmeListResultDTO>;
    clickTimer: any;
    lastRowCLickedId: number;
    fmeListGridHelper: GridHelper;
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

        this.fmeListGridContainer = this.enums.FAILURE_MODE_EFFECTS_LIST_GRID_CONTAINER;
        this.fmeListGenericName = this.enums.FAILURE_MODE_EFFECTS_LIST_GRID_GENERIC_NAME;
        this.fmeListgridCanEdit = false;
        this.firstLoad = true;
        this.fmeListGridData = [];
        this.fmeMapSource = null;
        this.filter = null;
        this.sortOptions = null;
        this.domain.setProcessEnabled( false );

        this.autoload = ((this.domain.currentGridResults && this.domain.currentGridResults.length > 0) || this.passedQuery) ? false : true;
        this.addCol = {};
        this.addCol.showLine = { "val": this.domain.showDetailed === true, "display": "SHOW_LINE_DET" };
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
            this.fmeListGridData = lodash.cloneDeep(this.domain.originalFmeGridData);
            this.fmeMapSource = new DataSource( {
                "store":    this.fmeListGridData.slice(),
                "paginate": false,
                "pageSize": 8
            } );
            setTimeout(() => {
                this.buildAdditionalGridColumns(this);
            }, 0);
            this.domain.currentGridResults = this.fmeListGridData;
        } else {
            this.refreshData();
        };

        this.subscribeToEventQueueService(this.domain, this.BROADCAST_MESSAGES.FME_RECORD_CHANGED, () => {
            this.changeSelectedRow(false);
            this.subscribeForRecordLockNotification();
        } );

        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0 && this.domain.selectedFmeListRow ) {
            this.setCurrentRecord( this.domain.selectedFmeListRow );
        }
        this.domain.currentTab = this.name;

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.fmeListGridHelper = new GridHelper(this.tipSharedService.dataService, this.fmeListGridContainer, this.fmeListGenericName, this.fmeListGridComponent.getGridInstance());
        if ( this.vari ) {
            this.fmeListGridConfig = this.getListGridConfig(this.vari);
        } else {
            this.tipSharedService.rootScope.$on( 'LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.dataService.returnLanguage();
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
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results'
        // };

        // gridConfig.paging = {
        //     "enabled":  false,
        //     "pageSize": 8
        // };
        // gridConfig.scrolling.columnRenderingMode = 'virtual';
        // gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
            $log.info( 'onContentReady', e );
            let dataGrid = this.fmeListGridComponent.getGridInstance();
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0 && this.firstLoad) {
                this.firstLoad = false;
                dataGrid.option("paging.pageIndex", 0);
                let lastSelectedRow = this.domain.selectedFmeListRow;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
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
                                .then(function (items) {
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
        };

        gridConfig.onSelectionChanged = ( e ) => {
            this.domain.allSelectedFmeListRows = e.selectedRowsData;
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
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

        gridConfig.stateStoring = this.fmeListGridHelper.initGridStateStoring();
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
                this.domain.currentFmeRecordIndex = this.domain.currentGridResults.indexOf( source );
                this.domain.selectedFmeListRow = this.domain.currentGridResults[this.domain.currentFmeRecordIndex];
                this.setFmeDataInScreen(data);
                this.navigateToIdentification();
            }
        } );
    }

    queryData(queryParams: QueryParamsType) {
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
                    this.buildAdditionalGridColumns(this);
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
        let summaryColumns = this.fmeListService.getSummaryPartListGridColumns(vari[0], this);
        let detailedColumns = this.fmeListService.getDetailedPartListGridColumns(vari[0], this);
        let allColumns = summaryColumns.slice();
        if (showDetailed) {
            allColumns.splice(allColumns.length, 0, ...detailedColumns);
        }
        dataGrid.option('columns', allColumns as Column[]);
        dataGrid.endUpdate();
    }

    refreshData () {
        if ( this.domain.query ) {
            this.queryArg.autoLoad = false;
            var params = this.domain.query;
            this.loadFmeList( params );
        }
    }

    changeSelectedRow(preserve: boolean) {
        let dataGrid = this.fmeListGridComponent.getGridInstance();
        if (dataGrid) {
            if (dataGrid.pageSize() != 8) {
                dataGrid.pageSize(8);
            }
            if (this.domain.allSelectedFmeListRows && this.domain.allSelectedFmeListRows.length > 1) {
                dataGrid.selectRows( this.domain.allSelectedFmeListRows, preserve );
            } else {
                dataGrid.selectRows( [this.domain.selectedFmeListRow], preserve );
            }
            //TODO: 
            // this.scrollToSelectedListRow(dataGrid, this.domain.currentFmeRecordIndex);
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentFmeRecordIndex, this.domain.selectedFmeListRow);
        }
    }

    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            dataGrid.pageIndex(pageIndex);
        }
    }

    buildAdditionalGridColumns(self) {
        let dataGrid = self.fmeListGridComponent.getGridInstance();
        let addon = [];
        if (self.fmeListGridData && self.fmeListGridData[0] && self.fmeListGridData[0].additionalFields) {
            addon = self.fmeListGridData[0].additionalFields;
        }

        let columns = self.fmeListService.getListGridColumns(this.vari[0], this);
        let state = dataGrid.state();

        dataGrid.beginUpdate();

        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";
            let display = self.getVariMessage(addon[i].displayName);
            let type = "string";
            if (addon[i].name.includes("DATE")) {
                type = "datetime";
            } else if (addon[i].name.includes("NUMBER")) {
                type = "number";
            }
            let column = {
                "name":      name,
                "alignment": 'center',
                "dataField": field,
                "dataType":  type,
                "caption":   display
            };
            columns.push(column);
        }

        dataGrid.option("columns", columns);

        dataGrid.state(state);

        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";

            let colopt = dataGrid.columnOption(name);
            if (colopt) {
                let index = colopt.index;
                dataGrid.columnOption(index, 'dataField', field);
            }
        }
        dataGrid.endUpdate();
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