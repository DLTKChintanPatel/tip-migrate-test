import lodash from 'lodash';
import $log from 'hlog';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { AuditProcessCommonController } from "../auditProcessCommon.controller";
import { AuditListService } from "./auditList.service";
import { AuditProcessService } from "../auditProcess.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AuditProcessDomain } from "../auditProcess.domain";
import DataSource from 'devextreme/data/data_source';
import { QueryBuilderConfig, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { GridComponent, gridDoubleClick } from '../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { TipPivotGridComponent } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { TipPivotGridHelper } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import { TipPivotGridConfig } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { AuditListResultDTO } from 'src/sm_client/app/common/dataservice/dto/auditListResultDTO.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import CustomStore from 'devextreme/data/custom_store';
import { firstValueFrom } from '../../../utils/observableUtils';
import { LoadOptions } from 'devextreme/data';
import { isNullOrEmpty, isNullOrUndefined } from '../../../utils/objectUtils';
import { HttpParams } from '@angular/common/http';
import { exportDataGrid } from 'devextreme/excel_exporter';
import { Subscription } from 'rxjs';
@Component({
    selector: 'audit-list',
    templateUrl: './auditList.html'
})
export class AuditListComponent extends AuditProcessCommonController implements OnInit, OnDestroy, AfterViewInit {
    gridContainer: string;
    auditListGenericName: string;
    gridConfig: TipGridConfig<AuditListResultDTO>;
    auditListGridHelper: GridHelper;
    fromState: string;
    passedQuery: QueryBuilderQueryType;
    internalUser: boolean;
    qyeryButton: boolean;
    firstLoad: boolean;
    autoload: boolean;
    queryArg: QueryBuilderConfig;
    mapSource: DataSource;
    loadPivotGrid: boolean;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    pivotGridConfig: TipPivotGridConfig;
    pivotDataSource: PivotGridDataSource;
    pivotGridHelper: TipPivotGridHelper;
    customStore: CustomStore;

    @ViewChild(GridComponent) auditListGridComponent: GridComponent;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    isExporting: boolean = false;
    private navigationSubscription: Subscription;
    

    constructor(private auditListService: AuditListService, 
            public auditProcessService: AuditProcessService, 
            public domain: AuditProcessDomain,
            public notificationService: NotificationService,
            public tipSharedSevice: TipSharedService) {
        
        super('auditList', auditProcessService, domain, tipSharedSevice, notificationService);

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_LIST_GRID_CONTAINER;
        this.auditListGenericName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_LIST_GRID_GENERIC_NAME;
        this.gridConfig = null;
        this.pivotGridConfig = {};
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.qyeryButton = false;
        this.domain.auditListGridData = [];
        this.firstLoad = true;
        this.loadPivotGrid = true;
        this.pivotGridContainer = GRID_CONTAINERS_GENERIC_NAMES.AM_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.AM_LIST_PIVOT_GENERIC_NAME;
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.autoload = (this.domain.getAuditList().length > 0 || this.passedQuery) ? false : true;
       //this.autoload =  false;
        this.queryArg = {
            "queryType":    'AM',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     this.autoload,
            "addCol":       this.domain.addCol
        };

        this.domain.isAuditReadOnly = true;
        if (this.userData.menuAccessMap.AMfrmAMAudit384) {
            if (this.userData.menuAccessMap.AMfrmAMAudit384.accessType == "E") {
                this.domain.isAuditReadOnly = false;
            }
        }
       
    }

    
    ngOnInit(): void {
        super.onInit();
        this.fromState = lodash.get(this.tipSharedService, 'stateInfoService.stateInfo.previousState');
        if (this.tipSharedService.uiRouter.globals.params.data) {
            this.passedQuery = lodash.get(this.tipSharedService, 'uiRouter.globals.params.data.params');
            $log.info("passedQuery: ", this.passedQuery);
        }

        this.subscribeToEventQueueService(this.domain, 'AM_RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });
        this.subscribeToEventQueueService(this.domain, 'AM_RELOAD', () => {
            this.reloadGridData();
        });

       
    }

    ngOnDestroy(): void {
        super.onDestroy();
        // if (this.navigationSubscription) {
        //     this.navigationSubscription.unsubscribe();
        //   }
    }

    ngAfterViewInit(): void {
        this.auditListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridContainer, this.auditListGenericName, this.auditListGridComponent.getGridInstance());
        this.setPwadmin().then(() => {
            if (this.vari) {
                this.activate();
            } else {
                this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                    this.vari = this.angularDataService.returnLanguage();
                    this.activate();
                });
            }
        });

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        if (this.passedQuery) {
            this.mapSource = null;
            this.loadAuditList(this.passedQuery);
            this.passedQuery = null;
        } 
        else {
            this.refreshData();
        }

        this.navigationSubscription = this.auditProcessService.navigate$.subscribe(async navAction => {
            this.setupNavigation(navAction);
        });

        this.auditProcessService.loadData$.subscribe(() => {
            if(this.domain.lastQuery)
            {
                 this.loadAuditList(this.domain.lastQuery, undefined, true);
                 this.auditProcessService.notifyDataLoaded(this.domain.auditListForDownload);

            } 
        });

        // else if (this.domain.getAuditList().length > 0) {
        //     this.domain.auditListGridData = this.domain.getAuditList();
        //     this.mapSource = new DataSource({
        //         "store":    this.domain.auditListGridData,
        //         "paginate": true
        //     });
        //     setTimeout(() => {
        //         this.setPivotGridConfig();
        //     }, 100);
        // } 
    }

   

    navigateBasedOnStatus(rowData: AuditListResultDTO) {
        console.log("rowdata", rowData);
        this.domain.setSelectedListRow(rowData);
        var status = rowData.auditStatus.toLowerCase();
        switch (status) {
            case 'w':
                this.navigateToIdentificationTab(rowData);
                break;
            case 's':
                this.navigateToIdentificationTab(rowData);
                break;
            case 'c':
                this.navigateToIdentificationTab(rowData);
                break;
            default:
                $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the audit has no associated business rules for navigation");
                break;
        }
    }

    navigateToIdentificationTab(rowData: AuditListResultDTO) {
        let params = { "auditDTO": rowData, "fromState": this.fromState };
        $log.info('navigateToAuditIdentification', params);
        this.setHeaderInfo(rowData);
        this.navigateToIdentification(params);
        this.domain.isFromUIConfiguration = false;
    }

    activate() {
        super.activate();
        this.gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer, false);
        this.gridConfig.columns = this.auditListService.getAuditListGridColumns(this.vari[0]);
        this.gridConfig.dataSource = this.customStore as any;
       // this.gridConfig.keyExpr = 'amsn';
        if (!this.domain.getAmPwadmin() || this.domain.getAmPwadmin().alwProcessGridExport == 'F') {
            this.gridConfig.export = {
                "enabled":                 false,
                "allowExportSelectedData": false
            };
        }else{
            this.gridConfig.export = {
                "enabled":                 true,
                "allowExportSelectedData": true
            };
        }

        this.gridConfig.remoteOperations = {
            "paging": true,
            "filtering": true,
            "sorting": true
        }; 
        this.gridConfig.selection = {
            mode: 'multiple',
            allowSelectAll: true,
            showCheckBoxesMode: 'always'
        };
        this.gridConfig.columnAutoWidth = true;
        this.gridConfig.wordWrapEnabled = true;
        this.gridConfig.paging = {
            "enabled" : true,
            "pageSize": 20
        };
        this.gridConfig.pager = {
            "visible": true,
            "showInfo": true,
            "showNavigationButtons": true,
            "allowedPageSizes":     [ 20, 50, 100 ],
            "displayMode": 'compact'
        }; 
        this.gridConfig.height = 500;
        this.gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        // this.gridConfig.summary = {
        //     totalItems: [{
        //         column: 'amsn',          // Column to show the summary in
        //         summaryType: 'count',  // Type of summary (count in this case)
        //         showInColumn: 'amsn'     // Column where the summary should be displayed
        //       }]
        // };
        this.gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            console.log("OnSelectionChanged", e);
            const dataGrid = this.auditListGridComponent.getGridInstance();
            const addedKeys = e.selectedRowKeys.filter((key: any) => !this.domain.selectedRowKeys.includes(key));
            const removedKeys = this.domain.selectedRowKeys.filter((key: any) => !e.selectedRowKeys.includes(key));

             // Add new selected keys
             this.domain.selectedRowKeys = [...this.domain.selectedRowKeys, ...addedKeys];

            // Remove deselected keys
            this.domain.selectedRowKeys = this.domain.selectedRowKeys.filter((key: any) => !removedKeys.includes(key));
            this.domain.allSelectedListRows = e.selectedRowsData;
           
           const currentPageRowKeys = e.component.getDataSource().items().map((row: any) => row.id);
           const selectedRowOnCurrentPage = addedKeys.find(key => currentPageRowKeys.includes(key));
            
           console.log("selectedRowOnCurrentPage ==>", selectedRowOnCurrentPage);
           if (selectedRowOnCurrentPage) {
             GridHelper.scrollToSelectedListRowStandard(this.auditListGridComponent.getGridInstance());
           }

            const selectedRowData = e.selectedRowsData[e.selectedRowsData[0]];  // Get the last selected row's data
        //    this.domain.lastSelectedRowData = selectedRowData;
        
        //     // Get the visible rows in the current page
             const visibleRows = dataGrid.getVisibleRows();
        
            if(selectedRowData){
                const rowIndex = visibleRows.findIndex(row => row.data.id === selectedRowData.id);  // Use unique key, e.g., 'id'

            // If the row is found, the rowIndex will be >= 0, otherwise -1
            if (rowIndex >= 0) {
                console.log("Row index of the selected row:", rowIndex);
                // Update any state or header information based on the selected row
                this.domain.currentAuditRecordIndex = rowIndex;
                this.setRecord(selectedRowData);
                
            }
            }
            // Find the row index of the selected row by comparing with visible rows' data
            
          
        };
        this.gridConfig.onRowClick = (e) => {
            $log.info('onRowClick');

            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                console.log("on Row click e.data", e.data);
                console.log("on Row click this.domain.currentGridResults.indexOf(e.data)", this.domain.currentGridResults.indexOf(e.data));
                this.domain.currentAuditRecordIndex = e.rowIndex;
                console.log("this.domain.currentGridResults ", this.domain.currentGridResults);
                //this.domain.currentGridResults.indexOf(e.data);
                this.domain.setSelectedListRow(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
                console.log("on Row click this.domain.setSelectedListRow", this.domain.getSelectedListRow());
                this.domain.setAuditIdentificationParams(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
                this.setHeaderInfo(e.data);
                console.log("on Row click rowIndex", e.rowIndex);
                e.component.selectRowsByIndexes( [e.rowIndex] );
                if (gridDoubleClick(e)) {
                    this.navigateBasedOnStatus(e.data);
                }
            }
        };
        let superOnContentReady = this.gridConfig.onContentReady;
        this.gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            e.component.beginUpdate();
             var dataGrid = e.component;
             this.domain.currentPageIndex = dataGrid.pageIndex();
             this.domain.pageSize = dataGrid.pageSize();
            //  if (this.mapSource) {
            //     this.domain.setCurrentGridResults(this.domain.auditListGridData);
            //     if (!this.firstLoad && this.domain.currentAuditRecordIndex > -1) {
            //         this.domain.currentAuditRecordIndex = 0;
            //         this.setRecord(this.domain.getCurrentGridResults()[this.domain.currentAuditRecordIndex]);
            //        // this.changeSelectedRow();
            //     } 
                 
            // }
             if (this.domain.auditListGridData && this.domain.auditListGridData.length > 0 ) {
              //   this.firstLoad = false;
                 var lastSelectedRow = this.domain.getSelectedListRow();
                 var keys = e.component.getSelectedRowKeys();
                 console.log("Selected Keys ===>", keys);
                if(keys.length == 0 && lastSelectedRow){
                    e.component.selectRowsByIndexes([0]);
                    if (e.component.getSelectedRowsData()[0]) {
                        this.domain.currentAuditRecordIndex = 0;
                        this.domain.setAuditIdentificationParams(e.component.getSelectedRowsData()[0]);
                        this.setHeaderInfo(e.component.getSelectedRowsData()[0]);
                        this.domain.setSelectedListRow(e.component.getSelectedRowsData()[0]);
                    }
                } 
                else if (lastSelectedRow && this.domain.selectedRowKeys.length <= 1) {
                            let rowIndex = e.component.getRowIndexByKey(lastSelectedRow);
                            e.component.selectRowsByIndexes([rowIndex]);
                            this.setHeaderInfo(lastSelectedRow);
                            this.domain.currentAuditRecordIndex = this.domain.currentGridResults.indexOf(lastSelectedRow);
                            this.domain.setSelectedListRow(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
                            this.domain.setAuditIdentificationParams(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
                }else{
                    dataGrid.selectRows(this.domain.selectedRowKeys, false);
                }
                
             }
            

           // let dataGrid = this.auditListGridComponent.getGridInstance();
           // let filter = dataGrid.getCombinedFilter();
         //   $log.info('filter', filter);
          //  let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            // if (this.mapSource) {
            //     this.mapSource.filter(filter ? filter : null);
            //     this.mapSource.sort(sortOptions ? sortOptions : null);
            //     this.domain.setCurrentGridResults((this.mapSource.store() as any)._array.slice());
            // }

            // if(this.mapSource){
            //     this.domain.setCurrentGridResults((this.mapSource.store() as any));
            // }
            // let lastSelectedRow = this.domain.getSelectedListRow();
            // let keys = dataGrid.getSelectedRowKeys();
            // if (keys.length == 0 && lastSelectedRow == null) {
            //     e.component.selectRowsByIndexes([0]);
            //     if (e.component.getSelectedRowsData()[0]) {
            //         this.domain.currentAuditRecordIndex = 0;
            //         this.domain.setAuditIdentificationParams(e.component.getSelectedRowsData()[0]);
            //         this.setHeaderInfo(e.component.getSelectedRowsData()[0]);
            //         this.domain.setSelectedListRow(e.component.getSelectedRowsData()[0]);
            //     }
            // } else if (lastSelectedRow) {
            //     let rowIndex = e.component.getRowIndexByKey(lastSelectedRow);
            //     e.component.selectRowsByIndexes([rowIndex]);
            //     this.setHeaderInfo(lastSelectedRow);
            //     this.domain.currentAuditRecordIndex = this.domain.currentGridResults.indexOf(lastSelectedRow);
            //     this.domain.setSelectedListRow(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
            //     this.domain.setAuditIdentificationParams(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
            // }
            // if (this.mapSource && (filter || sortOptions)) {
            //     this.mapSource.load()
            //         .then((items) => {
            //             $log.info('My filtered datasource', items);
            //             this.domain.setCurrentGridResults(items);
            //             if (!this.firstLoad && this.domain.currentAuditRecordIndex > -1) {
            //                 this.domain.currentAuditRecordIndex = 0;
            //                 this.setRecord(this.domain.getCurrentGridResults()[this.domain.currentAuditRecordIndex]);
            //                 this.changeSelectedRow();
            //             } else {
            //                 this.firstLoad = false;
            //             }
            //         });
            // }
            e.component.endUpdate();
        };

        this.gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.event.key);
            switch ( e.event.key ) {
                case "Enter":
                    e.handled = true;

                    break;
            }
        };

        this.gridConfig.onOptionChanged = (e) => {
            
        };
        

        this.gridConfig.onExporting = (e) => GridHelper.handleExporting(e, (value) => this.isExporting = value);
      
        this.gridConfig.stateStoring = this.auditListGridHelper.initGridStateStoringForPagination();
        this.gridConfig.toolbar = this.auditListGridHelper.getToolBarConfig(this.gridConfig.columns);
        this.gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        this.gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));
    }

    queryData(queryParams: QueryParamsType) {
        this.loadAuditList(queryParams.params, queryParams.querySource);
    }

    loadAuditList(params: QueryBuilderQueryType, qsource?: QuerySourceType, downloadReport?: boolean) {
        if (!isNullOrUndefined(qsource) && qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        this.domain.currentAuditRecordIndex = 0;
        this.domain.lastQuery = params;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        if (params) {
            this.customStore = new CustomStore({
                "key": "amsn",
                "load": (loadOptions) => {
                     let map = new Map<string, string>();
                        [
                            'filter',
                            'group',
                            'groupSummary',
                            'parentIds',
                            'requireGroupCount',
                            'requireTotalCount',
                            'searchExpr',
                            'searchOperation',
                            'searchValue',
                            'select',
                            'sort',
                            'skip',
                            'take',
                            'totalSummary',
                            'userData',
                            'isExport',
                        ].forEach(function (i) {
                            const optionValue = loadOptions[i as keyof LoadOptions];
                            if (i in loadOptions && !isNullOrEmpty(optionValue)) {
                                 map.set(i, JSON.stringify(optionValue));
                            }
                        });

                        const plainObject: { [key: string]: string } = {};
                        map.forEach((value, key) => {
                            plainObject[key] = value;
                        });
                        console.log("loadOptions Map ===>> ", plainObject);
                        if(plainObject){
                            params.loadOptions = plainObject;
                            this.domain.loadOptions = plainObject; 
                        }                  
                        if(this.isExporting || (!isNullOrUndefined(downloadReport) && downloadReport)){
                            params.exportingData = true;
                        }else{
                            params.exportingData = false;
                        }
                        params.requireTotalCount = true;
                      return firstValueFrom(this.auditListService.queryAuditList(params))
                        .then((data) => {
                            if (data.message && data.messageType != "INFO") {
                                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                                return Promise.resolve({
                                    "data":       [],
                                    "totalCount": 0
                                });
                            }else{
                                if (data.message) {
                                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                                }
                               
                                this.pivotGridConfig = {};
                                this.loadPivotGrid = false;
                                this.domain.clearAndInitiate(false);
                                this.domain.setQuery(params);
                                this.domain.auditListGridData = data.auditResponseDTO;
                                this.domain.currentGridResults = this.domain.auditListGridData;
                                this.mapSource =   new DataSource({
                                    "store":    this.domain.auditListGridData,
                                });
                                if (this.domain.auditListGridData) {
                                    this.domain.setAuditList(this.domain.auditListGridData);
                                    if (this.domain.auditListGridData.length > 0 && isNullOrUndefined(this.domain.getSelectedListRow())) {
                                        //this.domain.setSelectedListRow(null);
                                        this.domain.currentAuditRecordIndex = 0;
                                        this.domain.setSelectedListRow(this.domain.auditListGridData[0]);
                                    } else {
                                        this.clearHeaderInfo();
                                    }
                                    if (this.domain.auditListGridData.length == 1 && params.previewQuery != true) {
                                        this.domain.currentAuditRecordIndex = 0;
                                        let record = this.domain.auditListGridData[0];
                                        this.domain.setSelectedListRow(record);
                                     //   this.navigateBasedOnStatus(record);
                                    }
                                }
                                // setTimeout(() => {
                                //     if (this.tipSharedService.stateInfoService.getCurrentState().includes('auditlist')) {
                                //         this.loadPivotGrid = true;
                                //         this.buildAdditionalGridColumns();
                                //         this.setPivotGridConfig();
                                //         this.setPivotGridConfig();
                                //     }
                                // }, 100);
                                return Promise.resolve( {
                                    "data":       data.auditResponseDTO,
                                    "totalCount": data.totalCount
                                })
                            }  
                        }) .catch(err => {
                            console.log(err);
                            return Promise.resolve({
                                "data":       [],
                                "totalCount": 0
                            });
                        });
                    
                }
            });

        }
    }

    refreshData() {
        if ( this.domain.lastQuery ) {
            this.queryArg.autoLoad = false;
            this.loadAuditList(this.domain.lastQuery);
        }
    }

    reloadGridData() {
        // this.domain.auditListGridData = this.domain.getCurrentGridResults();
        // this.changeSelectedRow();
        this.refreshData();
    }

    changeSelectedRow() {
        //  let dataGrid = this.auditListGridComponent.getGridInstance();
        //  dataGrid.selectRowsByIndexes([this.domain.currentAuditRecordIndex]);
        // dataGrid.selectRows([this.domain.selectedListRow], false);
    }

    setPivotGridConfig() {
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.auditListGridComponent.getGridInstance();
        let columns = this.auditListService.getAuditListGridColumns(this.vari[0]);
        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.auditListGridData, columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource() {
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.domain.auditListGridData, this.buildAdditionalGridColumns());
    }

    clearSortAndFilter() {
        let dataGrid = this.auditListGridComponent.getGridInstance();
        if (dataGrid) {
            dataGrid.clearSorting();
            dataGrid.clearFilter();
        }
    }

    getAuditListGridInstance(){
        return this.auditListGridComponent.getGridInstance();
    }

    async setupNavigation(navAction){
            const dataGrid =  this.auditListGridComponent.getGridInstance();
            dataGrid.clearSelection();
            this.domain.selectedRowKeys = [];
            const currentPageIndex = dataGrid.pageIndex();  // Get current page index
            const pageSize = dataGrid.pageSize(); 
            if (dataGrid) {
              switch (navAction.action) {
                case 'first':
                   await dataGrid.pageIndex(0)  // Go to the first page
                    .then(() => dataGrid.selectRowsByIndexes([0]));
                    this.domain.currentAuditRecordIndex = 0;
                    await this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
                    if(!this.tipSharedService.stateInfoService.getCurrentState().includes('auditlist')){
                        this.domain.dispatchEvent("AM_RECORD_CHANGED");  
                    }
                  break;
                case 'previous':
                    console.log("currentPageIndex from previous", currentPageIndex);
                    console.log("currentAuditRecordIndex from previous", this.domain.currentAuditRecordIndex);
                   
                    if (this.domain.currentAuditRecordIndex === 0) {
                       await dataGrid.pageIndex(currentPageIndex - 1);  // Load the previous page
                        console.log("currentGridResult", this.domain.currentGridResults);
                       await dataGrid.selectRowsByIndexes([pageSize - 1]);  // Select last row of the previous page
                        this.domain.currentAuditRecordIndex = pageSize - 1;
                        console.log("currentAuditRecordIndex after loading the previosu page", this.domain.currentAuditRecordIndex);
                    } else {
                        this.domain.currentAuditRecordIndex--;
                        await dataGrid.selectRowsByIndexes([this.domain.currentAuditRecordIndex]);
                    }
                    await this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
                    if(!this.tipSharedService.stateInfoService.getCurrentState().includes('auditlist')){
                        this.domain.dispatchEvent("AM_RECORD_CHANGED");  
                    }
                  break;
                case 'next':
                    console.log("currentAuditRecordIndex before incrementing next ===>", this.domain.currentAuditRecordIndex);    
                    if(this.domain.currentAuditRecordIndex === pageSize - 1) {
                       await dataGrid.pageIndex(currentPageIndex + 1);  // Load the next page
                        this.domain.currentAuditRecordIndex = 0;
                       await dataGrid.selectRowsByIndexes([this.domain.currentAuditRecordIndex]);  // Select first row of the next page
                        } else {
                            this.domain.currentAuditRecordIndex++;
                          await dataGrid.selectRowsByIndexes([this.domain.currentAuditRecordIndex]);
                            console.log("currentAuditRecordIndex after incrementing ===>", this.domain.currentAuditRecordIndex);
                        }
                        await this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]); 
                        if(!this.tipSharedService.stateInfoService.getCurrentState().includes('auditlist')){
                            this.domain.dispatchEvent("AM_RECORD_CHANGED");  
                        }
                  break;
                case 'last':
                    let lastPage = dataGrid.pageCount() - 1;
                   await dataGrid.pageIndex(lastPage)
                      .then(async () => {
                        const lastRowIndex = dataGrid.totalCount() % dataGrid.pageSize() || dataGrid.pageSize();
                       await dataGrid.selectRowsByIndexes([lastRowIndex - 1]);  // Select the last record on the last page
                       this.domain.currentAuditRecordIndex = lastRowIndex - 1;
                      });
                      await this.setRecord(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
                      if(!this.tipSharedService.stateInfoService.getCurrentState().includes('auditlist')){
                        this.domain.dispatchEvent("AM_RECORD_CHANGED");  
                      }
                    break;
              }
            }
    }

  
 
}

