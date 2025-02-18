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
import { TipGridConfig, TipGridConfigPreparationParams, TipPaginatedGridRowMetaData } from '../../tipBasicComponents/grid/grid.types';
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
import dxDataGrid, { ContentReadyEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';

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
    listQueryInitiated: boolean;
    clickTimer: any;
    lastRowCLickedId: number;
    optionsApplied: boolean;
    auditListGridConfig: TipGridConfig<AuditListResultDTO>;
    
   
    constructor(private auditListService: AuditListService, 
            public auditProcessService: AuditProcessService, 
            public domain: AuditProcessDomain,
            public notificationService: NotificationService,
            public tipSharedSevice: TipSharedService) {
        
        super('auditList', auditProcessService, domain, tipSharedSevice, notificationService);

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_LIST_GRID_CONTAINER;
        this.auditListGenericName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_LIST_GRID_GENERIC_NAME;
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
        this.domain.gridStateInfo.listQueryInitiated  = false;
        this.domain.isPivotGridUpdated = false;
        this.fromState = lodash.get(this.tipSharedService, 'stateInfoService.stateInfo.previousState');
        if (this.tipSharedService.uiRouter.globals.params.data) {
            this.passedQuery = lodash.get(this.tipSharedService, 'uiRouter.globals.params.data.params');
            $log.info("passedQuery: ", this.passedQuery);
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
        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}
        super.onDestroy();
    }
  
    ngAfterViewInit(): void {
        this.auditListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridContainer, this.auditListGenericName, this.auditListGridComponent.getGridInstance());
       
        if (this.vari) {
            this.setPwadmin().then((data) => {
				this.auditListGridConfig = this.listGridConfig();
			});
            
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                this.setPwadmin().then((data) => {
					this.auditListGridConfig = this.listGridConfig();
				});
            });
        }
       
        this.activate();
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        this.setupGrid();

        if (this.domain.getListGridCurrentPageResults().length > this.domain.currentAuditRecordIndex) {
			this.checkRecordLockStatusForRefreshingList(this.domain.getListGridCurrentPageResults()[this.domain.currentAuditRecordIndex].amsn);
		} 
    }

    setupGrid(): void{
        if (this.domain.lastQuery  && !this.passedQuery) {
            this.refreshData();
        } else if (this.passedQuery) {
            this.domain.gridStateInfo.listQueryInitiated = true;
            this.loadAuditList(this.passedQuery);
            this.passedQuery = null;
        } else if (!isNullOrEmpty(this.domain.lastQuery)) {
            this.queryArg.autoLoad = false;
            this.loadAuditList(this.domain.lastQuery);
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

    listGridConfig() {
       // super.activate();
        let gridConfig = this.auditListGridComponent.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        gridConfig.columns = this.auditListService.getAuditListGridColumns(this.vari[0]);
        if (!this.domain.getAmPwadmin() || this.domain.getAmPwadmin().alwProcessGridExport == 'F') {
            gridConfig.export = {
                "enabled":                 false,
                "allowExportSelectedData": false
            };
        }else{
            gridConfig.export = {
                "enabled":                 true,
                "allowExportSelectedData": true
            };
        }
                
        gridConfig.selection = {
            mode: 'multiple',
            allowSelectAll: true,
            showCheckBoxesMode: 'always'
        };
       
       
        const superOnSelectionChanged = gridConfig.onSelectionChanged;
        gridConfig.onSelectionChanged = (e) => {
             superOnSelectionChanged(e);
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            e.component.endUpdate();
        };

        
        gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.event.key);
            switch ( e.event.key ) {
                case "Enter":
                    e.handled = true;

                    break;
            }
        };

        const superOnIninitialized = gridConfig.onInitialized;
        gridConfig.onInitialized = (e) => {
            superOnIninitialized(e);
          
        };

        gridConfig.onInitNewRow = (e) => $log.info('onInitNewRow', e);                
      
        gridConfig.onExporting = (e) => GridHelper.handleExporting(e, (value) => this.isExporting = value);
        gridConfig.toolbar = this.auditListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent,  (() => this.openPivotGrid())));

        return gridConfig;
       
    }
    openPivotGrid() {
        if(!this.domain.isPivotGridUpdated) {
			this.setPivotGridConfig();
			this.updatePivotDataSource();

			this.domain.isPivotGridUpdated = true;
		}
    }

    updateSelectedRowsForNewPageSize(oldPageSize: any, newPageSize: any) {
        const updatedSelectedRows: TipPaginatedGridRowMetaData[] = [];

        this.domain.gridStateInfo?.selectedRowDataAcrossPagesList.forEach(selectedRow => {
          // Calculate the absolute position of the row across all pages
            const absoluteRowPosition = 
            (selectedRow.pageIndex * oldPageSize) + selectedRow.rowIndex;
    
          // Calculate new page index and row index based on new page size
          const newPageIndex = Math.floor(absoluteRowPosition / newPageSize);
          const newRowIndex = absoluteRowPosition % newPageSize;
    
          // Create updated row entry
          updatedSelectedRows.push({
            ...selectedRow,
            pageIndex: newPageIndex,
            rowIndex: newRowIndex
          });
        });
    
        // Update the selected rows list
        this.domain.gridStateInfo.selectedRowDataAcrossPagesList = [];
        this.domain.gridStateInfo.selectedRowDataAcrossPagesList.push(...updatedSelectedRows);
    }
    onSelectionChangedHandler(e: SelectionChangedEvent) {
        const dataGrid = this.auditListGridComponent.getGridInstance();
        const currentPageRowKeys = dataGrid.getDataSource().items().map((row: any) => row.id);
        const addedKeys = e.selectedRowKeys.filter((key: any) => !this.domain.selectedRowKeys.includes(key));
        const selectedRowOnCurrentPage = addedKeys.find(key => 
            currentPageRowKeys.includes(key)
        );

        const currentPage = dataGrid.pageIndex(); // Get the current page index

        this.domain.allSelectedListRows = e.selectedRowsData;
        if (selectedRowOnCurrentPage) {
            GridHelper.scrollToSelectedListRowStandard(dataGrid);
        }
        
        const currentPageKeys = this.domain.gridStateInfo.selectedRowDataAcrossPagesList
        .filter((entry) => entry.pageIndex === currentPage) // Check if pageIndex matches
        .map((entry) => entry.rowData?.amsn?.toString() ?? "");  
        
        const removedKeys = currentPageKeys.filter((key: any) => !e.selectedRowKeys.map(k => k.toString()).includes(key)); 
        this.deselectRecordAndUpdateSelectionMapAccrossPages(removedKeys);
        this.selectCurrentRecordAndSetInHeader(e.selectedRowsData, dataGrid);
    
    }
    selectCurrentRecordAndSetInHeader(selectedRowsData: any[], dataGrid: dxDataGrid<any, any>) {
        if (selectedRowsData.length > 0 ){
            let selectedRowData = selectedRowsData[selectedRowsData.length-1]; 
            
            if (selectedRowData) {
                const visibleRows = dataGrid.getVisibleRows();
                const rowIndex = visibleRows.findIndex(
                    row => row.data.amsn === selectedRowData.amsn
                );
                
                if (rowIndex >= 0) {
                    this.domain.currentAuditRecordIndex = rowIndex;
                    this.domain.currentPageIndex = dataGrid.pageIndex();
                    
                    const entryToAdd = this.domain.gridStateInfo.selectedRowDataAcrossPagesList.find(
                        (entry) => entry.rowData.amsn === selectedRowData.amsn
                    );

                    if(!entryToAdd){
                        this.setRecord(selectedRowData);
                        this.domain.setSelectedListRow(selectedRowData);
                        let objectRowMetaData: TipPaginatedGridRowMetaData = {rowIndex: rowIndex, pageIndex: dataGrid.pageIndex(), rowData: selectedRowData};
                        this.domain.gridStateInfo?.selectedRowDataAcrossPagesList?.push(objectRowMetaData);
                        this.domain.allSelectedRecordIndex = this.domain.gridStateInfo.selectedRowDataAcrossPagesList.length-1;
                    }
                }
            }    
        }
    }
    deselectRecordAndUpdateSelectionMapAccrossPages(removedKeys: any[]) {
        if (removedKeys.length > 0) {
            removedKeys.forEach((key: any) => {
                const indexToRemove = this.domain.gridStateInfo.selectedRowDataAcrossPagesList.findIndex(
                    (entry) => entry.rowData?.amsn == key
                  );
                console.log("entryToRemove", indexToRemove);
                // Remove the entry if found
                if (indexToRemove !== -1) {
                    const listLengthBeforeRemoval = this.domain.gridStateInfo.selectedRowDataAcrossPagesList.length;
                    this.domain.gridStateInfo.selectedRowDataAcrossPagesList.splice(indexToRemove, 1);
                    if(this.domain.gridStateInfo.selectedRowDataAcrossPagesList.length > 0 && indexToRemove == listLengthBeforeRemoval-1 ){
                        this.domain.allSelectedRecordIndex = this.domain.gridStateInfo.selectedRowDataAcrossPagesList.length-1;
                    }
                }
                setTimeout(() => { 
                if(key.toString().trim() === this.domain.selectedListRow?.amsn?.toString().trim() && this.domain.getSelectedRowDataAcrossPages().length > 0 && !isNullOrUndefined(this.domain.allSelectedRecordIndex) && Number(this.domain.allSelectedRecordIndex) > -1){
                    let updateSelectedRowData = this.domain.getSelectedRowDataAcrossPages()[this.domain.allSelectedRecordIndex];
                    this.setRecord(updateSelectedRowData);
                    this.domain.setSelectedListRow(updateSelectedRowData);    
                }
                }, 1000);
            });
        }
    }


    queryData(queryParams: QueryParamsType) {
        if(this.domain.gridStateInfo){
            this.domain.gridStateInfo = {};
            this.domain.gridStateInfo.selectedRowIndexesInPage = new Map<number, number[]>();
            this.domain.gridStateInfo.pageData = new Map<number, any[]>();
            this.domain.gridStateInfo.selectedRowDataAcrossPages = new Map<number, object>();
            this.domain.gridStateInfo.selectedRowDataAcrossPagesList = [];
			this.domain.gridStateInfo.allSelectedRows = [];
        }
        this.domain.loadOptions = {};
        this.domain.gridStateInfo.listQueryInitiated = true;
        this.domain.isPivotGridUpdated = false;
        this.loadAuditList(queryParams.params, queryParams.querySource);
    }

    loadAuditList(params: QueryBuilderQueryType, qsource?: QuerySourceType) {
        if (!isNullOrUndefined(qsource) && qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        
        this.domain.gridStateInfo.listQueryInitiated = true;
        this.domain.isPivotGridUpdated = false;
        this.domain.lastQuery = params;

      //  this.domain.initGridStateInfo();

        if (params) {
            params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
         //   $log.info(`queryNcList start: ${new Date().getTime() - this.domain.startMs}`);          

            this.setupCustomStoreForQuery(params);
        }
    }

    setupCustomStoreForQuery(params: QueryBuilderQueryType) {
        this.domain.gridStateInfo.rowKey = "amsn";
		this.customStore = this.auditListGridComponent.setupCustomStoreForQuery("amsn", params, (params) => this.performListQuery(params));
	}

    performListQuery(params: QueryBuilderQueryType, isPrivotGridQuery: boolean = false) {
            return firstValueFrom(this.auditListService.queryAuditList(params)).then(data => {
                // $log.info(`queryNcList received: ${new Date().getTime() - this.domain.startMs}`);
                // $log.info('loadNcListGrid Received: ', data);
                if (data.message && data.messageType != "INFO") {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    // return Promise.resolve({
                    //     "data":       [],
                    //     "totalCount": 0
                    // });
                } else {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    this.domain.setQuery(params);
                                const datagrid = this.auditListGridComponent.getGridInstance();
                                this.domain.gridStateInfo.pageData.set(datagrid.pageIndex(), data.auditResponseDTO ? data.auditResponseDTO : []);
                                this.domain.auditListGridData = data.auditResponseDTO;
                                this.domain.currentGridResults = this.domain.auditListGridData;
                                return Promise.resolve( {
                                    "data":       data.auditResponseDTO,
                                    "totalCount": data.totalCount
                                })
                } 			         
            }).catch(err => {
                this.tipSharedService.messageDialogBoxService.show(err, this.enums.MESSAGE_DIALOG_BOX.OK);
                return Promise.resolve({
                    "data":       [],
                    "totalCount": 0
                });
            });;
        }


    refreshData() {
        if ( this.domain.lastQuery ) {
            this.queryArg.autoLoad = false;
            this.loadAuditList(this.domain.lastQuery);
            this.domain.isPivotGridUpdated = false;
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

    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
        return {
            "isListGrid": true,
            "dataSource": this.customStore,
            "gridContainer": this.gridContainer,
            "gridHelper": this.auditListGridHelper,
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
            "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
        } as TipGridConfigPreparationParams;
    }

     listGridSelect(rowData: AuditListResultDTO, navigateToPage: boolean): void {
        this.domain.currentAuditRecordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
        this.domain.setSelectedListRow({ ...rowData });
        this.changeSelectedRow(false, navigateToPage);
    }

   

    changeSelectedRow(shouldUpdateDatagrid: boolean = false, navigateToPage?): void {
        let dataGrid = this.auditListGridComponent.getGridInstance();
        if (dataGrid && shouldUpdateDatagrid) {
            if (this.domain.allSelectedListRows && this.domain.allSelectedListRows.length > 1) {
                dataGrid.selectRows(this.domain.allSelectedListRows, false);
            } else {
                dataGrid.selectRows([this.domain.getSelectedListRow()], false);
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.gridStateInfo.currentPageIndex);
        }
        let auditRecord = this.domain.getSelectedListRow();
        if (!isNullOrUndefined(auditRecord)) {
            this.setRecord(auditRecord);
            if(!isNullOrUndefined(navigateToPage) && navigateToPage){
                this.navigateBasedOnStatus(auditRecord);
            }
         // this.setHeaderInfo(auditRecord);
        }

    }

    scrollToSelectedListRow(dataGrid: dxDataGrid, rowIndex: number): void {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            let gridPageIndex = dataGrid.pageIndex();
            if (pageIndex != gridPageIndex && pageIndex != (gridPageIndex + 1)) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }


}