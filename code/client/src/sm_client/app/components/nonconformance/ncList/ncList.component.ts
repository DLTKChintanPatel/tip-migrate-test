import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { NonconformanceCommonController } from '../nonconformanceCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import NonconformanceDomain from '../nonconformance.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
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
import dxDataGrid, { ContentReadyEvent, RowClickEvent, RowPreparedEvent, SelectionChangedEvent } from 'devextreme/ui/data_grid';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LocationFindFormComponent, LocationFindFormEvent } from '../../common/findFormAngular/locationFindForm/locationFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from '../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { CleanUpEvents, StateTransitionInfo } from '../../baseComponent.controller';
import { MassReassCommForNcCaComponent, MassReassCommForNcCaEvent } from '../../common/massReassCommForNcCaAngular/massReassCommForNcCa.component';
import { MassRecordLockRequestDTO } from "src/sm_client/app/common/dataservice/dto/massRecordLockRequestDTO.model";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { CopyMultiNcFormComponent } from '../../common/copyMultiNcForm/copyMultiNcForm.component';
import { TipConditionFormatComponent } from '../../tipBasicComponents/tip-condition-format/tip-condition-format.component';
import { ConditionFormatColumn, ConditionFormatEvent } from '../../tipBasicComponents/tip-condition-format/tip-condition-format.types';
import { CONDITIONAL_FORMAT_COLUMN_MAP, CONDITIONAL_FORMAT_MODULE_NAMES } from '../../tipBasicComponents/tip-condition-format/tip-condition-format.enums';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution/shopFloorExecution.domain';
import { ShopFloorWorkOrderItem } from '../../shopFloorExecution/shopFloorExecution.types';
import { isNullOrEmpty, isNullOrUndefined, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { Nonconform } from 'src/sm_client/app/common/dataservice/domain/nonconform.model';
import { NonconformanceDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformanceDTO.model';
import { storeState } from 'src/sm_client/app/utils/tipUtils';
import CustomStore from 'devextreme/data/custom_store';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';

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
    clickTimer: any = null;
    lastRowCLickedId: number = null;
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
    massProcessEnable: boolean;
    massReverseEnable: boolean;
    pwAdminLoaded: Promise<boolean>;
	customStore: CustomStore;
	isExporting: boolean = false;
    lastSelectedRow: any;	
	isPivotGridUpdated: boolean = false;
	listQueryInitiated: boolean;
	selectionUpdated: boolean = false;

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

    @ViewChild(TipConditionFormatComponent) conditionFormatComponent: TipConditionFormatComponent;

    constructor(public domain: NonconformanceDomain, public tipSharedService: TipSharedService,
        public notificationService: NotificationService, public shopfloorexecutiondomain: ShopFloorExecutionDomain,
        public nonconformanceService: NonconformanceService, public ncListService: NcListService) {
		super('ncList', domain, tipSharedService, notificationService, nonconformanceService);    

        this.ncListGridContainer = 'ncListGridContainer';
        this.ncListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.NONCONFORMANCE_LIST_GENERIC_NAME;
        this.internalUserOrAdmin = this.userData.restrictSupplier == null;
        this.ncPwAdmin = this.domain.pwAdmin;
        this.domain.setProcessEnabled(false);
        this.pivotGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.NC_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.NC_LIST_PIVOT_GENERIC_NAME;

        // Need to handle loading of grid differently when we're in sfeNonconformance vs nonconformance.
        //   In sfeNonconformance we want to load all NC's with the WO # on the current SFE WorkOrder.
        // Also want to force a reload of NC list when we switch back to NC from SFE
        let prevState = this.tipSharedService.stateInfoService.getPreviousState();
        if (this.domain.listGridLoadModule != this.getCurrentModule(this.tipSharedService.stateInfoService.getCurrentState()) 
            && (prevState.includes("sfenonconformance") || !prevState.includes("app.nonconformance"))) {
            this.domain.setNcList([]);
            this.domain.lastQuery = {};
            this.domain.sfeWorkOrder = {};
            this.domain.sfeOperation = {};
        }

        this.listViewType = 'summary';
        this.queryButton = false;
        

        this.autoLoad = (!listNullOrEmpty(this.domain.getNcList()) || this.passedQuery || this.isLineItemUpdate()) ? false : true;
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
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.domain.setIsStateFromNcUIConfig(false);
        this.hidePhysicalAccountability = true;
        this.disablePhysicalAccountability = true;
        
    }

    ngOnInit(): void {
        super.onInit();
        this.currentScope = this;
        this.pwAdminLoaded = objectIsEmpty(this.domain.getPwAdmin()) ? this.getPwAdmin() : Promise.resolve(true);
		const fromState = lodash.get(this.tipSharedService, 'stateInfoService.stateInfo.previousState');

		this.listQueryInitiated  = false;
		this.selectionUpdated = false;
		this.isPivotGridUpdated = false;
		this.domain.isPivotGridUpdated = false;

        if (this.tipSharedService.uiRouter.globals.params.data) {
            this.passedQuery = this.tipSharedService.uiRouter.globals.params.data.params;
            this.domain.stateToReturn = this.passedQuery.stateToReturn ? this.passedQuery.stateToReturn : this.domain.stateToReturn;
            $log.info("passedQuery: ", this.passedQuery);
        }

		if(!isNullOrUndefined(this.domain.getSelectedListRow()) && !fromState.includes('nclist'))
		{
			this.lastSelectedRow = this.domain.getSelectedListRow();
		}

        this.subscribeToEventQueueService(this.domain, "NC_RECORD_CHANGED", () => {
            let ncTypeCode = this.domain.ncData.ncType;
            let ncTypeRevision = this.domain.ncData.ncTypeRev;
            this.changeSelectedRow(true);
            this.loadNCTypeObject(ncTypeCode, ncTypeRevision);
        });

        this.subscribeToEventQueueService(this.domain, "SFE_RECORD_CHANGED", () => {
            this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
            this.domain.setSelectedListRow(null);
            this.emptyHeaderInfo();
            if (this.domain.lastQuery) {
                this.loadNcListGrid(this.domain.lastQuery);
            }
        });

        this.subscribeToEventQueueService(this.domain, "SFE_RECORD_CHANGED", () => {
            this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
            this.domain.setSelectedListRow(null);
            this.emptyHeaderInfo();
            if (this.domain.lastQuery) {
                this.loadNcListGrid(this.domain.lastQuery);
            }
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
        this.ncListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.ncListGridContainer, this.ncListGenericName, this.ncListGrid.getGridInstance());
        if (this.vari) {
            this.ncListGridConfig = this.listGetGridConfig();
            this.pwAdminLoaded.then(() => {
                this.setGridOptions();
            });
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.angularDataService.returnLanguage();
                this.ncListGridConfig = this.listGetGridConfig();
                this.pwAdminLoaded.then(() => {
                    this.setGridOptions();
                });
            });
        }

        if (this.domain.isShopFloorNc && this.domain.externalDomain 
            && this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65 != 'N' 
            && !this.objectIsEmpty(this.domain.externalDomain.selectedWorkOrderData)) {
            this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
        }

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        
        this.ncListGridData = [];
        this.activate();
        if (this.domain.lastQuery && this.isLineItemUpdate() && !this.passedQuery && !this.domain.isShopFloorNc && this.domain.showLine) {
            this.refreshData();
        } else if (this.passedQuery) {
			this.listQueryInitiated = true;
            this.loadNcListGrid(this.passedQuery);
            this.passedQuery = null;
        } else if (!this.objectIsNullOrEmpty(this.domain.lastQuery)) {
            this.queryArg.autoLoad = false;
            this.loadNcListGrid(this.domain.lastQuery);
        }
        if (!this.ncTypeKeyList) {
            this.ncTypeKeyList = new Map();
            this.getNcTypeKeyList();
        }
        this.conditionFormatComponent.setupConditionFormat();
        this.lockStatusCheck(this.ncListGridData[this.domain.currentNcRecordIndex].ncsn);
    }

    getCurrentModule(current: string): string {
        // looking for root routing (nonconformance vs shopfloorexecution )
        //  ie. app.nonconformance.nclist to app.shopfloorexecution.sfenonconformance.sfenclist
        let s1 = current.split('.');
        return s1[1];
    }

    queryNc($event: QueryParamsType): void {
		this.listQueryInitiated = true;
		this.domain.isPivotGridUpdated = false;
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
                            this.setMassProcessAndReverseButtons(this.domain.allSelectedListRows);
                        }
                    });
                }
            });
    }
    
    setGridOptions(): void {
        let datagrid = this.ncListGrid.getGridInstance();
        if (this.domain && this.domain.pwAdmin && this.domain.pwAdmin.alwProcessGridExport == 'T') {
            datagrid.option("export.enabled", true);
            datagrid.option("export.allowExportSelectedData", true);
        } else {
            datagrid.option("export.enabled", false);
            datagrid.option("export.allowExportSelectedData", false);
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
        let gridConfig = GridComponent.getDefaultGridConfigWithPagination(this.customStore, this.ncListGridContainer, this.ncListGridHelper, true);
        gridConfig.columns = this.ncListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": this.domain.pwAdmin.alwProcessGridExport == 'T',
            "allowExportSelectedData": this.domain.pwAdmin.alwProcessGridExport == 'T'
        };
        gridConfig.height = 500;
        gridConfig.selection = {
            "mode": 'multiple'
        };

		const superOnIninitialized = gridConfig.onInitialized;
		gridConfig.onInitialized = (e) => {
			$log.info('ncList onContentReady', e);
			superOnIninitialized(e);
		}

        const superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('ncList onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);

			this.ncListGridContentReadyHandler(e);

            e.component.endUpdate();

            // storeState(e.component, this.domain.setGridSetting.bind(this.domain));
            // $log.info(`ncList onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };

        gridConfig.onSelectionChanged = (e) => this.ncListGridSelectionChangeHandler(e);
        gridConfig.onRowClick = (e) => this.ncListGridRowClickHandler(e);
        gridConfig.onInitNewRow = (e) => $log.info('onInitNewRow', e);                
        gridConfig.onRowPrepared = (e) => this.ncListGridRowPreparedHandler(e);
		
		gridConfig.onExporting = (e) => GridHelper.handleExporting(e, (value) => this.isExporting = value);
        gridConfig.toolbar = this.ncListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.unshift(GridHelper.getConditionFormatConfig(this.vari[0], this.openConditionalFormattingModal.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent, (() => this.openPivotGrid())));

        return gridConfig;
    }

	ncListGridSelectionChangeHandler(e: SelectionChangedEvent): void {
		$log.info('onSelectionChanged', e);
		if (!listNullOrEmpty(e.currentDeselectedRowKeys)) {
			super.unlockNc(e.currentDeselectedRowKeys[0], true);
			if (e.currentDeselectedRowKeys.includes(key => key == this.domain.getNcData().ncsn)) {
				this.domain.clearSelectedData ();
				this.emptyHeaderInfo();
			}

			this.domain.allSelectedListRows = this.domain.allSelectedListRows.filter(row => !e.currentDeselectedRowKeys.includes(key => row.ncsn === key));
		}

		this.setPhysAcctButtons(this.domain.allSelectedListRows);
		this.setMassProcessAndReverseButtons(this.domain.allSelectedListRows);

		const dataGrid = this.ncListGrid.getGridInstance();
		
		if (e.selectedRowsData.length >= 0) {
			const selectedRowData = e.selectedRowsData.length > 0 ? e.selectedRowsData[e.selectedRowsData.length - 1] : null;
			const visibleRows = dataGrid.getVisibleRows();
			if (selectedRowData) {
				this.domain.allSelectedListRows.push(selectedRowData);
				const rowIndex = visibleRows.findIndex(row => row.data.ncsn === selectedRowData.ncsn);
				if (rowIndex >= 0) {
					this.domain.currentNcRecordIndex = rowIndex;
					this.listGridSelect(selectedRowData, false);
				}
			}
		}
	}

	ncListGridRowClickHandler(e: RowClickEvent) {
		if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
            // standard gridDoubleClick doesn't work, as we need both single & double click.
            // the only difference is whether or not we navigate to the new page
                if (this.clickTimer && this.lastRowCLickedId === e.rowIndex) {
                    clearTimeout(this.clickTimer);
                    this.clickTimer = null;
                    this.lastRowCLickedId = e.rowIndex;

                    if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                        this.listGridSelect(e.data, true);
                    }
                } else {
                    this.lastRowCLickedId = e.rowIndex;
                    this.clickTimer = setTimeout(() => {
                        if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                            this.listGridSelect(e.data, false);
                        }
                    }, 350);
                }

				e.component.selectRowsByIndexes([e.rowIndex]);
				this.domain.allSelectedListRows = Array.of(e.data);
                this.lastRowCLickedId = e.rowIndex;
            }
	}

	ncListGridContentReadyHandler(e) {
		const dataGrid = e.component;
		
		this.domain.currentPageIndex = dataGrid.pageIndex();
		this.domain.pageSize = dataGrid.pageSize();
		this.domain.pageCount = dataGrid.pageCount();
		this.domain.totalCount =  dataGrid.totalCount();

		if (this.listQueryInitiated) {
			if(this.domain.currentPageIndex === 0) {
				this.listQueryInitiated = false;

				setTimeout(() => {
					e.component.selectRowsByIndexes([0]);
					this.ncRowData = e.component.getSelectedRowsData()[0];
					this.domain.setSelectedListRow(this.ncRowData);
					this.loadSelectedListRow(this.domain.selectedListRow);
					this.domain.allSelectedListRows = Array.of(this.domain.selectedListRow);
				}, 100);
			} else {				
				e.component.pageIndex(0);
			}
		} else if (!listNullOrEmpty(this.domain.allSelectedListRows) && !this.selectionUpdated) {
			this.selectionUpdated = true;
			// const visibleRowKeys = dataGrid.getVisibleRows().map(visibleRow => visibleRow.data.ncsn);
			// const selectedRowKeys = this.domain.allSelectedListRows.filter(row => visibleRowKeys.includes(row.ncsn)).map(row => row.ncsn);
			// const currentSelectedKeys = dataGrid.getSelectedRowKeys();
			// const selectedRowIndexes = selectedRowKeys.map(key => e.component.getRowIndexByKey(key));
			const selectedRowKeys = this.domain.allSelectedListRows.map(row => row.ncsn);
			dataGrid.selectRows(selectedRowKeys, false);
		}

		if (Object.keys(this.domain.getNcData()).length == 0) { 
			this.ncRowData = this.domain.selectedListRow;
			this.loadSelectedListRow(this.domain.selectedListRow);
		}

		if (this.ncListGridData && this.ncListGridData.length == 1 && (!this.domain.lastQuery || this.domain.lastQuery.previewQuery != true)
			&& this.autoSelectFirst) {
			this.autoSelectFirst = false;
			if(!this.domain.isRecordRefreshing) {
				this.listGridSelect(this.ncListGridData[0], true);
			} else {
				this.listGridSelect(this.ncListGridData[0], false);
			}
		}

		// if (!listNullOrEmpty(this.domain.getNcList()) && this.firstLoad) {
		// 	this.firstLoad = false;
		// 	e.component.pageIndex(0); // 1

		// 	if(!listNullOrEmpty(this.domain.allSelectedListRows)) { // 2
		// 		e.component.selectRows(this.domain.allSelectedListRows, false);
		// 	}

		// 	const lastSelectedRow = this.domain.getSelectedListRow();
		// 	const keys = e.component.getSelectedRowKeys();

		// 	if (keys.length == 0 && lastSelectedRow == null) { // 1
		// 		e.component.selectRowsByIndexes([0]);
		// 		this.ncRowData = e.component.getSelectedRowsData()[0];
		// 		this.domain.setSelectedListRow(this.ncRowData);
		// 		this.domain.ncDispositionHidden = this.ncPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(this.ncRowData);
		// 		this.domain.relatedNcTypeAllowsEdit = this.getNcTypeAllowEdit();
		// 	} else if (lastSelectedRow) {
		// 		this.changeSelectedRow();
		// 		this.domain.relatedNcTypeAllowsEdit = this.getNcTypeAllowEdit();
		// 	}

		// 	if (Object.keys(this.domain.getNcData()).length == 0) { // 1 2
		// 		this.ncRowData = this.domain.selectedListRow;
		// 		this.domain.setSelectedListRow(this.ncRowData);
		// 		this.loadSelectedListRow(this.domain.selectedListRow);
		// 	}

		// 	if (this.ncListGridData && this.ncListGridData.length == 1 && (!this.domain.lastQuery || this.domain.lastQuery.previewQuery != true)  // 1 2
		// 		&& this.autoSelectFirst) {
		// 		this.autoSelectFirst = false;
		// 		if(!this.domain.isRecordRefreshing) {
		// 			this.listGridSelect(this.ncListGridData[0], true);
		// 		} else {
		// 			this.listGridSelect(this.ncListGridData[0], false);
		// 		}
		// 	}
		// } 


		// if (!listNullOrEmpty(this.domain.getNcList())) {
		//     let newFilter = e.component.getCombinedFilter();
		//     let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
		//     if (this.isNewFilterOrSortApplied(this.filter, newFilter, this.sortOptions, newSortOptions)) {
		//         this.sortOptions = newSortOptions;
		//         this.filter = newFilter;
		//         if (this.ncMapSource) {
		//             this.ncMapSource.filter(this.filter ? this.filter : null);
		//             this.ncMapSource.sort(this.sortOptions ? this.sortOptions : null);
		//             this.domain.setCurrentGridResults(this.ncMapSource.store() ? (this.ncMapSource.store() as any)._array : []);
		//             let this_ = this;
		//             if (newFilter || newSortOptions) {
		//                 this_.ncMapSource.load()
		//                     .then((items) => {
		//                         $log.info('My filtered datasource', items);
		//                         this.domain.setCurrentGridResults(items);
		//                         if (!this.domain.selectedListRow || this.domain.currentGridResults.indexOf(this.domain.selectedListRow) < 0) {
		//                             this.domain.currentNcRecordIndex = 0;
		//                             this.domain.selectedListRow = this.domain.currentGridResults[0];
		//                         }
		//                         this.changeSelectedRow();
		//                     });
		//             }
		//         }
		//     }
		// }
		if (this.userData && this.userData.showPartCost !== "T") {
			e.component.columnOption("ncPnCost", "visible", false);
			e.component.columnOption("partExtendedCost", "visible", false);
			e.component.columnOption('ncPnCost', 'showInColumnChooser', false);
			e.component.columnOption('partExtendedCost', 'showInColumnChooser', false);
		} 
	}

	ncListGridRowPreparedHandler(e: RowPreparedEvent) {
		$log.info('onRowPrepared', e);

		if (e.rowType == 'data') {
			this.formatRows(e);
		} 
	}

    openConditionalFormattingModal() {
        this.conditionFormatComponent.openConditionFormat();
    }

    loadNcListGrid(params: QueryBuilderQueryType, qsource?: QuerySourceType) {
        if (!isNullOrEmpty(qsource) && qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        this.domain.showLine = this.queryArg.addCol["showLine"].val as boolean;
        this.domain.lineItemUpdated = false;
        this.domain.lastQuery = params;
        if (params) {
            params.supplierSiteCodeMap = this.userData.supplierSiteCodeMap;
            $log.info(`queryNcList start: ${new Date().getTime() - this.domain.startMs}`);          

			this.setupCustomStoreForQuery(params);
        }
    }

	performNcListQuery(params: QueryBuilderQueryType, isPrivotGridQuery: boolean = false) {
		return firstValueFrom(this.ncListService.queryNcList(params as QueryRequestDTO)).then(data => {
			$log.info(`queryNcList received: ${new Date().getTime() - this.domain.startMs}`);
			$log.info('loadNcListGrid Received: ', data);
			if (data.message && data.messageType != "INFO") {
				this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
			} else if (!isPrivotGridQuery) {
				if (data.message) {
					this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
				}
				const datagrid = this.ncListGrid.getGridInstance();
				datagrid.beginUpdate();

				this.ncListGridData = data.ncList ? data.ncList : [];
				this.updateDateGridColumnsToMapSource();
				this.ncMapSource = new DataSource({
					"store":    this.ncListGridData,
				});
				this.domain.setCurrentGridResults(this.ncListGridData);
				this.domain.pwAdmin = data.ncPwadmin;
				this.ncPwAdmin = data.ncPwadmin;
				this.setGridOptions();
				this.domain.setNcList(this.ncListGridData);
				this.ncRowData = null;
				this.domain.setNcData({});
				if (this.ncListGridData && this.ncListGridData.length == 1 && params.previewQuery != true) {
					this.autoSelectFirst = true;
				}
				if (this.listQueryInitiated) {
					this.buildAdditionalGridColumns();
				}

				datagrid.endUpdate();
				this.domain.listGridLoadModule = this.getCurrentModule(this.tipSharedService.stateInfoService.getCurrentState());
			} 			

			return Promise.resolve( {
				"data":       data.ncList,
				"totalCount": data.totalCount
			})
		}).catch(err => {
			$log.error(err);
			return Promise.resolve({
				"data":       [],
				"totalCount": 0
			});
		});;
	}

	setupCustomStoreForQuery(params: QueryBuilderQueryType) {
		this.customStore = new CustomStore({
			"key": "ncsn",
			"load": (loadOptions) => {
				const plainObject: { [key: string]: string } = GridComponent.extractValidLoadOptionsAsPlainObject(loadOptions);
				if(plainObject){
					params.loadOptions = plainObject;
					this.domain.loadOptions = plainObject; 
				}                  
				if(this.isExporting) {
					params.exportingData = true;
				}else{
					params.exportingData = false;
				}
				params.requireTotalCount = true;
				
				return this.performNcListQuery(params);
			}
				
			});
	}

    refreshData() {
        if (this.domain.lastQuery) {
            this.loadNcListGrid(this.domain.lastQuery);
			this.domain.isPivotGridUpdated = false;
        }
    }

    listGridSelect(rowData: NcSQMListDTO, navigateToPage: boolean): void {
        $log.info('listGridSelect', rowData);
        if ( (rowData && rowData.ncsn != this.domain.headerInfo.ncsn) || 
        (rowData && navigateToPage && rowData.ncsn == this.domain.headerInfo.ncsn) ) {
            this.domain.currentNcRecordIndex = this.domain.currentGridResults.indexOf(rowData);
            this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentNcRecordIndex];
            this.domain.setSelectedListRow(rowData);
            this.changeSelectedRow();
            this.domain.setNcType({});
            this.domain.ncTypeObject = null;
            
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
                    if (navigateToPage && rowData && !this.domain.isRecordRefreshing) {
                        this.navigateToIdentificationTab(rowData);
                    }
                    
                    setTimeout(() => {
                        this.domain.isRecordRefreshing = false;
                    },1000);                    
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
                    this.manageSubscription("NC" + ncsn + this.userData.businessUnit, this, this.domain.topicSubscribers, this.notificationService);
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
            let type = this.ncTypeKeyList.get(element.ncType);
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

    updateSelectedRowPhysAcctStatus() {
        this.domain.allSelectedListRows.forEach(element => {
            element.checkedStatus = (this.physAcctStatus == 'U') ? 'O' : this.physAcctStatus;
        })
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
                    } else if (data.data) {
                        this.updateSelectedRowPhysAcctStatus();
                        this.setPhysAcctButtons(this.domain.allSelectedListRows);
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

    changeSelectedRow(shouldUpdateDatagrid: boolean = false): void {
        this.domain.ncDispositionHidden = this.ncPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(this.domain.selectedListRow);
        let dataGrid = this.ncListGrid.getGridInstance();
        if (dataGrid && shouldUpdateDatagrid) {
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

    loadSfeQuery(workOrder: ShopFloorWorkOrderItem): void {
        if (this.domain.sfeWorkOrder != workOrder) {
            this.domain.sfeWorkOrder = workOrder;
            let params: QueryBuilderQueryType = {};
            let tempCondition = {
                "relation":   "AND",
                "conditions": [
                    {
                        "columnValue":    121,
                        "operationValue": "1",
                        "criteriaValue":  [ this.domain.sfeWorkOrder.workOrder ]
                    },
                    {
                        "columnValue":    132,
                        "operationValue": "20",
                        "criteriaValue":  [ "VD" ]
                    }
                ]
            };

            params.queryType = "NC";
            params.conditions = JSON.stringify(tempCondition);
            params.ignoreSupplierRestriction = true;

            this.domain.setNcList([]);
            this.domain.currentGridResults = [];
            this.domain.lastQuery = params;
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

    openMassCommentReass(additionalAction?: string): void {
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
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
                this.ncListService.massLockRecords(this.paramsForRecLock).subscribe();
                this.massReassCommForNcCa.loadComponent().then(element => {
                    element.openMassReassCommForNcCa("NC", selectedRowData, additionalAction);
                });
            }
        }, 0);
    }

    arrayUnique(arr: any[]): any[] {
        return arr.filter((item, index) => arr.indexOf(item) >= index);
    }

    massReassCommOkCliked(updatedNcList: MassReassCommForNcCaEvent): void {
        this.paramsForRecLock.operationType = "UNLOCK";
        this.ncListService.massLockRecords(this.paramsForRecLock).subscribe();
        updatedNcList.forEach(ncData => {
            let ncRecord: Nonconform = ncData.ncRecord;
            let ncList: NcSQMListDTO[] = this.domain.getNcList();
            let row: NcSQMListDTO = ncList.find(item => item.ncsn == ncRecord.ncsn && item.businessUnit == ncRecord.businessUnit);
            if (row) {
                lodash.merge(row, ncRecord);
            }
        });
        if (lodash.size(this.ncListGridData)) {
            let selectedRows: NcSQMListDTO[] = this.ncListGridData.filter(row => {
                return this.domain.allSelectedListRows.find(item => item.ncsn == row.ncsn && item.businessUnit == row.businessUnit);
            });
            if (lodash.size(selectedRows)) {
                let updatedNcData: NonconformanceDTO = updatedNcList.find(item => item.ncsn == selectedRows[0].ncsn && item.businessUnit == selectedRows[0].businessUnit);
                if (updatedNcData) {
                    this.domain.setNcData(updatedNcData);
                }
                super.setHeaderInfo(selectedRows[0]);
                this.ncListGrid.getGridInstance().selectRows(selectedRows, false);
            }
        }
    }

    cancelMassReassComm() {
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

    formatRows(e: RowPreparedEvent<NcSQMListDTO>) {
        let conditionalFormatMap: Map<string, ConditionFormatColumn> = CONDITIONAL_FORMAT_COLUMN_MAP.get(CONDITIONAL_FORMAT_MODULE_NAMES.NONCONFORMANCE);
        let getterMap: Map<string, Function> = new Map();
        getterMap.set(conditionalFormatMap.get("ncNextEscDate").columnValue, (data) => data.nextEscDate);
        getterMap.set(conditionalFormatMap.get("ncPriority").columnValue, (data) => data.ncPriority);
        getterMap.set(conditionalFormatMap.get("ncStatus").columnValue, (data) => data.ncStatus);
        this.conditionFormatComponent.formatGridRows(e, getterMap, CONDITIONAL_FORMAT_MODULE_NAMES.NONCONFORMANCE);
    }

	openPivotGrid() {		
		if(!this.domain.isPivotGridUpdated) {
			this.setPivotGridConfig();
			this.updatePivotDataSource();

			this.domain.isPivotGridUpdated = true;
		}
	}

    setPivotGridConfig(): void {
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    buildAdditionalGridColumns() {
        const dataGrid = this.ncListGrid.getGridInstance();
        const columns = this.ncListService.getListGridColumns(this.vari[0]);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.ncListGridData, columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource() {
		const params: QueryBuilderQueryType = {...this.domain.lastQuery, isAllDataRequired: true, requireTotalCount: false};

		this.performNcListQuery(params, true).then((data) => {
			this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(data.data, this.buildAdditionalGridColumns());
		})
    }

    isDisabledFromSFE() {
        return (this.domain.isShopFloorNc && (lodash.get(this, 'domain.externalDomain.sfeViewOnly', true) || !lodash.get(this, 'domain.externalDomain.userHasSkill', false)));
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
                        (this.goingToStateWithoutSaving.includes("app.shopfloorexecution.sfenonconformance")) &&
                        this.userData.businessUnitObj.gBusinessUnitExt.sfeClockOnAutoPrompt === "T" && !this.isDisabledFromSFE()) {
                            this.doExtendChecks = true;
                            this.domain.tipSfeClockComponent.loadComponent().then(element => {
                                element.runClockOn( this.userData.loginId, this.domain.externalDomain, this.userData).then(result => {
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

    formatConditionsUpdated(e: ConditionFormatEvent) {
        this.ncListGrid.getGridInstance().refresh();
    }
    
    setMassProcessAndReverseButtons(rows: NcSQMListDTO[]): void {
        let isNew: boolean = lodash.size(rows) && rows.every(row => row.ncStatus == "NEW");
        let isWcl: boolean =  lodash.size(rows) && rows.every(row => row.ncStatus == "WCL");
        let screenPermNew: boolean = lodash.get(this, "userData.menuAccessMap.NCtsCreatePreNew349.accessType") == 'E';
        let screenPermWcl: boolean = lodash.get(this, "userData.menuAccessMap.NCtsClosure349.accessType") == 'E';
        this.massProcessEnable = this.domain.pwAdmin.allowMassProcess == "T" && ((isNew && screenPermNew) || (isWcl && screenPermWcl)) && !this.isShopFloorNcViewOnly();
        this.massReverseEnable = this.domain.pwAdmin.allowMassReverse == "T" && isWcl && !this.isShopFloorNcViewOnly();
        rows.forEach(row => {
            if (row.ncHold == "T" || (!isNullOrEmpty(row.lockedBy) && row.lockedBy != this.userData.loginId)) {
                this.massProcessEnable = false;
                this.massReverseEnable = false;
            }
            if (row.appliesToMassProcess != "T") {
                this.massProcessEnable = false;
            }
            if (row.appliesToMassReverse != "T") {
                this.massReverseEnable = false;
            }
        });
    }
}
