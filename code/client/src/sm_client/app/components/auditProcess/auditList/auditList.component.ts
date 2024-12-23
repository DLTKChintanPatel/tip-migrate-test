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
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { ColumnMappingUtil, ColumnMetadata } from '../../tipBasicComponents/grid/columnMappingUtil.util';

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
    lastSelectedRow: any;
    firstQuery: boolean = true;
   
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
        if(!isNullOrUndefined(this.domain.getSelectedListRow()) && (this.fromState.includes('auditidentification') || this.fromState.includes('auditresult')))
        {
            this.lastSelectedRow = this.domain.getSelectedListRow();
        }   
        this.subscribeToEventQueueService(this.domain, 'AM_RELOAD', () => {
            this.reloadGridData();
        });  

        this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED', () => {
            this.refreshData();
        });
        if(this.domain.isRecordRefreshing) {
            this.refreshData();
            this.domain.isRecordRefreshing = false;
        }
    }
    

    ngOnDestroy(): void {
        super.onDestroy();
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
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
            this.checkRecordLockStatusForRefreshingList(this.domain.currentGridResults[this.domain.currentAuditRecordIndex].amsn);
        }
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
        this.gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            console.log("OnSelectionChanged", e);
            const dataGrid = this.auditListGridComponent.getGridInstance();
            const addedKeys = e.selectedRowKeys.filter((key: any) => !this.domain.selectedRowKeys.includes(key));
            const removedKeys = this.domain.selectedRowKeys.filter((key: any) => !e.selectedRowKeys.includes(key));

            this.domain.selectedRowKeys = [...this.domain.selectedRowKeys, ...addedKeys];

            this.domain.selectedRowKeys = this.domain.selectedRowKeys.filter((key: any) => !removedKeys.includes(key));
            this.domain.allSelectedListRows = e.selectedRowsData;
           
           const currentPageRowKeys = e.component.getDataSource().items().map((row: any) => row.id);
           const selectedRowOnCurrentPage = addedKeys.find(key => currentPageRowKeys.includes(key));
    
           if (selectedRowOnCurrentPage) {
             GridHelper.scrollToSelectedListRowStandard(this.auditListGridComponent.getGridInstance());
           }

           if(e.selectedRowsData.length >= 0){
                const selectedRowData = e.selectedRowsData[0]; 
                const visibleRows = dataGrid.getVisibleRows();
                if(selectedRowData){
                    const rowIndex = visibleRows.findIndex(row => row.data.amsn === selectedRowData.amsn);
                    if (rowIndex >= 0) {
                        this.domain.currentAuditRecordIndex = rowIndex;
                        this.setRecord(selectedRowData);
                    }
                }
           }
          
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
             this.domain.pageCount = dataGrid.pageCount();
             this.domain.totalCount =  dataGrid.totalCount();
             if (this.domain.auditListGridData && this.domain.auditListGridData.length > 0 ) {
                 var lastSelectedRow = this.domain.getSelectedListRow();
                 var keys = e.component.getSelectedRowKeys();
                    if(lastSelectedRow && keys.length == 0){
                        const rowIndex = e.component.getRowIndexByKey(lastSelectedRow.amsn);
                        if (rowIndex !== -1) {
                            e.component.selectRowsByIndexes([rowIndex]);
                            this.setHeaderInfo(lastSelectedRow);
                            this.domain.currentAuditRecordIndex = rowIndex;
                            this.domain.setSelectedListRow(lastSelectedRow);
                            this.domain.setAuditIdentificationParams(lastSelectedRow);
                        } else {
                            e.component.selectRowsByIndexes([0]);
                            if (e.component.getSelectedRowsData()[0]) {
                                this.domain.currentAuditRecordIndex = 0;
                                this.domain.setAuditIdentificationParams(e.component.getSelectedRowsData()[0]);
                                this.setHeaderInfo(e.component.getSelectedRowsData()[0]);
                                this.domain.setSelectedListRow(e.component.getSelectedRowsData()[0]);
                            }
                        }
                    } else if(keys.length > 1){
                        dataGrid.selectRows(this.domain.selectedRowKeys, false);
                    }else{
                        e.component.selectRowsByIndexes([0]);
                        if (e.component.getSelectedRowsData()[0]) {
                            this.domain.currentAuditRecordIndex = 0;
                            this.domain.setAuditIdentificationParams(e.component.getSelectedRowsData()[0]);
                            this.setHeaderInfo(e.component.getSelectedRowsData()[0]);
                            this.domain.setSelectedListRow(e.component.getSelectedRowsData()[0]);
                        }
                    }     
             }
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

        this.gridConfig.onInitialized = (e) => {
            this.angularDataService.getGridLayout(this.angularDataService.getUser(), this.auditListGenericName, null).then((state)=> {
                if(!isNullOrUndefined(state)){
                    e.component?.state(state);
                }
            });
            const state = e.component?.state();
            if (!state.pageSize) {
                e.component?.pageSize(20); // Set default page size if none is set
            }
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
        this.firstQuery = true;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        if (params) {
            this.customStore = new CustomStore({
                "key": "amsn",
                "load": (loadOptions) => {
                    const self = this;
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
                            let optionValue = loadOptions[i as keyof LoadOptions];
                            if (i === 'sort' && Array.isArray(optionValue)) {
                                optionValue = optionValue.map((sortOption: { selector: string; desc?: boolean }) => {
                                    if (sortOption.selector.startsWith('additionalFields')) {
                                        const newSelector = ColumnMappingUtil.getMapping(sortOption.selector);
                                        if (newSelector && newSelector.name &&  typeof newSelector.name === 'string') { 
                                            sortOption.selector = newSelector.name;
                                        }
                                    }
                                    return sortOption;
                                });
                            }

                            if (i === 'filter' && Array.isArray(optionValue)) {
                                optionValue = self.replaceFilterSelectors(optionValue);
                            }
                            if (i in loadOptions && !isNullOrEmpty(optionValue)) {
                                 map.set(i, JSON.stringify(optionValue));
                            }
                        });

                        const plainObject: { [key: string]: string } = {};
                        map.forEach((value, key) => {
                            plainObject[key] = value;
                        });
                        if(plainObject){
                            params.loadOptions = plainObject;
                            this.domain.loadOptions = plainObject; 
                        }                
                        if(this.isExporting ){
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

                                if (this.firstQuery) {
                                    this.loadPivotGrid = true;
                                    this.buildAdditionalGridColumns();
                                    this.updatePivotDataSource();
                                    this.setPivotGridConfig();
                                    this.firstQuery = false;
                                }
                               
                                this.mapSource =   new DataSource({
                                    "store":    this.domain.auditListGridData,
                                });
                                if (this.domain.auditListGridData) {
                                    this.domain.setAuditList(this.domain.auditListGridData);
                                    let isMatch = this.domain.auditListGridData.some(record => record.amsn == this.lastSelectedRow?.amsn);
                                    if (this.domain.auditListGridData.length > 0 ) {
                                        if (isNullOrUndefined(this.lastSelectedRow)){
                                            this.domain.currentAuditRecordIndex = 0;
                                            this.domain.setSelectedListRow(this.domain.auditListGridData[0]);
                                        }else if(this.lastSelectedRow && isMatch){
                                            let rowIndex =  this.domain.auditListGridData.findIndex(record => record.amsn === this.lastSelectedRow.amsn);
                                            if(rowIndex !== -1){
                                                this.domain.currentAuditRecordIndex = rowIndex;
                                            }
                                            this.domain.setSelectedListRow(this.lastSelectedRow);
                                        }
                                    } else {
                                        this.clearHeaderInfo();
                                    }
                                }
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
        this.refreshData();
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
      

    checkRecordLockStatusForRefreshingList(lockSn: number) {

        let previouslock = lodash.cloneDeep(this.domain.lockedByOther);
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       lockSn,
            "moduleCode":   "AM"
        };

        return firstValueFrom(this.auditProcessService.recordLockStatus(params)).then(data => {
            if (data) {
                if (!(data.isLocked && data.lockedBy != this.userData.loginId) && !( data.isLocked && data.lockedBy == this.userData.loginId) && previouslock) {
                    this.domain.isRecordRefreshing = true;
                    this.domain.dispatchEvent("RECORD_REFRESHED");
                } 
                return data;
            }

            return null;
        });
    }

    replaceFilterSelectors(filterArray: any[]){
        return filterArray.map((item) => {
            if (Array.isArray(item)) {
                if (typeof item[0] === 'string' && item[0].startsWith('additionalFields')) {
                    const newSelector = ColumnMappingUtil.getMapping(item[0]);
                    if (newSelector && newSelector.name &&  typeof newSelector.name === 'string') {
                        item[0] = newSelector.name;
                        if(newSelector.type === 'datetime'){
                            const unixTimestamp = item[2]; 
                            const dateTime = new Date(unixTimestamp).toISOString().slice(0, 19).replace("T", " ");
                            item[2] = dateTime;
                        }
                    }
                }
                return this.replaceFilterSelectors(item);
            }
            return item; 
        });
    }

}