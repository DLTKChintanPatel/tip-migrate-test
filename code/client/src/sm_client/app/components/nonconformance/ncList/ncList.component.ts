import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { NonconformanceCommonController } from '../nonconformanceCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import NonconformanceDomain from '../nonconformance.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.svc';
import { NcListService } from './ncList.service';
import NonconformanceService from '../nonconformance.service';
import $log from 'hlog'
import { TipPivotGridConfig } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import { NcPwadmin } from 'src/sm_client/app/common/dataservice/domain/ncPwadmin.model';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipPivotGridHelper } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { TipPivotGridComponent } from '../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryConditionType, QueryParamsType, QuerySourceType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { NcSQMListDTO } from 'src/sm_client/app/common/dataservice/dto/ncSQMListDTO.model';
import { NcTypeExtDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model';
import DataSource from 'devextreme/data/data_source';
import lodash from 'lodash';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { generateRecordLockInfoMessage } from "../../../utils/recordLockUtils";
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { NcMultipleNcsnRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ncMultipleNcsnRequestDTO.model';
import dxDataGrid, { RowPreparedEvent } from 'devextreme/ui/data_grid';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LocationFindFormComponent, LocationFindFormEvent } from '../../common/findFormAngular/locationFindForm/locationFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from '../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import moment from "moment";
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { MassReassCommForNcCaComponent } from '../../common/massReassCommForNcCaAngular/massReassCommForNcCa.component';
import { MassRecordLockRequestDTO } from "src/sm_client/app/common/dataservice/dto/massRecordLockRequestDTO.model";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { CopyMultiNcFormComponent } from '../../common/copyMultiNcFormAngular/copyMultiNcForm.component';

@Component({
    templateUrl: './ncList.html',
    selector: 'nc-list'
})
export class NcListComponent extends NonconformanceCommonController implements OnInit, OnDestroy, AfterViewInit {

    passedQuery: any;
    filter: any = null;
    sortOptions: any = null;
    ncListGridContainer: string;
    ncListGenericName: string;
    internalUserOrAdmin: boolean;
    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    ncPwAdmin: NcPwadmin;
    selectedCheckedStatus: string = null;
    clickTimer: number = null;
    lastRowCLickedId: number = null;
    formattingConditions: any[] = [];
    loadPivotGrid: boolean;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    firstLoad: boolean;
    listViewType: string;
    queryButton: boolean;
    ncListGridConfig: TipGridConfig<NcSQMListDTO>;
    ncListGridHelper: GridHelper;
    @ViewChild(GridComponent) ncListGrid: GridComponent;
    autoLoad: boolean;
    addCol: {[key: string]: QueryBuilderField;};
    queryArg: QueryBuilderConfig;
    ncListGridData: NcSQMListDTO[];
    gridCanExport: boolean;
    ncTypeKeyList: Map<string, NcTypeExtDTO>;
    hidePhysicalAccountability: boolean;
    disablePhysicalAccountability: boolean;
    ncMapSource: DataSource;
    ncRowData: NcSQMListDTO;
    autoSelectFirst: boolean;
    physAcctStatus: string;
    physAcctObj: {locationCode?: string; loginId?: string; clearLocation?: boolean; paComments?: string; clearComments?: boolean};
    isDetailView: boolean;
    approvalPassword: string;
    paramsForRecLock: MassRecordLockRequestDTO;

    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    locationFormFrom: string;
    currentDate: Date;
    currentScope: NcListComponent;
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(element);
    }

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }

    massReassCommForNcCa = new LazyLoadedChildHelper<MassReassCommForNcCaComponent>();
    @ViewChild(MassReassCommForNcCaComponent) set massReassCommForNcCaInit(element: MassReassCommForNcCaComponent) {
        this.massReassCommForNcCa.componentSetter(element);
    }

    copyMultiNcForm = new LazyLoadedChildHelper<CopyMultiNcFormComponent>();
    @ViewChild(CopyMultiNcFormComponent) set copyMultiNcFormInit(element: CopyMultiNcFormComponent) {
        this.copyMultiNcForm.componentSetter(element);
    }

    constructor(public domain: NonconformanceDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService,
        public nonconformanceService: NonconformanceService, public ncListService: NcListService) {
		super('ncList', domain, tipSharedService, notificationService, nonconformanceService);
    

        this.ncListGridContainer = 'ncListGridContainer';
        this.ncListGenericName = this.enums.NONCONFORMANCE_LIST_GENERIC_NAME;
        this.internalUserOrAdmin = this.userData.restrictSupplier == null;
        this.ncPwAdmin = this.domain.pwAdmin;
        this.domain.setProcessEnabled(false);
        this.pivotGridContainer = this.enums.NC_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.NC_LIST_PIVOT_GENERIC_NAME;

        // Need to handle loading of grid differently when we're in sfeNonconformance vs nonconformance.
        //   In sfeNonconformance we want to load all NC's with the WO # on the current SFE WorkOrder.
        // Also want to force a reload of NC list when we switch back to NC from SFE
        let prevState = this.tipSharedService.stateInfoService.getPreviousState();
        if (this.domain.listGridLoadModule != this.getCurrentModule(this.tipSharedService.stateInfoService.getCurrentState()) 
            && (prevState.includes("sfenonconformance") || !prevState.includes("app.nonconformance"))) {
            this.domain.setNcList([]);
            this.domain.query = {};
            this.domain.sfeWorkOrder = {};
            this.domain.sfeOperation = {};
        }

        // as we add in more external links, we'll want to conditional assign of externalDomain
        if (this.domain.isShopFloorNc) {
            // TODO Migration -> after shop floor migration
            // this.domain.externalDomain = shopfloorexecutiondomain;
            if (this.domain.externalDomain) {
                this.domain.externalDomain.tab = 'NC';
                if (this.domain.externalDomain.sfeViewOnly) {
                    this.domain.userHasEditAccess = false;
                }
            }
        } else {
            this.domain.externalDomain = null;
        }

        if (this.domain.isShopFloorNc && this.domain.externalDomain 
            && this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65 != 'N' 
            && !this.objectIsEmpty(this.domain.externalDomain.selectedWorkOrderData)) {
            this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
        }

        this.loadPivotGrid = true;
        this.firstLoad = true;
        this.listViewType = 'summary';
        this.queryButton = false;
        

        this.autoLoad = (!listNullOrEmpty(this.domain.getNcList()) || this.passedQuery || this.isLineItemUpdate());
        this.addCol = {
            "showLine": { "val": false, "display": "SHOW_LINE_DET" },
            "showTrace": {"val": false, "display": "SHOW_TRACE"},
            "limitToLevelOne": {"val": undefined, "display": "LIMIT_TO_LEVEL_ONE"}
        };
        this.queryArg = {
            "queryType":    'NC',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     this.autoLoad,
            "addCol":       this.addCol
        };
        this.gridCanExport = false;
        this.userData = this.tipSharedService.dataService.getUser().getUserData();
        this.domain.setIsStateFromNcUIConfig(false);
        this.hidePhysicalAccountability = true;
        this.disablePhysicalAccountability = true;
        
    }

    ngOnInit(): void {
        super.onInit();
        this.currentScope = this;

        if (this.tipSharedService.uiRouter.globals.params.data) {
            this.passedQuery = this.tipSharedService.uiRouter.globals.params.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }
        this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            let ncTypeCode = this.domain.ncData.ncType;
            let ncTypeRevision = this.domain.ncData.ncTypeRev;
            this.changeSelectedRow();
            this.loadNCTypeObject(ncTypeCode, ncTypeRevision);
        });

        this.subscribeToEventQueueService(this.domain, "SFE_RECORD_CHANGED", () => {
            this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
            this.domain.setSelectedListRow(null);
            if (this.domain.query) {
                this.loadNcListGrid(this.domain.query);
            }
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.ncListGridHelper = new GridHelper(this.tipSharedService.dataService, this.ncListGridContainer, this.ncListGenericName, this.ncListGrid.getGridInstance());
        if (this.vari) {
            this.ncListGridConfig = this.listGetGridConfig();
        } else {
            this.tipSharedService.rootScope.$on('LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.dataService.returnLanguage();
                this.ncListGridConfig = this.listGetGridConfig();
            });
        }

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.dataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        
        this.ncListGridData = [];
        this.activate();
        if (this.domain.lastQuery && this.isLineItemUpdate() && !this.passedQuery && !this.domain.isShopFloorNc && this.domain.showLine) {
            this.refreshData();
        } else if (this.passedQuery) {
            this.loadNcListGrid(this.passedQuery);
            this.passedQuery = null;
        } else if (!listNullOrEmpty(this.domain.getNcList())) {
            this.ncListGridData = this.domain.getNcList();
            this.ncMapSource = new DataSource( {
                "store":    this.ncListGridData,
                "paginate": false,
                "pageSize": 8
            } );
            this.updatePivotDataSource();
            setTimeout(() => {
                this.buildAdditionalGridColumns();
            }, 0);
            this.domain.setCurrentGridResults(this.ncListGridData);
        } else {
            var params;
            if (!this.objectIsNullOrEmpty(this.domain.query)) {
                this.queryArg.autoLoad = false;
                params = this.domain.query;
                this.loadNcListGrid(params);
            }
        }
        if (!this.ncTypeKeyList) {
            this.ncTypeKeyList = new Map();
            this.getNcTypeKeyList();
        }
        // TODO MIgration -> after Condition Format
        // $scope.$on('CONDITIONFORMAT_READY', function (event, val) {
        //     setupConditionFormat(self, "NC");
        // });
    }

    getCurrentModule(current: string): string {
        // looking for root routing (nonconformance vs shopfloorexecution )
        //  ie. app.nonconformance.nclist to app.shopfloorexecution.sfenonconformance.sfenclist
        let s1 = current.split('.');
        return s1[1];
    }

    queryNc($event: QueryParamsType): void {
        this.loadNcListGrid($event.params, $event.querySource);
    }

    clearNcQuery(): void {
        this.domain.qfQuery = null;
    }

    getNcTypeKeyList(): void {
        this.nonconformanceService.getNcTypeList()
            .subscribe(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.ncTypeKeyList = new Map();
                    let typesProcessed = 0;
                    data.ncTypeList.forEach(code => {
                        typesProcessed++;
                        this.ncTypeKeyList.set(code.typeCode, code);
                        if (typesProcessed == data.ncTypeList.length && !listNullOrEmpty(this.domain.allSelectedListRows)) {
                            this.setPhysAcctButtons(this.domain.allSelectedListRows);
                        }
                    });
                }
            });
    }
    
    setGridOptions(): void {
        let datagrid = this.ncListGrid.getGridInstance();
        if (this.domain && this.domain.pwAdmin && this.domain.pwAdmin.alwProcessGridExport == 'T') {
            datagrid.option("export.enabled", true);
        } else {
            datagrid.option("export.enabled", false);
        }
        if (this.domain && this.domain.pwAdmin && this.domain.pwAdmin.alwProcessRptPrint == 'T') {
            datagrid.option("selection.mode", "multiple");
        } else {
            datagrid.option("selection.mode", "single");
        }
        datagrid.repaint();
    }

    drillDownAssignedTo(index: number): void {
        let datagrid = this.ncListGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].ASSIGNED_TO, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.ncWhoResp,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    drillDownAuthor(index: number): void {
        let datagrid = this.ncListGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].AUTHOR, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.ncInspector,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    drillDownCheckedInBy(index: number): void {
        let datagrid = this.ncListGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].CHECKED_IN_BY, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.checkedInBy,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    drillDownCheckedOutBy(index: number): void {
        let datagrid = this.ncListGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].CHECKED_OUT_BY, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.checkedOutBy,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    drillDownReleasedBy(index: number): void {
        let datagrid = this.ncListGrid.getGridInstance();
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].RELEASED_BY, {
                    drilldownType: this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.releasedBy,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    listGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.ncListGridContainer);
        gridConfig.columns = this.ncListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.height = 500;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('ncList onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);

            if (!listNullOrEmpty(this.domain.getNcList()) && this.firstLoad) {
                this.firstLoad = false;
                e.component.pageIndex(0);
                var lastSelectedRow = this.domain.getSelectedListRow();
                var keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes([0]);
                    this.ncRowData = e.component.getSelectedRowsData()[0];
                    this.domain.setSelectedListRow(this.ncRowData);
                    this.domain.ncDispositionHidden = this.ncPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(this.ncRowData);
                    this.domain.relatedNcTypeAllowsEdit = this.getNcTypeAllowEdit();
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                    this.domain.relatedNcTypeAllowsEdit = this.getNcTypeAllowEdit();
                }

                if (Object.keys(this.domain.getNcData()).length == 0) {
                    this.ncRowData = this.domain.selectedListRow;
                    this.domain.setSelectedListRow(this.ncRowData);
                    this.loadSelectedListRow(this.domain.selectedListRow);
                }

                if (this.ncListGridData && this.ncListGridData.length == 1 && (!this.domain.lastQuery || this.domain.lastQuery.previewQuery != true) 
                    && this.autoSelectFirst) {
                    this.autoSelectFirst = false;
                    this.listGridSelect(this.ncListGridData[0], true);
                }
            } 
            if (!listNullOrEmpty(this.domain.getNcList())) {
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                if (this.isNewFilterOrSortApplied(this.filter, newFilter, this.sortOptions, newSortOptions)) {
                    this.sortOptions = newSortOptions;
                    this.filter = newFilter;
                    if (this.ncMapSource) {
                        this.ncMapSource.filter(this.filter ? this.filter : null);
                        this.ncMapSource.sort(this.sortOptions ? this.sortOptions : null);
                        this.domain.setCurrentGridResults(this.ncMapSource.store() ? (this.ncMapSource.store() as any)._array : []);
                        let this_ = this;
                        if (newFilter || newSortOptions) {
                            this_.ncMapSource.load()
                                .then((items) => {
                                    $log.info('My filtered datasource', items);
                                    this.domain.setCurrentGridResults(items);
                                    if (!this.domain.selectedListRow || this.domain.currentGridResults.indexOf(this.domain.selectedListRow) < 0) {
                                        this.domain.currentNcRecordIndex = 0;
                                        this.domain.selectedListRow = this.domain.currentGridResults[0];
                                    }
                                    this.changeSelectedRow();
                                });
                        }
                    }
                }
            }
            e.component.endUpdate();
            $log.info(`ncList onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (!listNullOrEmpty(e.currentDeselectedRowKeys)) {
                super.unlockNc(e.currentDeselectedRowKeys[0].ncsn, true);
                if (this.domain.getNcData().ncsn == e.currentDeselectedRowKeys[0].ncsn) {
                    this.domain.clearSelectedData ();
                }
            }
            this.domain.allSelectedListRows = e.selectedRowsData;
            this.setPhysAcctButtons(this.domain.allSelectedListRows);
            this.listGridSelect(e.currentSelectedRowKeys[0], false);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
            // standard gridDoubleClick doesn't work, as we need both single & double click.
            // the only difference is whether or not we navigate to the new page
                if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;
                    // console.log('double');
                    if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                        this.listGridSelect(e.data, true);
                    }
                } else {
                    this.clickTimer = setTimeout(() => {
                        if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                            this.listGridSelect(e.data, false);
                        }
                    }, 350);
                }
                this.lastRowCLickedId = e.rowIndex;
            }
        };
        gridConfig.onInitNewRow = (e) => {
            $log.info('onInitNewRow', e);
        };
        gridConfig.onRowPrepared = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == 'data') {
                this.formatRows(e);
            }
        };
        gridConfig.stateStoring = this.ncListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.ncListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push({
            "location": "after",
            "widget":   "dxButton",
            "options":  {
                "hint":    this.vari[0].REFRESH,
                "icon":    "refresh",
                "onClick": () => {
                    this.refreshData();
                }
            }
        });
        gridConfig.toolbar.items.unshift({
            "location": "after",
            "widget":   "dxButton",
            "options":  {
                "hint":     this.vari[0].CONDITIONAL_FORMATTING,
                "disabled": false,
                "icon":     "fa fa-dashboard",
                "onClick":  function () {
                    this.openConditionalFormattingModal();
                },
            }
        });

        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));
        // Migration TODO will have to test
        // gridConfig.customizeExportData = (columns, rows) => {
        //     // this is a deprecated method, but continuing with this as system does not have ExcelJS package
        //     rows.forEach((row) => {
        //         if (row.rowType == 'data') {
        //             let rowValues = row.values;
        //             columns.forEach((column, i) => {
        //                 if (column.format && column.format.formatter) {
        //                     rowValues[i] = column.format.formatter(rowValues[i]);
        //                 }
        //             });
        //         }
        //     });
        // };
        return gridConfig;
    }

    openConditionalFormattingModal() {
        // TODO: Migration
        // openConditionFormat();
    }

    loadNcListGrid(params: QueryBuilderQueryType, qsource?: QuerySourceType) {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        this.domain.showLine = this.queryArg.addCol["showLine"].val as boolean;
        this.domain.lineItemUpdated = false;
        this.domain.lastQuery = params;
        if (params) {
            params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
            $log.info(`queryNcList start: ${new Date().getTime() - this.domain.startMs}`);
            this.ncListService.queryNcList(params as QueryRequestDTO).subscribe(data => {
                $log.info(`queryNcList received: ${new Date().getTime() - this.domain.startMs}`);
                $log.info('loadNcListGrid Received: ', data);
                if (data.message && data.messageType != "INFO") {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                    this.pivotGridConfig = {};
                    this.loadPivotGrid = false;
                    let datagrid = this.ncListGrid.getGridInstance();
                    datagrid.beginUpdate();
                    this.ncListGridData = data.ncList ? data.ncList : [];
                    this.updatePivotDataSource();
                    this.updateDateGridColumnsToMapSource();
                    this.ncMapSource = new DataSource({
                        "store":    this.ncListGridData,
                        "paginate": false,
                        "pageSize": 8
                    });
                    this.domain.setCurrentGridResults(this.ncListGridData);
                    this.domain.pwAdmin = data.ncPwadmin;
                    this.ncPwAdmin = data.ncPwadmin;
                    this.setGridOptions();
                    this.domain.setNcList(this.ncListGridData);
                    this.domain.currentNcRecordIndex = 0;
                    this.domain.setSelectedListRow(null);
                    this.ncRowData = null;
                    this.firstLoad = true;
                    this.domain.setNcData({});
                    if (this.ncListGridData && this.ncListGridData.length == 1 && params.previewQuery != true) {
                        this.autoSelectFirst = true;
                    }
                    datagrid.endUpdate();

                    setTimeout(() => {
                        this.loadPivotGrid = true;
                        this.setPivotGridConfig();
                    }, 100);
                }
                this.domain.listGridLoadModule = this.getCurrentModule(this.tipSharedService.stateInfoService.getCurrentState());
            });
        }
    }

    refreshData() {
        if (this.domain.lastQuery) {
            this.loadNcListGrid(this.domain.lastQuery);
        }
    }

    listGridSelect(rowData: NcSQMListDTO, navigateToPage: boolean): void {
        $log.info('listGridSelect', rowData);
        if (rowData && rowData.ncsn != this.domain.headerInfo.ncsn) {
            this.domain.currentNcRecordIndex = this.domain.currentGridResults.indexOf(rowData);
            this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentNcRecordIndex];
            this.domain.setSelectedListRow(rowData);
            this.changeSelectedRow();
            this.domain.setNcType({});
            this.domain.ncTypeObject = null;
            setTimeout(() => {
                let request = {
                    "loginId":        this.userData.loginId,
                    "businessUnit":   this.userData.businessUnit,
                    "ncsn":           rowData.ncsn,
                    "ncnumber":       rowData.ncNumber,
                    "securityGroups": this.userData.securityGroups,
                    "isNcViewOnly":   rowData.isNcViewOnly
                };
                this.nonconformanceService.getNcRecord(request)
                    .subscribe(data => {
                        if (!data.message || data.messageType === 'INFO') {
                            this.domain.setNcData(data);
                            super.setHeaderInfo(data.ncRecord);
                            this.domain.relatedNcTypeAllowsEdit = this.getNcTypeAllowEdit();
                            this.clearSelectedLetterAndLine();
                            if (data.ncRecord) {
                                this.loadNCTypeObject(data.ncRecord.ncType, data.ncRecord.ncTypeRev, navigateToPage, rowData);
                            }
                        }
                    });
            }, 600);
        }
    }

    loadNCTypeObject(ncType: string, ncTypeRev: number, navigateToPage?: boolean, rowData?: NcSQMListDTO): void {
        let params = {
            "typeCode":     ncType,
            "businessUnit": this.userData.businessUnit,
            "typeRev":      ncTypeRev
        };
        this.ncListService.nonconformanceGetNcType(params)
            .subscribe( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.setNcType(data.ncType);
                    this.domain.ncTypeObject = data.ncType;
                    if (navigateToPage && rowData) {
                        this.navigateToIdentificationTab(rowData);
                    }
                }
            });
    }

    loadSelectedListRow(selectedListRow: NcSQMListDTO): void {
        $log.info("loadSeletedListRow");
        if (selectedListRow) {
            let request = {
                "loginId":        this.userData.loginId,
                "businessUnit":   this.userData.businessUnit,
                "ncsn":           selectedListRow.ncsn,
                "ncnumber":       selectedListRow.ncNumber,
                "securityGroups": this.userData.securityGroups,
                "siteCode":       this.userData.restrictSupplierSite,
                "supplierNumber": this.userData.restrictSupplier,
                "isNcViewOnly":   true
            };
            this.nonconformanceService.getNcRecord(request)
                .subscribe(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setNcData(data);
                        this.clearSelectedLetterAndLine();
                        super.setHeaderInfo(data.ncRecord);
                        this.loadNCTypeObject(data.ncRecord.ncType, data.ncRecord.ncTypeRev);
                        this.lockStatusCheck(data.ncRecord.ncsn);
                    }
                });
        }
    }

    lockStatusCheck(ncsn: number): void {
        this.checkRecordLockStatus(ncsn).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.isLocked && data.lockedBy != this.userData.loginId) {
                    let warningMessage = generateRecordLockInfoMessage(this.vari, data);
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (this.notificationService) {
                        this.notificationService.subscribe("NC" + ncsn + this.userData.businessUnit, this);
                    }
                }
            }
        });
    }

    setPhysAcctButtons(e: NcSQMListDTO[]): void {
        // ncList.html uses selectedCheckedStatus == [x] to enable/disable buttons.
        //  All selected rows must match status or nothing is enabled
        this.selectedCheckedStatus = null;
        let elStatus = "";
        this.hidePhysicalAccountability = false;
        e.forEach(element => {
            // check status
            elStatus = (element.checkedStatus == null) ? "" : element.checkedStatus.toUpperCase();
            if (this.selectedCheckedStatus == null && element.physicalAccountability) {
                this.selectedCheckedStatus = elStatus;
            } else if (elStatus != this.selectedCheckedStatus || !element.physicalAccountability || element.ncStatus == "VD") {
                this.selectedCheckedStatus = "";
            }
            //check type for visibility
            let type = this.ncTypeKeyList[element.ncType];
            if (!type || !type.physicalAccountability || type.physicalAccountability != "T") {
                this.hidePhysicalAccountability = true;
            }
        });
    }

    createNcRecCopy() {
        this.copyMultiNcForm.loadComponent().then(element => {
            element.openCopyMultiNcForm();
        });
    }

    createNcRecCopyAllowed(): boolean {
        return this.domain.pwAdmin.allowMultipleNc == 'T' || this.domain.pwAdmin.allowCopyNc == 'T';
    }

    massCommentsReassignEnable(): boolean {
        return this.domain.pwAdmin.allowMassComments == 'T';
    }

    /**
     * TODO the commented code in checkoutDisabled, CheckInDisabled and unReleaseDisabled can be removed
     * once a security group setup is added for this purpose.
     * We do not want every user in the company to see these buttons.
     */
    checkOutDisabled(): boolean {
        return (this.selectedCheckedStatus != 'I');
    }

    checkInDisabled(): boolean {
        return (this.selectedCheckedStatus != 'O');
    }

    unReleaseDisabled(): boolean {
        return (this.selectedCheckedStatus != 'R');
    }

    checkOutSelected(): void {
        $log.info("checkOutSelected");
        this.physAcctStatus = "O";
        this.physAcctObj = {};
        showModal('#physicalAccountabilityConfirmation');
    }

    checkInSelected(): void {
        $log.info("checkInSelected");
        this.physAcctStatus = "I";
        this.physAcctObj = {};
        showModal('#physicalAccountabilityConfirmation');
    }

    releaseSelected(): void {
        $log.info("releaseSelected");
        this.physAcctStatus = "R";
        this.physAcctObj = {};
        showModal('#physicalAccountabilityConfirmation');
    }

    unReleaseSelected(): void {
        $log.info("unReleaseSelected");
        this.physAcctStatus = "U";
        this.physAcctObj = {};
        showModal('#physicalAccountabilityConfirmation');
    }

    massUpdatePhysAcct(): void {
        let status = this.physAcctStatus;
        let rows = this.ncListGrid.getGridInstance().getSelectedRowsData();

        if (!listNullOrEmpty(rows)) {
            let params: NcMultipleNcsnRequestDTO = {
                "loginId":       this.userData.loginId,
                "businessUnit":  this.userData.businessUnit,
                "checkedStatus": status,
                "locationCode":  this.physAcctObj.locationCode,
                "comments":      this.physAcctObj.paComments,
                "ncsn":          [],
            };

            rows.forEach(element => {
                params.ncsn.push(element.ncsn);
            });

            this.ncListService.updateNcPhysicalAccountability(params)
                .subscribe(data => {
                    if (data.message) {
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                        this.emptyHeaderInfo();
                        //clear past selected
                        this.domain.selectedListRow = null;
                        this.refreshData();
                    }
                });
        }
    }

    clearPhysComments(): void {
        this.physAcctObj.paComments = "";
    }

    clearPhysLocation(): void {
        this.physAcctObj.locationCode = "";
    }

    navigateToIdentificationTab(rowData: NcSQMListDTO): void {
        this.domain.ncDispositionHidden = this.ncPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(rowData);
        let params = { "ncDTO": rowData };
        $log.info('navigateToCaIdentification', params);
        this.navigateToIdentification(params);
    }

    isLowerThanWCL(rowData: NcSQMListDTO): boolean {
        return rowData && rowData.ncStatus != 'WCL' && rowData.ncStatus != 'CLS';
    }

    changeSelectedRow(): void {
        this.domain.ncDispositionHidden = this.ncPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(this.domain.selectedListRow);
        let dataGrid = this.ncListGrid.getGridInstance();
        if (dataGrid) {
            if (this.domain.allSelectedListRows && this.domain.allSelectedListRows.length > 1) {
                dataGrid.selectRows(this.domain.allSelectedListRows, false);
            } else {
                dataGrid.selectRows([this.domain.getSelectedListRow()], false);
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.currentGridResults.indexOf(this.domain.selectedListRow));
        }
        let ncData = this.domain.getNcData();
        let ncRec = ncData ? ncData.ncRecord : {};
        this.clearSelectedLetterAndLine();
        if (ncRec != undefined) {
            super.setHeaderInfo(ncRec);
        }
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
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

    updateListView(): void {
        this.isDetailView = (this.listViewType == 'detail');
    }

    loadSfeQuery(workOrder: string): void {
        if (this.domain.sfeWorkOrder != workOrder) {
            this.domain.sfeWorkOrder = workOrder;
            let params: QueryBuilderQueryType = {};
            let tempCondition: QueryConditionType = {};
            let crit = [ tempCondition ];

            params.queryType = "NC";
            tempCondition.columnValue = 121;
            tempCondition.operationValue = "1";
            tempCondition.criteriaValue = [this.domain.sfeWorkOrder.workOrder];
            let q = {
                "conditions": crit
            };
            params.conditions = JSON.stringify(q);
            params.ignoreSupplierRestriction = true;

            this.domain.setNcList([]);
            this.domain.currentGridResults = [];
            this.domain.query = params;
        }
        this.domain.sfeOperation = this.domain.externalDomain.currentOperationInfo;
        this.domain.sfeClockState = this.domain.externalDomain.sfeClockState;
        this.domain.externalCreateFlag = this.domain.externalDomain.currentOperationInfo.woOperationStepRecord 
            && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType == 'N' 
            && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C';
    }

    updateDateGridColumnsToMapSource(): void {
        var datagrid = this.ncListGrid.getGridInstance();
        var columnCount = datagrid.columnCount();
        var dateFields = [];

        for (var i = 0; i < columnCount; i++) {
            var column = datagrid.columnOption(i);
            if (column.dataType && (column.dataType == 'datetime' || column.dataType == 'date')) {
                dateFields.push(column.dataField);
            }
        }

        for (var j = 0; j < this.ncListGridData.length; j++) {
            for (var k = 0; k < dateFields.length; k++) {
                if (this.ncListGridData[j][dateFields[k]]) {
                    this.ncListGridData[j][dateFields[k]] = new Date(this.ncListGridData[j][dateFields[k]]);
                }
            }
        }
    }

    openMassCommentReass(): void {
        // TODO Migration: Mass Reassign
        // this.domain.findFormLoaded.massReassComm = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            // let selectRows = gridGetSelectedRowsDataAll(this.ncListGridContainer);
            let allSelectRows = this.ncListGrid.getGridInstance().getSelectedRowsData();
            let selectRows = this.arrayUnique(allSelectRows);
            if (!listNullOrEmpty(selectRows)) {
                let selectedRowData = [];
                this.paramsForRecLock = {
                    "recordLokingList": [],
                    "operationType":    "LOCK"
                };
                let recListForLockingRecord = [];
                for (let i = 0;i < selectRows.length;i++) {
                    let rec = {
                        "ncNumber":     selectRows[i].ncNumber,
                        "ncsn":         selectRows[i].ncsn,
                        "ncStatus":     selectRows[i].ncStatus,
                        "businessUnit": selectRows[i].businessUnit,
                        "ncWhoResp":    selectRows[i].ncWhoResp
                    };
                    let rec2 = {
                        "lockSN":       selectRows[i].ncsn,
                        "moduleCode":   "NC",
                        "businessUnit": selectRows[i].businessUnit,
                        "loginId":      this.userData.loginId
                    };
                    selectedRowData.push(rec);
                    recListForLockingRecord.push(rec2);
                }
                this.paramsForRecLock.recordLokingList = recListForLockingRecord;
                this.ncListService.massLockRecords(this.paramsForRecLock);
                this.massReassCommForNcCa.loadComponent().then(element => {
                    element.openMassReassCommForNcCa("NC", selectedRowData);
                });
            }
        }, 0);
    }

    arrayUnique(arr: any[]): any[] {
        return arr.filter((item, index) => arr.indexOf(item) >= index);
    }

    cancelMassReassComm() {
        //TODO Migration: Mass Reassign
        this.paramsForRecLock.operationType = "UNLOCK";
        this.ncListService.massLockRecords(this.paramsForRecLock).subscribe();
    }

    isLineItemUpdate(): boolean {
        return this.domain.lineItemUpdated;
    }

    openLocationForm(): void {
        hideModal('#physicalAccountabilityConfirmation');
        this.locationFindForm.loadComponent().then(element => {
            this.locationFormFrom = "iden";
            element.showFindForm({}, false);
        });
    }

    locationFindFormGridClickOK(selectedRow: LocationFindFormEvent): void {
        this.physAcctObj.locationCode = selectedRow[0].locateCode;
        showModal('#physicalAccountabilityConfirmation');
    }

    locationFindFormClickCancel(): void {
        showModal('#physicalAccountabilityConfirmation');
    }

    openLoginIdFindForm(): void {
        hideModal('#physicalAccountabilityConfirmation');
        this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm({}, false);
        });
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent): void {
        this.physAcctObj.loginId = rows[0].loginId;
        this.verifyLogin();
    }

    loginIdFindFormGridClickCancel(): void {
        showModal('#physicalAccountabilityConfirmation');
    }

    verifyLogin(): void {
        if (this.physAcctObj.loginId != "" && this.physAcctObj.loginId != undefined && this.physAcctObj.loginId != this.userData.loginId) {
            hideModal('#physicalAccountabilityConfirmation');
            showModal('#changeApprovalModel');
        } else {
            hideModal('#physicalAccountabilityConfirmation');
        }
    }

    changeApproval(): void {
        if ( !this.physAcctObj.loginId && !this.approvalPassword ) {
            this.tipSharedService.messageDialogBoxService.show("Please enter a valid login and Password combination before continuing.", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let params = {
                "loginid":            this.physAcctObj.loginId,
                "passwd":             this.approvalPassword,
                "businessUnit":       this.userData.businessUnit,
                "responsibleForAppr": this.physAcctObj.loginId,
                "userChanged":        true,
            };
            this.ncListService.validateApprovedGrp(params)
                .subscribe(data => {
                    $log.info( 'Received: ', data );
                    if ( data.message ) {
                        hideModal('#changeApprovalModel');
                        this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.approvalModalClear();
                    } else {
                        if (data.isValid == true) {
                            hideModal('#changeApprovalModel');
                            showModal('#physicalAccountabilityConfirmation');
                        } else {
                            this.approvalModalClear();
                            showModal('#changeApprovalModel');
                        }
                    }
                });
        }
    }

    approvalModalClear(): void {
        this.physAcctObj.loginId = "";
        this.approvalPassword = "";
    }

    approvalModalCancel(): void {
        this.physAcctObj.loginId = "";
        showModal('#physicalAccountabilityConfirmation');
    }

    // TODO Migration: need to move condition format related codes to condition format util
    formatRows(e: RowPreparedEvent): void {
        $log.info("formatRows", e);
        if (e.rowType == 'data') {
            for (let i = 0; i < this.formattingConditions.length; i++) {
                let cf = this.formattingConditions[i];
                if ( cf.enabled == 'T') {
                    let appliesToRow = this.processFormatGroup(cf.details, e.data);
                    //If condition conflicts with each other than later condition will override previous condition
                    if (appliesToRow && cf.fillColor) {
                        e.rowElement.style.background = cf.fillColor;
                        e.rowElement.classList.remove("dx-row-alt");
                    }
                    if (appliesToRow && cf.textColor) {
                        e.rowElement.style.color = cf.textColor;
                    }
                }
            }
        }
    }

    processFormatGroup(group: any, data: NcSQMListDTO): boolean {
        $log.info("processFormatGroup", group);
        let relation = group.relation;
        let conditions = group.conditions;
        if (relation == 'AND') {
            for (let i = 0; i < conditions.length; i++) {
                let obj = conditions[i];
                let res: boolean;
                if (obj.conditions) {
                    res = this.processFormatGroup(obj, data);
                } else {
                    res = this.processFormatCriteria(obj, data);
                }
                if (!res) {
                    return false;
                }
            }
            return true;
        } else {
            for (let i = 0; i < conditions.length; i++) {
                let obj = conditions[i];
                let res: boolean;
                if (obj.conditions) {
                    res = this.processFormatGroup(obj, data);
                } else {
                    res = this.processFormatCriteria(obj, data);
                }
                if (res) {
                    return true;
                }
            }
            return false;
        }
    }

    nextEscDateProcess(lval: string, compare: string, rarr: any[]): boolean {
        let res = false;
        for (let i = 0; i < rarr.length; i++) {
            let val = rarr[i];
            this.currentDate = new Date();
            this.currentDate.setHours(0, 0, 0, 0);
            let currentDate = moment(dateToFrmtDate(this.currentDate));
            let expirationDate = moment(dateToFrmtDate(lval)).toDate();
            let updatedDate = currentDate.add(val, 'days').toDate();
            switch (compare) {
                case "EQUALS2":
                    if (currentDate.add(val, 'days').isSame(expirationDate, 'day')) {
                        return true;
                    }
                    break;
                case "NOTEQ2":
                    if (!currentDate.add(val, 'days').isSame(expirationDate, 'day')) {
                        return true;
                    }
                    break;
                case "GTEQ2":
                    if (updatedDate <= expirationDate) {
                        return true;
                    }
                    break;
                case "LTEQ2":
                    if (updatedDate >= expirationDate ) {
                        return true;
                    }
                    break;
                default:
                    break;
            }
        }
        return res;
    }

    numberProcess(lval: string, compare: string, rarr: any[]): boolean {
        let res = false;
        for (let i = 0; i < rarr.length; i++) {
            let val = rarr[i];
            switch (compare) {
                case "EQUALS":
                    if (lval == val) {
                        res = true;
                    }
                    break;
                case "NOTEQ":
                    if (lval != val) {
                        res = true;
                    }
                    break;
                case "GTEQ":
                    if (lval >= val) {
                        res = true;
                    }
                    break;
                case "LTEQ":
                    if (lval <= val) {
                        res = true;
                    }
                    break;
                default:
                    break;
            }
        }
        return res;
    }

    processFormatCriteria(crit: any, data: NcSQMListDTO): boolean {
        $log.info("processFormatCriteria: ", crit, data);
        let arr = crit.criteriaValue;
        if (isNullOrUndefined(arr)) {
            return false;
        }
        switch (crit.columnValue) {
            case "ncNextEscDate":
                if (data.nextEscDate) {
                    for (let i = 0; i < arr.length; i++) {
                        let val = arr[i];
                        if (data.nextEscDate) {
                            data.nextEscDate = dateToFrmtDate(data.nextEscDate);
                            return this.nextEscDateProcess(data.nextEscDate, crit.operationValue, arr);
                        }
                    }
                } else {
                    return false;
                }
                break;
            case "ncPriority":
                if (data.ncDocumentPriority) {
                    return this.numberProcess(data.ncDocumentPriority, crit.operationValue, arr);
                } else {
                    return false;
                }
            case "ncStatus":
                if (data.ncStatus) {
                    let obj = arr.find(function (o) {
                        return o == data.ncStatus;
                    });
                    switch (crit.operationValue) {
                        case "INLIST6":
                            if (obj) {
                                return true;
                            } else {
                                return false;
                            }
                        case "NOTINLIST6":
                            if (obj) {
                                return false;
                            } else {
                                return true;
                            }
                        default:
                            break;
                    }
                }
                return false;
            default:
                return false;
        }
    }

    setPivotGridConfig(): void {
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.ncListGrid.getGridInstance();
        let columns = this.ncListService.getListGridColumns(this.vari[0]);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.ncListGridData, columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource() {
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.ncListGridData,
            this.buildAdditionalGridColumns());
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                if (transitionInfo) {
                    this.goingToStateWithoutSaving = transitionInfo.goingToState;
                    this.goingToStateParam = transitionInfo.goingToStateParams;
                    if (this.domain.isShopFloorNc &&
                        !this.alreadyWarnedForClockOn &&
                        (this.goingToStateWithoutSaving.includes("app.shopfloorexecution.sfenonconformance"))) {
                            this.doExtendChecks = true;
                            this.domain.tipSfeClockComponent.loadComponent().then(element => {
                                element.runClockOn( this.userData.loginId, this.domain.externalDomain, this).then(result => {
                                    this.alreadyWarnedForClockOn = true;
                                    if (result.clockedOn) {
                                        this.getClockState();
                                    }
                                    setTimeout(() => {
                                        this.tipSharedService.uiRouter.stateService.go(this.goingToStateWithoutSaving, this.goingToStateParam);
                                    }, 100);
                                });
                            });
                            break;
                    } else {
                        super.cleanup();
                        $log.info("goingtostate=", transitionInfo.goingToState);
                        // this.saveData();
                        if ((!transitionInfo.goingToState.includes("app.nonconformance"))) {
                            if (this.domain.getNcData() && this.domain.getNcData().ncsn > 0) {
                                this.unlockNc(this.domain.getNcData().ncsn, true);
                            }
                        }
                    }
                    break;
                }
            case "tip:download":
                break;
            case "unloadHandler": {
                break;
            }
            case "tip:logout": {
                $log.info("unloadHandler");
                super.cleanup();
                if (this.domain.getNcData() && this.domain.getNcData().ncsn > 0) {
                    this.unlockNc(this.domain.getNcData().ncsn, true);
                }
                break;
            }
        }
        return true;
    }
}
