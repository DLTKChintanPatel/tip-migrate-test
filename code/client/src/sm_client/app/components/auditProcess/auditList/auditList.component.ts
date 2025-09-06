import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { AuditProcessCommonController } from "../auditProcessCommon.controller";
import { AuditListService } from "./auditList.service";
import { AuditProcessService } from "../auditProcess.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AuditProcessDomain } from "../auditProcess.domain";
import DataSource from 'devextreme/data/data_source';
import { QueryBuilderConfig, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig, TipGridConfigPreparationParams, TipPaginatedGridRowMetaData } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipPivotGridComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { TipPivotGridHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import { TipPivotGridConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { AuditListResultDTO } from 'src/sm_client/app/common/dataservice/dto/auditListResultDTO.model';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import CustomStore from 'devextreme/data/custom_store';
import { firstValueFrom } from '../../../utils/observableUtils';
import { LoadOptions } from 'devextreme/data';
import { isNullOrEmpty, isNullOrUndefined, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { ColumnMappingUtil, ColumnMetadata } from 'src/sm_client/app/components/tipBasicComponents/grid/columnMappingUtil.util';
import dxDataGrid, { ContentReadyEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { Router } from '@angular/router';

@Component({
    selector: 'audit-list',
    templateUrl: './auditList.html',
    standalone: true,
    imports: [TipPivotGridComponent, QueryBuilderComponent, GridComponent]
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
            public tipSharedSevice: TipSharedService,
            router: Router) {
        
        super('auditList', auditProcessService, domain, tipSharedSevice, notificationService, router);

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_LIST_GRID_CONTAINER;
        this.auditListGenericName = GRID_CONTAINERS_GENERIC_NAMES.AUDIT_LIST_GRID_GENERIC_NAME;
        this.pivotGridConfig = {};
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.qyeryButton = false;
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
        if (this.tipSharedService.navigationService.getCurrentParams().data) {
            this.passedQuery = this.tipSharedService.navigationService.getCurrentParams().data.params;
            // TODO: Fix hlog usage - $log.info("passedQuery: ", this.passedQuery);
        }
         
        this.subscribeToEventQueueService(this.domain, 'AM_RELOAD', () => {
            this.reloadGridData();
        });  

        this.subscribeToEventQueueService(this.domain, 'RECORD_REFRESHED', () => {
            this.refreshData();
        });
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
            this.setPwAdminAndLoadGridConfig();
            
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                this.setPwAdminAndLoadGridConfig();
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
        if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
			this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.auditListGridComponent);
			this.loadAuditList();
		} else if (this.domain.isRecordRefreshing) {
            this.refreshData();
            this.domain.isRecordRefreshing = false;
        } else if (this.domain.lastQuery  && !this.passedQuery) {
            this.refreshData();
        } else if (this.passedQuery) {
            this.loadAuditList(this.passedQuery);
            this.passedQuery = null;
        } else if (!isNullOrEmpty(this.domain.lastQuery)) {
            this.queryArg.autoLoad = false;
            this.loadAuditList(this.domain.lastQuery);
        }
    }

	setPwAdminAndLoadGridConfig(): void {
		this.setPwadmin().then((data) => {
			this.auditListGridConfig = this.listGridConfig();
		});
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
                // TODO: Fix hlog usage - $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the audit has no associated business rules for navigation");
                break;
        }
    }

    navigateToIdentificationTab(rowData: AuditListResultDTO) {
        let params = { "auditDTO": rowData, "fromState": this.fromState };
        // TODO: Fix hlog usage - $log.info('navigateToAuditIdentification', params);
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
            // TODO: Fix hlog usage - $log.info('onKeyDown', e.event.key);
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

        // TODO: Fix hlog usage - gridConfig.onInitNewRow = (e) => $log.info('onInitNewRow', e);                
      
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

    queryData(queryParams: QueryParamsType) {
        this.domain.initGridStateInfo();
        this.domain.gridStateInfo.listQueryInitiated = true;
        this.domain.isPivotGridUpdated = false;
        this.loadAuditList(queryParams.params, queryParams.querySource);
    }

    loadAuditList(params?: QueryBuilderQueryType, qsource?: QuerySourceType) {
        if (!isNullOrUndefined(qsource) && qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }

		if (isObjectNullOrEmpty(params)) {
            params = { queryType: 'AM', rStatus: 'A', conditions: '{}' };
        }

        this.domain.isPivotGridUpdated = false;
        this.domain.lastQuery = params;

        if (this.auditListGridComponent && this.auditListGridComponent.getGridInstance() && !listNullOrEmpty(this.auditListGridComponent.getGridInstance().getCombinedFilter())) {
            let loadoption = {filter: this.auditListGridComponent.getGridInstance().getCombinedFilter()};
            params.loadOptions = this.auditListGridComponent.extractValidLoadOptionsAsPlainObject(loadoption);
        }

        if (params) {
            params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
         //   $log.info(`queryNcList start: ${new Date().getTime() - this.domain.startMs}`);          

            this.setupCustomStoreForQuery(params);
        }
    }

    setupCustomStoreForQuery(params: QueryBuilderQueryType) {
		this.customStore = this.auditListGridComponent.setupCustomStoreForQuery("amsn", params, (params) => this.performListQuery(params));
	}

    performListQuery(params: QueryBuilderQueryType, isPivotGridQuery: boolean = false) {
            return firstValueFrom(this.auditListService.queryAuditList(params)).then(data => {
                // $log.info(`queryNcList received: ${new Date().getTime() - this.domain.startMs}`);
                // $log.info('loadNcListGrid Received: ', data);
                if (data.message && data.messageType != "INFO") {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (!isPivotGridQuery) {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    this.domain.setQuery(params);
					const datagrid = this.auditListGridComponent.getGridInstance();
					this.domain.gridStateInfo.pageData.set(datagrid.pageIndex(), data.auditResponseDTO ? data.auditResponseDTO : []);
                    this.auditListGridComponent.updateSelectedRowIndex(datagrid.pageIndex());
					this.domain.currentGridResults = data.auditResponseDTO;
                }

				return Promise.resolve( {
					"data":       data.auditResponseDTO ?? [],
					"totalCount": data.totalCount ?? 0
				});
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
        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.getListGridCurrentPageResults(), columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource() {
        const params: QueryBuilderQueryType = {...this.domain.lastQuery, isAllDataRequired: true, requireTotalCount: false};
		
		this.performListQuery(params, true).then((data) => {
			this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(data.data, this.buildAdditionalGridColumns());
		});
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
		const allSelectedRows = this.domain.getAllSelectedListRows();
        if (dataGrid && shouldUpdateDatagrid) {
            if (allSelectedRows && allSelectedRows.length > 1) {
                dataGrid.selectRows(allSelectedRows, false);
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

}// Missing CommonModule export
