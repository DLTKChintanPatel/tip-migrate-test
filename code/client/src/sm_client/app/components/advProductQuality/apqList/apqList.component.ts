'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { ApqListService } from './apqList.svc';
import { AdvProductQualityService } from '../advProductQuality.svc';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AdvProductQualityDomain } from '../advProductQuality.domain';
import { AdvProductQualityCommonController } from '../advProductQualityCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import DataSource from 'devextreme/data/data_source';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { isNullOrEmpty, isNullOrUndefined, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { ApqListResultDTO } from 'src/sm_client/app/common/dataservice/dto/apqListResultDTO.model';
import { QueryBuilderConfig, QueryBuilderField, QueryParamsType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import lodash from 'lodash';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';

export interface ApqProcessQueryParams extends QueryRequestDTO{
    previewQuery?: boolean;
}
@Component({
    templateUrl: './apqList.html',
    // changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [QueryBuilderComponent, GridComponent],
    selector: 'apq-list',

})
export class ApqListComponent extends AdvProductQualityCommonController implements OnInit, OnDestroy, AfterViewInit{
    passedQuery: any;
    apqListGridContainer: string;
    apqListGenericName: string;

    // ✨ SIGNALS: Main data and config
    firstLoad = signal<boolean>(true);
    apqListGridData = signal<ApqListResultDTO[]>([]);
    apqListGridConfig = signal<TipGridConfig<ApqListResultDTO>>(null);
    autoload = signal<boolean>(false);

    // Regular properties
    apqMapSource: DataSource;
    filter: any;
    sortOptions: any;
    addCol: {[key: string]: QueryBuilderField;}
    queryArg: QueryBuilderConfig;
    qfQuery: ApqProcessQueryParams;
    apqListGridHelper: GridHelper;
    lastRowCLickedId: number;
    clickTimer: any;
    pageSize: number;

    // ✨ NEW: viewChild() signal
    apqListGrid = viewChild.required<GridComponent>(GridComponent);
    constructor ( private apqListService: ApqListService, public angularDataService: AngularDataService, public navigationService: NavigationService,
        public domain: AdvProductQualityDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public advProductQualityService: AdvProductQualityService, public router: Router,
        private featureFlagService: FeatureFlagService) {
        super( 'apqList', angularDataService, navigationService, domain, tipSharedService, notificationService, advProductQualityService, router);
      
        this.apqListService = apqListService;
        this.apqListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ADV_PRODUCT_QUALITY_LIST_GRID_CONTAINER;
        this.apqListGenericName = GRID_CONTAINERS_GENERIC_NAMES.ADV_PRODUCT_QUALITY_LIST_GRID_GENERIC_NAME;
        this.firstLoad.set(true);
        this.apqListGridData.set([]);
        this.apqMapSource = null;
        this.filter = null;
        this.sortOptions = null;
        this.domain.setProcessEnabled( false );
        this.pageSize = 6;

        this.autoload.set(((this.domain.currentGridResults() && this.domain.currentGridResults().length > 0) || this.passedQuery) ? false : true);

        // TODO: Fix hlog usage - $log.info("autoload: ", this.autoload);

        if (!this.domain.addCol) {
            this.domain.addCol = {};
            this.domain.addCol.showTaskPlanningDetail = {
                "display": true,
                "label":   'SHOW_TASK_PLANNING_DETAIL',
                "val":     this.domain.showTaskPlanningDetail
            };
            if (this.featureFlagService.isEnabled(FeatureFlagKeys.QUERYBUILDER_INCLUDE_INACTIVE_TYPES)) {
                this.domain.addCol.activeNullOption = {
                    "display": false,
                    "label":   'ACTIVE',
                    "val":     null
                };
            }
        }
        this.addCol = this.domain.addCol;

        this.queryArg = {
            "queryType":    'APQ',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     this.autoload(),
            "addCol":       this.addCol
        };

        this.domain.currentTab = this.name;
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "APQ_RECORD_CHANGED", () => {
            this.changeSelectedRow(false);
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.refreshData();
        });

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, "BUSINESS_UNIT_CHANGED", () => {
            this.handleBusinessUnitChanged();
        });

        if(this.domain.isRecordRefreshing()) {
            this.refreshData();
        }

        if (this.tipSharedService.navigationService.getCurrentParams().data) {
            this.passedQuery = this.tipSharedService.navigationService.getCurrentParams().data.params;
            // TODO: Fix hlog usage - $log.info("passedQuery: ", this.passedQuery);
            this.domain.showTaskPlanningDetail.set(this.passedQuery.taskPlanQuery ? true : false);

        }

        if (this.passedQuery) {
            this.loadApqList(this.passedQuery);
            this.passedQuery = null;
        } else if ( this.domain.currentGridResults() && this.domain.currentGridResults().length > 0 && this.isCurrentBusinessUnit()) {
            this.qfQuery = this.domain.qfQuery;
            this.apqListGridData.set(this.domain.originalApqGridData());
            this.apqMapSource = new DataSource( {
                "store":    this.apqListGridData(),
                "paginate": false,
                "pageSize": this.pageSize
            } );
            setTimeout(() => {
                this.buildAdditionalGridColumns();
            }, 0);
            this.domain.currentGridResults.set(lodash.cloneDeep(this.domain.originalApqGridData()));
        } else {
            this.refreshData();
        }

        // if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0 && this.domain.selectedApqListRow ) {
        //     this.setCurrentRecord( this.domain.selectedApqListRow );
        // }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    handleBusinessUnitChanged(): void {
        // Clear local APQ list data when business unit changes
        this.apqListGridData.set([]);
        this.apqMapSource = null;
        this.filter = null;
        this.sortOptions = null;
        this.firstLoad.set(true);
        this.qfQuery = null;

        // Also clear the grid's data source if it exists
        if (this.apqListGrid) {
            const gridInstance = this.apqListGrid().getGridInstance();
            if (gridInstance) {
                gridInstance.option('dataSource', []);
                gridInstance.clearSelection();
                gridInstance.refresh();
            }
        }

        // The main component already clears domain data, so we just need to clear local data
        // and let the component reinitialize with fresh data for the new business unit
    }

    private isCurrentBusinessUnit(): boolean {
        // Check if any existing data belongs to the current business unit
        if (!this.domain.originalApqGridData() || this.domain.originalApqGridData().length === 0) {
            return true; // No data to validate
        }

        const currentBU = this.userData.businessUnit;
        // Check if all records in the grid are from the current business unit
        return this.domain.originalApqGridData().every(record => record.businessUnit === currentBU);
    }

    ngAfterViewInit(): void {
        this.apqListGridHelper = new GridHelper(this.angularDataService, this.apqListGridContainer, this.apqListGenericName, this.apqListGrid().getGridInstance());
        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.apqListGridConfig.set(this.getListGridConfig());
            } );
        } else {
            this.apqListGridConfig.set(this.getListGridConfig());
        }
    }

    getListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.apqListGridContainer, true);
        gridConfig.columns = this.apqListService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.selection = {
            "mode": 'multiple'
        };

        gridConfig.paging = {
            "pageSize": this.pageSize
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady( e );
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            let dataGrid = e.component;
            if (this.domain.currentGridResults() && this.domain.currentGridResults().length > 0 && this.firstLoad()) {
                this.firstLoad.set(false);
                dataGrid.option("paging.pageIndex", 0);
                let lastSelectedRow = this.domain.selectedApqListRow();
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes([0]);
                    if (e.component.getSelectedRowsData()[0]) {
                        this.setCurrentRecord(this.domain.currentGridResults()[0]);
                    }
                } else if (lastSelectedRow) {
                    this.setCurrentRecord(lastSelectedRow);
                }
            }

            if (this.apqListGridData() && this.apqListGridData().length > 0) {
                let newFilter = dataGrid.getCombinedFilter();
                let newSortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                if (JSON.stringify(newFilter) !== JSON.stringify(this.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(this.sortOptions)) {
                    this.sortOptions = newSortOptions;
                    this.filter = newFilter;
                    if (this.apqMapSource) {
                        this.apqMapSource.filter(this.filter ? this.filter : null);
                        this.apqMapSource.sort(this.sortOptions ? this.sortOptions : null);
                        this.domain.currentGridResults.set(this.apqMapSource.store() ? (this.apqMapSource.store() as any)._array.slice() : []);
                        if (newFilter || newSortOptions) {
                            this.apqMapSource.load()
                                .then((items) => {
                                    // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                                    this.domain.currentGridResults.set(items);
                                    if (this.domain.selectedApqListRow()) {
                                        this.domain.currentApqRecordIndex.set(this.domain.currentGridResults().indexOf(this.domain.selectedApqListRow()));
                                        this.changeSelectedRow(false);
                                    }
                                });
                        }
                    }
                }
            } else {
                this.setCurrentRecord({});
            }
        };

        gridConfig.onSelectionChanged = ( e ) => {
            this.domain.allSelectedApqListRows.set(e.selectedRowsData);
        };

        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                // Double Click
                if (( this.clickTimer && this.lastRowCLickedId === e.rowIndex )) {
                    // TODO: Fix hlog usage - $log.info("rowIndex: ", e.rowIndex);
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    this.getDataAndGo(e.data);
                } else {
                    this.lastRowCLickedId = e.rowIndex;
                    // TODO: Fix hlog usage - $log.info("lastRowCLickedId: ", this.lastRowCLickedId);
                    this.clickTimer = setTimeout( () => {
                        //single click
                        // TODO: Fix hlog usage - $log.info("single");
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
        gridConfig.stateStoring = this.apqListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.apqListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push({
            "location": "after",
            "widget":   "dxButton",
            "options":  {
                "hint":    this.lang().REFRESH,
                "icon":    "refresh",
                "onClick": () => {
                    this.refreshData();
                }
            }
        });
        return gridConfig;
    }

    getDataAndGo(source) {
        super.getApqData( source ).then( data => {
            // TODO: Fix hlog usage - $log.info( 'Received Selected Row Data: ', data );
            if ( data.message ) {
                this.showWarningMessage(data.message);
            } else if ( data ) {
                this.domain.currentApqRecordIndex.set(this.domain.currentGridResults().findIndex(item => item.apqsn == source.apqsn && item.businessUnit == source.businessUnit));
                this.domain.selectedApqListRow.set(this.domain.currentGridResults()[this.domain.currentApqRecordIndex()]);
                this.setApqDataInScreen(data);
                if(!this.domain.isRecordRefreshing()) {
                    this.navigateToIdentification();
                }
                this.domain.isRecordRefreshing.set(false);
            }
        } );
    }

    loadApqList (params: ApqProcessQueryParams) {
        this.domain.currentApqRecordIndex.set(0);
        this.domain.query = params;
        params.showTaskPlanningDetail = this.queryArg.addCol["showTaskPlanningDetail"].val();
        this.domain.showTaskPlanningDetail.set(params.showTaskPlanningDetail);
        this.domain.query.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        this.tipSharedService.angularDataService.queryApqList( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'loadApqList Received: ', data );
                if ( data.body.message && !this.isMessageTypeInfo(data.body.message, data.body.messageType)) {
                    this.showWarningMessage(data.body.message);
                } else {
                    // TODO: Fix hlog usage - $log.info( "loadApqList.messageType: " + data.body.messageType );
                    this.apqListGridData.set(data.body.apqResultDTOList ? data.body.apqResultDTOList : []);
                    this.buildAdditionalGridColumns();
                    this.firstLoad.set(true);
                    this.domain.originalApqGridData.set(this.apqListGridData());
                    this.apqMapSource = new DataSource( {
                        "store":    this.apqListGridData(),
                        "paginate": false,
                        "pageSize": this.pageSize
                    } );
                    this.domain.currentGridResults.set(lodash.cloneDeep(this.apqListGridData()));
                    this.domain.currentApqRecordIndex.set(0);
                    this.domain.selectedApqListRow.set(this.apqListGridData()[0]);
                    this.domain.setHeaderInfo(this.domain.selectedApqListRow());
                    if (this.apqListGridData() && this.apqListGridData().length == 1 && params.previewQuery != true) {
                        this.getDataAndGo(this.domain.selectedApqListRow());
                    }
                }
            } );
    }

    refreshData () {
        if ( this.domain.query ) {
            this.queryArg.autoLoad = false;
            let params = this.domain.query;
            this.loadApqList( params );
        }
    }

    changeSelectedRow (preserve) {
        let dataGrid = this.apqListGrid().getGridInstance();
        if (dataGrid) {
            if (this.domain.allSelectedApqListRows() && this.domain.allSelectedApqListRows().length > 1) {
                dataGrid.selectRows( this.domain.allSelectedApqListRows(), preserve );
            } else {
                dataGrid.selectRows( [this.domain.selectedApqListRow()], preserve );
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.currentApqRecordIndex());
        }
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.apqListGrid().getGridInstance();
        let addon = [];
        if (this.apqListGridData() && this.apqListGridData()[0] && this.apqListGridData()[0].additionalFields) {
            addon = this.apqListGridData()[0].additionalFields;
        }

        let columns = this.apqListService.getListGridColumns(this.lang());
        let state = dataGrid.state();

        dataGrid.beginUpdate();
        if (this.domain.showTaskPlanningDetail()) {
            this.addOrRemoveTaskPlanColumns(columns);
            columns = dataGrid.option("columns") as TipGridColumn[];
        }

        for (let i = 0; i < addon.length; i++) {
            let name = "AD-" + addon[i].displayName;
            let field = "additionalFields[" + i + "].customValue";
            let display = this.getVariMessage(addon[i].displayName);
            let column: TipGridColumn = {
                "name":      name,
                "alignment": 'center',
                "dataField": field,
                "caption":   display
            };
            if (addon[i].name.includes("DATE")) {
                column.dataType = "datetime"
            } else if (addon[i].name.includes("NUMBER")) {
                column.dataType = "number"
            } else {
                column.dataType = "string"
            }
            columns.push(column);
        }

        dataGrid.option("columns", columns as any);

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

    addOrRemoveTaskPlanColumns(columns) {
        let dataGrid = this.apqListGrid().getGridInstance();
        if (isNullOrUndefined(columns) || columns.length == 0) {
            columns = this.apqListService.getListGridColumns(this.lang());
        }
        if (this.domain.showTaskPlanningDetail()) {
            columns = columns.concat(this.apqListService.getTaskPlanColumns(this.lang()));
        }

        let state = dataGrid.state();

        dataGrid.option("columns", columns);

        dataGrid.state(state);

        dataGrid.refresh();
    }

    queryData(queryParams: QueryParamsType) {
        if (queryParams.querySource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(queryParams.params);
        }
        this.loadApqList(queryParams.params);
    }

    getDefaultContacts( apqRecord) {
        if ( apqRecord && apqRecord.apqSupplier ) {
            let params = {
                "supplier":     apqRecord.apqSupplier,
                "siteCode":     isNullOrEmpty( apqRecord.siteCode ) ? this.userData.businessUnitObj.defaultSiteCode : apqRecord.siteCode,
                "businessUnit": apqRecord.businessUnit
            };
            this.advProductQualityService.getSupplierDefaultContacts(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.defaultContacts = [];
                    if (data.contactList.length > 0) {
                        this.domain.defaultContacts[0] = data.contactList[0];
                        if (data.contactList[1]) {
                            this.domain.defaultContacts[1] = data.contactList[1];
                        }
                    }
                }
            });
        }
    }
}
