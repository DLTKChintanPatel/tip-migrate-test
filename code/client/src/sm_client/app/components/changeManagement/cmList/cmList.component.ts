import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import DataSource from "devextreme/data/data_source";
import * as lodash from 'lodash';
import { CmListResultDTO } from "src/sm_client/app/common/dataservice/dto/cmListResultDTO.model";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { QueryBuilderConfig, QueryBuilderField, QueryParamsType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { ChangeManagementService } from "../changeManagement.svc";
import { ChangemanagementCommonController } from "../changeManagementCommon.controller";
import { CmListService } from "./cmList.svc";
import { TipPivotGridComponent } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
import { TipPivotGridConfig } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types";
import { TipPivotGridHelper } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { ChangeManagementDomain } from "../changeManagement.domain";
import { storeState } from "src/sm_client/app/utils/tipUtils";
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { CommonModule } from '@angular/common';

export interface CmProcessQueryParams extends QueryRequestDTO {
    previewQuery?: boolean;
}
@Component({
    templateUrl: './cmList.html',
    standalone: true,
    imports: [
        CommonModule,
        TipPivotGridComponent,
        QueryBuilderComponent,
        GridComponent
    ],
    selector: 'cm-list'
})
export class CmListComponent extends ChangemanagementCommonController implements OnInit, OnDestroy, AfterViewInit {
    queryArg: QueryBuilderConfig;
    autoload: boolean;
    addCol: {[key: string]: QueryBuilderField;};
    qfQuery: CmProcessQueryParams;
    cmListGridContainer: string;
    cmListGenericName: string;
    cmListGridConfig: TipGridConfig<CmListResultDTO>;
    cmListGridHelper: GridHelper;
    firstLoad: boolean;
    @ViewChild('cmListGrid') cmListGrid: GridComponent;
    cmMapSource: DataSource;
    filter: any;
    sortOptions: any;
    lastRowCLickedId: number;
    clickTimer: any;
    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    loadPivotGrid: boolean;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    passedQuery: any;
    
    constructor( public domain: ChangeManagementDomain, public tipSharedService: TipSharedService, public cmListService: CmListService,
        public notificationService: NotificationService, public changeManagementService: ChangeManagementService, router: Router) {
        super('cmList', domain, tipSharedService, notificationService, changeManagementService, router);
        this.autoload = ((this.domain.currentGridResults && this.domain.currentGridResults.length > 0) || this.passedQuery) ? false : true;
        this.addCol = {
            "showDetail": {
                    "display": true,
                    "label":   'SHOW_TASK_PLANNING_DETAIL',
                    "val":     this.domain.showDetail
                }
            };
        this.queryArg = {
            "queryType":    'CM',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     this.autoload,
            "addCol":       this.addCol
        };
        this.firstLoad = true;
        this.cmMapSource = null;
        this.filter = null;
        this.sortOptions = null;
        this.pivotGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_LIST_PIVOT_GENERIC_NAME;
        this.cmListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CHANGE_MANAGEMENT_LIST_GRID_CONTAINER;
        this.cmListGenericName = GRID_CONTAINERS_GENERIC_NAMES.CHANGE_MANAGEMENT_LIST_GRID_GENERIC_NAME;
        
    }
    
    ngOnInit(): void {
        super.onInit();
        if (this.tipSharedService.navigationService.getCurrentParams().data) {
            this.passedQuery = this.tipSharedService.navigationService.getCurrentParams().data.params;
            // TODO: Fix hlog usage - $log.info("passedQuery: ", this.passedQuery);
        }
        this.subscribeToEventQueueService(this.domain, "CM_RECORD_CHANGED", () => {
            this.changeSelectedRow(false);
        });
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
        this.cmListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.cmListGridContainer, this.cmListGenericName, this.cmListGrid.getGridInstance());
        if (this.vari) {
            this.cmListGridConfig = this.getListGridConfig(this.vari);
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.angularDataService.returnLanguage();
                this.cmListGridConfig = this.getListGridConfig(this.vari);
            });
        }
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        if (this.passedQuery) {
            this.loadCmList(this.passedQuery);
            this.passedQuery = null;
        } else if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
            this.qfQuery = this.domain.qfQuery;
            this.createMapSource();
            setTimeout(() => {
                this.buildAdditionalGridColumns();
                this.addOrRemoveDetailColumns(this);
            }, 0);
        } else {
            this.refreshData();
        }
    }

    queryData(queryParams: QueryParamsType) {
        if (queryParams.querySource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(queryParams.params);
        }
        this.loadCmList(queryParams.params);
    }

    createMapSource() {
        this.cmMapSource = new DataSource( {
            "store":    this.domain.originalCmGridData,
            "paginate": false,
            "pageSize": 8
        } );
    }
 
    getListGridConfig(vari): TipGridConfig<CmListResultDTO> {
        let self: CmListComponent = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.cmListGridContainer, true);
        gridConfig.columns = this.cmListService.getListGridColumns(vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = e.component;
            if (self.domain.originalCmGridData.length > 0) {
                let selectedKeys = e.component.getSelectedRowKeys();
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (selectedKeys.length == 0 && self.domain.selectedCmListRow == null) {
                        self.domain.selectedCmListRow = self.domain.currentGridResults[0];
                    }
                    self.domain.currentCmRecordIndex = self.domain.currentGridResults.findIndex(row => {
                        return (
                            row.cmsn == self.domain.selectedCmListRow.cmsn &&
                            row.businessUnit == self.domain.selectedCmListRow.businessUnit
                        );
                    });
                    if (self.domain.currentCmRecordIndex >= 0) {
                        self.setCurrentRecord(self.domain.selectedCmListRow);
                    }
                } else if (selectedKeys.length == 0) {
                    if (self.domain.selectedCmListRow) {
                        self.domain.currentCmRecordIndex = self.domain.currentGridResults.findIndex(row => {
                            return (
                                row.cmsn == self.domain.selectedCmListRow.cmsn &&
                                row.businessUnit == self.domain.selectedCmListRow.businessUnit
                            );
                        });
                    }
                    self.domain.currentCmRecordIndex = self.domain.currentCmRecordIndex >= 0 ? self.domain.currentCmRecordIndex : 0;
                    self.domain.selectedCmListRow = self.domain.currentGridResults[self.domain.currentCmRecordIndex];
                    self.setCurrentRecord(self.domain.selectedCmListRow);
                }

                if (this.domain.originalCmGridData && this.domain.originalCmGridData.length > 0) {
                    let newFilter = dataGrid.getCombinedFilter();
                    let newSortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                    if (JSON.stringify(newFilter) !== JSON.stringify(this.filter) || JSON.stringify(newSortOptions) !== JSON.stringify(this.sortOptions)) {
                        this.sortOptions = newSortOptions;
                        this.filter = newFilter;
                        if (this.cmMapSource) {
                            this.cmMapSource.filter(this.filter ? this.filter : null);
                            this.cmMapSource.sort(this.sortOptions ? this.sortOptions : null);
                            this.domain.currentGridResults = this.cmMapSource.store() ? (this.cmMapSource.store() as any)._array.slice() : [];
                            if (newFilter || newSortOptions) {
                                this.cmMapSource.load()
                                    .then((items) => {
                                        // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                                        this.domain.currentGridResults = items;
                                        if (this.domain.selectedCmListRow) {
                                            this.domain.currentCmRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedCmListRow);
                                            self.changeSelectedRow(false);
                                        }
                                    });
                            }
                        }
                    }
                } else {
                
                }   
            }
            storeState(e.component, this.domain.setGridSettings.bind(this.domain));
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.domain.allSelectedCmListRows = e.selectedRowsData;
                self.domain.selectedCmListRow = e.selectedRowsData[0];
                self.domain.currentCmRecordIndex = self.domain.currentGridResults.findIndex(row => row.cmsn == e.selectedRowsData[0].cmsn && row.businessUnit == e.selectedRowsData[0].businessUnit);
            } else {
                self.clearGridSelection();
            }
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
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
        gridConfig.stateStoring = this.cmListGridHelper.initGridStateStoring(this.domain.getGridSettings());
        gridConfig.toolbar = this.cmListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));
       
        return gridConfig;
    }

    changeSelectedRow(preserve) {
        let dataGrid = this.cmListGrid.getGridInstance();
        if (dataGrid) {
            if (this.domain.allSelectedCmListRows && this.domain.allSelectedCmListRows.length > 1) {
                dataGrid.selectRows(this.domain.allSelectedCmListRows, preserve);
            } else {
                dataGrid.selectRows([this.domain.selectedCmListRow], preserve);
            }
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentCmRecordIndex, this.domain.selectedCmListRow);
        }
    }

    clearGridSelection(): void {
        this.domain.currentCmRecordIndex = -1;
        this.domain.selectedCmListRow = null;
        let dataGrid = this.cmListGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    clearSortAndFilter() {
        let dataGrid = this.cmListGrid.getGridInstance();
        if (dataGrid) {
            dataGrid.clearSorting();
            dataGrid.clearFilter();
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentCmRecordIndex = this.domain.currentGridResults.findIndex(row => {
            return (
                row.cmsn == this.domain.selectedCmListRow.cmsn &&
                row.businessUnit == this.domain.selectedCmListRow.businessUnit
            );
        });
        if (this.domain.currentCmRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentCmRecordIndex = 0;
                this.domain.selectedCmListRow = this.domain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.setCurrentRecord(this.domain.selectedCmListRow);
    }

    getDataAndGo(record) {
        this.getCmData(record).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('Received Selected Row Data: ', data);
            if (data.message) {
                this.showWarningMessage(data.message);
            } else if (data) {
                this.domain.currentCmRecordIndex = this.domain.currentGridResults.indexOf(record);
                if (this.domain.currentCmRecordIndex == -1) {
                    if (this.domain.currentGridResults.length > 0) {
                        this.domain.currentCmRecordIndex = 0;
                    }
                }
                this.domain.selectedCmListRow = this.domain.currentGridResults[this.domain.currentCmRecordIndex];
                this.setCmDataInScreen(data);
                if(!this.domain.isRecordRefreshing) {
                    this.navigateToIdentification();
                }
                this.domain.isRecordRefreshing = false;
            }
        });
    }

    loadCmList(params) {
        this.domain.currentCmRecordIndex = 0;
        this.domain.query = params;
        params.showDetail = this.queryArg.addCol.showDetail.val;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        this.cmListService.queryCmList(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('loadCmList Received: ', data);
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.showWarningMessage(data.message);
            } else {
                this.pivotGridConfig = {};
                this.loadPivotGrid = false;
                this.clearGridSelection();
                this.clearSortAndFilter();
                let datagrid = this.cmListGrid.getGridInstance();
                datagrid.beginUpdate();

                // TODO: Fix hlog usage - $log.info("loadCmList.messageType: " + data.messageType);
                this.domain.originalCmGridData = data.cmResultDTOList ? data.cmResultDTOList : [];
                this.updateDateGridColumnsToMapSource();
                this.domain.currentGridResults = lodash.cloneDeep(this.domain.originalCmGridData);
                this.updatePivotDataSource();
                this.createMapSource();

                this.domain.setHeaderInfo(this.domain.selectedCmListRow);

                if (this.domain.originalCmGridData.length == 1 && params.previewQuery != true) {
                    this.domain.currentGridResults = lodash.cloneDeep(this.domain.originalCmGridData);
                    this.domain.currentCmRecordIndex = 0;
                    this.domain.selectedCmListRow = this.domain.originalCmGridData[0];
                    this.getDataAndGo(this.domain.selectedCmListRow);
                }
                datagrid.endUpdate();
                datagrid.state(this.domain.getGridSettings());
                setTimeout(() => {
                    this.loadPivotGrid = true;
                    this.setPivotGridConfig();
                }, 100);
            }
            if (params.showDetail != this.domain.showDetail) {
                this.domain.showDetail = params.showDetail;
                this.addOrRemoveDetailColumns(this);
            }
        });
    }

    updatePivotDataSource() {
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.domain.originalCmGridData,
            this.buildAdditionalGridColumns());
    }

    refreshData() {
        if (this.domain.query) {
            this.queryArg.autoLoad = false;
            let params = this.domain.query;
            this.loadCmList(params);
        }
    }

    setPivotGridConfig(): void {
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.cmListGrid.getGridInstance();
        let columns = this.cmListService.getListGridColumns(this.vari[0]);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.originalCmGridData, columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

    updateDateGridColumnsToMapSource(): void {
        var datagrid = this.cmListGrid.getGridInstance();
        var columnCount = datagrid.columnCount();
        var dateFields = [];

        for (var i = 0; i < columnCount; i++) {
            var column = datagrid.columnOption(i);
            if (column.dataType && (column.dataType == 'datetime' || column.dataType == 'date')) {
                dateFields.push(column.dataField);
            }
        }

        for (var j = 0; j < this.domain.originalCmGridData.length; j++) {
            for (var k = 0; k < dateFields.length; k++) {
                if (this.domain.originalCmGridData[j][dateFields[k]]) {
                    this.domain.originalCmGridData[j][dateFields[k]] = new Date(this.domain.originalCmGridData[j][dateFields[k]]);
                }
            }
        }
    }

    addOrRemoveDetailColumns(self): void {
        let dataGrid = this.cmListGrid.getGridInstance();
        let columns = self.cmListService.getListGridColumns(self.vari[0]);
        if (this.domain.showDetail) {
            columns = columns.concat(self.cmListService.getDetailColumns(self.vari[0]));
        }

        let state = dataGrid.state();
        dataGrid.option("columns", columns as any);
        dataGrid.state(state);
        dataGrid.refresh();
    }
}// Missing CommonModule export
