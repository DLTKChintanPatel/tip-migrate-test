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
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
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

    @ViewChild(GridComponent) auditListGridComponent: GridComponent;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;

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
        } else if (this.domain.getAuditList().length > 0) {
            this.domain.auditListGridData = this.domain.getAuditList();
            this.mapSource = new DataSource({
                "store":    this.domain.auditListGridData,
                "paginate": false
            });
            setTimeout(() => {
                this.setPivotGridConfig();
            }, 100);
        } else {
            this.refreshData();
        }
        this.checkRecordLockStatusForRefreshingList(this.domain.currentGridResults[this.domain.currentAuditRecordIndex].amsn);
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
        this.gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer, true);
        this.gridConfig.columns = this.auditListService.getAuditListGridColumns(this.vari[0]);
        if (!this.domain.getAmPwadmin() || this.domain.getAmPwadmin().alwProcessGridExport == 'F') {
            this.gridConfig.export = {
                "enabled":                 false,
                "allowExportSelectedData": false
            };
        }
        this.gridConfig.selection = {
            mode: 'multiple',
            allowSelectAll: true,
            showCheckBoxesMode: 'always'
        };
        this.gridConfig.columnAutoWidth = true;
        this.gridConfig.wordWrapEnabled = true;
        this.gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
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
            this.domain.allSelectedListRows = e.selectedRowsData;
            GridHelper.scrollToSelectedListRowStandard(this.auditListGridComponent.getGridInstance());
        };
        this.gridConfig.onRowClick = (e) => {
            $log.info('onRowClick');

            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentAuditRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                this.domain.setSelectedListRow(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
                this.domain.setAuditIdentificationParams(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
                this.setHeaderInfo(e.data);
                e.component.selectRowsByIndexes( [e.rowIndex] );
                if (gridDoubleClick(e)) {
                    this.navigateBasedOnStatus(e.data);
                }
            }
        };

        let superOnContentReady = this.gridConfig.onContentReady;
        this.gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady');
            let dataGrid = this.auditListGridComponent.getGridInstance();
            let filter = dataGrid.getCombinedFilter();
            $log.info('filter', filter);
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            if (this.mapSource) {
                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);
                this.domain.setCurrentGridResults((this.mapSource.store() as any)._array.slice());
            }

            let lastSelectedRow = this.domain.getSelectedListRow();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && lastSelectedRow == null) {
                e.component.selectRowsByIndexes([0]);
                if (e.component.getSelectedRowsData()[0]) {
                    this.domain.currentAuditRecordIndex = 0;
                    this.domain.setAuditIdentificationParams(e.component.getSelectedRowsData()[0]);
                    this.setHeaderInfo(e.component.getSelectedRowsData()[0]);
                    this.domain.setSelectedListRow(e.component.getSelectedRowsData()[0]);
                }
            } else if (lastSelectedRow) {
                let rowIndex = e.component.getRowIndexByKey(lastSelectedRow);
                e.component.selectRowsByIndexes([rowIndex]);
                this.setHeaderInfo(lastSelectedRow);
                this.domain.currentAuditRecordIndex = this.domain.currentGridResults.indexOf(lastSelectedRow);
                this.domain.setSelectedListRow(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
                this.domain.setAuditIdentificationParams(this.domain.currentGridResults[this.domain.currentAuditRecordIndex]);
            }
            if (this.mapSource && (filter || sortOptions)) {
                this.mapSource.load()
                    .then((items) => {
                        $log.info('My filtered datasource', items);
                        this.domain.setCurrentGridResults(items);
                        if (!this.firstLoad && this.domain.currentAuditRecordIndex > -1) {
                            this.domain.currentAuditRecordIndex = 0;
                            this.setRecord(this.domain.getCurrentGridResults()[this.domain.currentAuditRecordIndex]);
                            this.changeSelectedRow();
                        } else {
                            this.firstLoad = false;
                        }
                    });
            }
        };

        this.gridConfig.onKeyDown = (e) => {
            $log.info('onKeyDown', e.event.key);
            switch ( e.event.key ) {
                case "Enter":
                    e.handled = true;

                    break;
            }
        };

        this.gridConfig.stateStoring = this.auditListGridHelper.initGridStateStoring();
        this.gridConfig.toolbar = this.auditListGridHelper.getToolBarConfig(this.gridConfig.columns);
        this.gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        this.gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));
    }

    queryData(queryParams: QueryParamsType) {
        this.loadAuditList(queryParams.params, queryParams.querySource);
    }

    loadAuditList(params: QueryBuilderQueryType, qsource?: QuerySourceType) {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        this.domain.currentAuditRecordIndex = 0;
        this.domain.lastQuery = params;
        params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
        if (params) {
            this.auditListService.queryAuditList(params).subscribe(data => {
                $log.info('loadAuditList Received: ', data);
                if (data.message && data.messageType != "INFO") {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    this.pivotGridConfig = {};
                    this.loadPivotGrid = false;
                    this.domain.clearAndInitiate(false);
                    this.domain.setQuery(params);
                    this.domain.auditListGridData = data.auditResponseDTO;
                    this.mapSource = new DataSource({
                        "store":    this.domain.auditListGridData,
                        "paginate": false
                    });
                    if (this.domain.auditListGridData) {
                        this.domain.setAuditList(this.domain.auditListGridData);
                        if (this.domain.auditListGridData.length > 0) {
                            this.domain.setSelectedListRow(null);
                            this.domain.currentAuditRecordIndex = 0;
                            this.domain.setSelectedListRow(this.domain.auditListGridData[0]);
                        } else {
                            this.clearHeaderInfo();
                        }
                        if (this.domain.auditListGridData.length == 1 && params.previewQuery != true) {
                            this.domain.currentAuditRecordIndex = 0;
                            let record = this.domain.auditListGridData[0];
                            this.domain.setSelectedListRow(record);
                            if(!this.domain.isRecordRefreshing) {
                                this.navigateBasedOnStatus(record);
                            }
                            this.domain.isRecordRefreshing = false;
                        }
                    }
                    setTimeout(() => {
                        if (this.tipSharedService.stateInfoService.getCurrentState().includes('auditlist')) {
                            this.loadPivotGrid = true;
                            this.buildAdditionalGridColumns();
                            this.setPivotGridConfig();
                            this.setPivotGridConfig();
                        }
                    }, 100);
                    $log.info('RESULTS: ', this.domain.auditListGridData);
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
        this.domain.auditListGridData = this.domain.getCurrentGridResults();
        this.changeSelectedRow();
    }

    changeSelectedRow() {
        let dataGrid = this.auditListGridComponent.getGridInstance();
        dataGrid.selectRows([this.domain.selectedListRow], false);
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
}
