import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import { ComplaintHandlingService } from "../complaintHandling.service";
import { ComplaintHandlingCommonController } from "../complaintHandlingCommon.controller";
import { ChListService } from "./chList.service";
import $log from 'hlog';
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX, MESSAGE_TYPE } from "../../common/enums-angular";
import { ChListDTO } from "src/sm_client/app/common/dataservice/dto/chListDTO.model";
import { ChPwadmin } from "src/sm_client/app/common/dataservice/domain/chPwadmin.model";
import { TipPivotGridConfig } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types";
import { ShopFloorExecutionDomain } from "../../shopFloorExecution/shopFloorExecution.domain";
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryConditionType, QueryParamsType, QuerySourceType } from "../../tipBasicComponents/query-builder/query-builder.types";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { TipGridColumn, TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { TipPivotGridHelper } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import { TipPivotGridComponent } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
import DataSource from "devextreme/data/data_source";
import lodash from 'lodash';
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { ChIdentification } from "src/sm_client/app/common/dataservice/domain/chIdentification.model";
import { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { ComplaintHandlingDomain } from "../complaintHandling.domain";
import { ChTypeDomain } from "../chAdministration/chModuleSetup/chType/chType.domain";
import { ShopFloorWorkOrderItem } from "../../shopFloorExecution/shopFloorExecution.types";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { RecordLockStatusDTO } from "src/sm_client/app/common/dataservice/dto/recordLockStatusDTO.model";

@Component({
    selector: "ch-list",
    templateUrl: "./chList.html"
})

export class ChListComponent extends ComplaintHandlingCommonController implements OnInit, OnDestroy, AfterViewInit {

    messageDialogBoxService: MessageDialogBoxService;
    passedQuery: any;
    chListGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    chListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    pivotGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    pivotGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    internalUserOrAdmin: boolean;
    selectedCheckedStatus: string;
    repaintGrid: boolean;
    clickTimer: any;
    lastRowCLickedId: number;
    chPwAdmin: ChPwadmin;
    pivotGridConfig: TipPivotGridConfig = {};
    firstLoad: boolean;
    listViewType: string;
    queryButton: boolean;
    autoload: boolean;
    addCol: {[key: string]: QueryBuilderField;};
    queryArg: QueryBuilderConfig;
    chListGridData: ChListDTO[];
    chListgridCanEdit: boolean;
    gridCanExport: boolean;
    gridCanEdit: boolean;
    loadPivotGrid: boolean;
    chRowData: ChListDTO;
    fromState: string;
    oldChRecordIndex: number;
    isDetailView: boolean;
    
    @ViewChild(GridComponent) chListDataGrid: GridComponent;
    chListGridHelper: GridHelper;
    chListGridConfig: TipGridConfig<ChListDTO>;
    mapSource: DataSource;

    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;


    constructor(public chListService: ChListService, public domain: ComplaintHandlingDomain, public tipSharedService: TipSharedService, public complainthandlingservice: ComplaintHandlingService,
        public notificationService: NotificationService, public chTypeDomain: ChTypeDomain, shopFloorExecutionDomain: ShopFloorExecutionDomain) {
        super("chList", domain, tipSharedService, notificationService, complainthandlingservice, chTypeDomain);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;

        if(this.domain.isShopFloorCh) {
            this.domain.externalDomain = shopFloorExecutionDomain;
        } 

        
        // this.loadChListGrid( this.domain.query );
    }

    ngOnInit(): void {
        super.onInit();
        this.fromState = this.tipSharedService.stateInfoService.getPreviousState();
        if (this.tipSharedService.uiRouter.globals.params.data) {
            this.passedQuery = this.tipSharedService.uiRouter.globals.params.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }

        this.chListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.COMPLAINT_HANDLING_LIST_GRID_CONTAINER;
        this.chListGenericName = GRID_CONTAINERS_GENERIC_NAMES.COMPLAINT_HANDLING_LIST_GENERIC_NAME;
        this.pivotGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_LIST_PIVOT_GRID_CONTAINER;
        this.pivotGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_LIST_PIVOT_GRID_GENERIC_NAME;
        this.internalUserOrAdmin = (this.userData.restrictSupplier == null ? true : false);
        this.chPwAdmin = this.domain.pwAdmin;
        this.domain.setProcessEnabled(false);
        this.selectedCheckedStatus = null;
        this.repaintGrid = false;
        this.clickTimer = null;
        this.lastRowCLickedId = null;
        this.domain.sName = this.lastDotName(this.currentStateName);

        // Need to handle loading of grid differently when we're in sfeComplaintHandling vs complainthandling.
        //   In sfeComplaintHandling we want to load all CH's with the WO # on the current SFE WorkOrder.
        // Also want to force a reload of CH list when we switch back to CH from SFE
        let prevState: string = this.previousStateName;
        // if (this.domain.listGridLoadModule != this.getCurrentModule(this.$state.current.name) || !prevState.includes("complainthandling")) {
        //     this.domain.setChList([]);
        //     this.domain.query = '';
        //     this.domain.sfeWorkOrder = {};
        //     this.domain.sfeOperation = {};
        // }

        // as we add in more external links, we'll want to conditional assign of externalDomain
        if (this.domain.isShopFloorCh && this.domain.externalDomain) {
            this.domain.externalDomain.tab = 'CH';
            this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
            // this.loadChListGrid( this.domain.query );
        } else {
            this.domain.externalDomain = null;
        }

        this.firstLoad = true;
        this.listViewType = 'summary';

        this.queryButton = false;

        this.addCol = {};
        this.addCol.radio = this.domain.sumDelRadioValue;
        this.autoload = (this.domain.getChList().length > 0 || this.passedQuery) ? false : true;
        this.queryArg = {
            "queryType":    'CH',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     this.autoload,
            "addCol":       this.addCol
        };

        this.chListGridData = [];
        this.chListgridCanEdit = this.gridCanEdit;
        this.gridCanExport = false;
        this.domain.setIsStateFromChUIConfig(false);

        this.subscribeToEventQueueService(this.domain, "CH_RECORD_CHANGED", () => {
            this.changeSelectedRow();
        });

        this.subscribeToEventQueueService(this.domain, "SFE_RECORD_CHANGED", () => {
            this.loadSfeQuery(this.domain.externalDomain.selectedWorkOrderData);
            this.domain.setSelectedListRow(null);
            if (this.domain.query) {
                this.loadChListGrid(this.domain.query);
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
        this.chListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.chListGridContainer, this.chListGenericName, 
            this.chListDataGrid.getGridInstance())
        if (this.vari) {
            this.chListGridConfig = this.listGetGridConfig();
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.angularDataService.returnLanguage();
                this.chListGridConfig = this.listGetGridConfig();
            });
        }

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, 
            this.pivotGridComponent.getPivotInstance());
        
        this.chListGridData = [];

        if (this.passedQuery) {
            this.mapSource = null;
            this.loadChListGrid(this.passedQuery);
            this.passedQuery = null;
        } else if (lodash.size(this.domain.getChList())> 0) {
            this.chListGridData = this.domain.getChList();
            this.updateMapSource();
            this.updatePivotDataSource();
            setTimeout(() => {
                //add data segments in the grid columns
                this.buildAdditionalGridColumns();
                // var columns = self.buildAdditionalGridColumns(self);
                // self.pivotGridConfig = updatePivotGridConfig(self.chListGridData, 'chListPivot', self, self.gridConfigList, 'chListPivotGeneric', columns);
                // self.pivotGridConfig.stateStoring = initGridStateStoring(self, 'chListPivot', 'chListPivotGeneric');
                // self.pivotGridConfig.pivotgridcontainer = "chListPivot";
                // self.pivotGridConfig.stategenericname = 'chListPivotGeneric';
            }, 0);
            this.domain.setCurrentGridResults(this.chListGridData);
        } else if(!lodash.isEmpty(this.domain.query)) {
            this.queryArg.autoLoad = false;
            let params = this.domain.query;
            this.loadChListGrid(params);
        } 
        
        this.checkRecordLockStatusForRefreshingList(this.domain.currentGridResults[this.domain.currentChRecordIndex].chsn);
    }

    updateMapSource(): void {
        this.mapSource = new DataSource({
            "store":    this.chListGridData,
            "paginate": false,
            "pageSize": 10
        });
    }

    updatePivotDataSource(): void {
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.chListGridData,
            this.buildAdditionalGridColumns());
    }

    queryCh($event: QueryParamsType): void {
        if($event.params.radioChoice === "SUM") {
            this.domain.sumDelRadioValue.radio1.check = true;
            this.domain.sumDelRadioValue.radio2.check = false;
        } else {
            this.domain.sumDelRadioValue.radio1.check = false;
            this.domain.sumDelRadioValue.radio2.check = true;
        }
        this.loadChListGrid($event.params, $event.querySource);
    }

    clearChQuery(): void {
        this.domain.qfQuery = null;
    }

    setGridOptions(): void {
        let dataGrid = this.chListDataGrid.getGridInstance();
        dataGrid.option("export.enabled", true);
        dataGrid.option("export.allowExportSelectedData", true);
        dataGrid.option("selection.mode", "multiple");

        dataGrid.repaint();
    }

    drilldownAssignedTo(index: number): void {
        let dataGrid = this.chListDataGrid.getGridInstance();
        let key = dataGrid.getKeyByRowIndex(index);
        if (key) {
            dataGrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].ASSIGNED_TO, {
                    drilldownType: INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.chWhoResp,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    drilldownAuthor(index: number): void {
        let dataGrid = this.chListDataGrid.getGridInstance();
        let key = dataGrid.getKeyByRowIndex(index);
        if (key) {
            dataGrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].AUTHOR, {
                    drilldownType: INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.chInspector,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    drilldownCheckedOutBy(index: number): void {
        let dataGrid = this.chListDataGrid.getGridInstance();
        let key = dataGrid.getKeyByRowIndex(index);
        if (key) {
            dataGrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].CHECKED_OUT_BY, {
                    drilldownType: INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.checkedOutBy,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    drilldownCheckedInBy(index: number): void {
        let dataGrid = this.chListDataGrid.getGridInstance();
        let key = dataGrid.getKeyByRowIndex(index);
        if (key) {
            dataGrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].CHECKED_IN_BY, {
                    drilldownType: INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.checkedInBy,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    drilldownReleasedBy(index: number): void {
        let dataGrid = this.chListDataGrid.getGridInstance();
        let key = dataGrid.getKeyByRowIndex(index);
        if (key) {
            dataGrid.byKey(key).then(data => {
                this.showInfoDrillDown(this.vari[0].RELEASED_BY, {
                    drilldownType: INFO_DRILLDOWN_TYPE.ASSIGNTO,
                    drilldownValue: data.releasedBy,
                    businessUnit: data.businessUnit
                });
            });
        }
    }

    getCurrentModule(current: string): string {
        // looking for root routing (complainthandling vs shopfloorexecution )
        //  ie. app.complainthandling.chlist to app.shopfloorexecution.sfecomplainthandling.sfechlist
        let s1 = current.split('.');
        return s1[1];
    }

    buildAdditionalGridColumns(): TipGridColumn[] {
        let dataGrid = this.chListDataGrid.getGridInstance();
        let columns: TipGridColumn[] = this.chListService.getListGridColumns(this.vari[0]);

        let additionalColumns: TipGridColumn[] = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.chListGridData, columns, []);
        additionalColumns = lodash.size(additionalColumns) > 0 ? additionalColumns : columns;

        return additionalColumns;
    }

    listGetGridConfig(): TipGridConfig<ChListDTO> {
        let gridConfig:TipGridConfig<ChListDTO>  = GridComponent.getGridDefaultConfig(this.chListGridContainer, true); //Load default config from Grid Component
        let self = this;
        gridConfig.columns = this.chListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        //gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);

            if (lodash.size(this.domain.getChList()) > 0) {
                let dataGrid = this.chListDataGrid.getGridInstance();
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow: ChListDTO = this.domain.getSelectedListRow();
                let keys: ChListDTO[]  = dataGrid.getSelectedRowKeys();

                let index = lodash.size(keys) > 0 ? this.domain.getChList().findIndex(row => row.chnumber == keys[0].chnumber) : -1;
                if (index == -1 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes([0]);
                    this.chRowData = e.component.getSelectedRowsData()[0];
                    this.domain.setSelectedListRow(this.chRowData);
                    this.domain.relatedChTypeAllowsEdit = this.getChTypeAllowEdit();
                    // if (this.chPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(this.chRowData)) {
                    //     $('#chDisposition').hide();
                    // } else {
                    //     $('#chDisposition').show();
                    // }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                    this.domain.relatedChTypeAllowsEdit = this.getChTypeAllowEdit();
                }

                if (this.mapSource) {
                    this.mapSource.filter(filter ? filter : null);
                    this.mapSource.sort(sortOptions ? sortOptions : null);

                    this.domain.setCurrentGridResults(this.mapSource.store() 
                        ? (this.mapSource.store() as any)._array.slice() : []);

                    let self_ = this;
                    if (filter || sortOptions) {
                        self_.mapSource.load()
                            .then((items) => {
                                $log.info('My filtered datasource', items);
                                self_.domain.setCurrentGridResults(items);
                                if (!self_.firstLoad) {
                                    self_.domain.currentChRecordIndex = 0;
                                    self_.setRecord((this.domain.getCurrentGridResults()[self_.domain.currentChRecordIndex]));
                                    self_.changeSelectedRow();
                                    // } else {
                                    //     self_.firstLoad = false;
                                }
                            });
                        // } else {
                        //     self_.firstLoad = false;
                    }
                }

                if (Object.keys(this.domain.getChData()).length == 0) {
                    this.loadSelectedListRow(this.domain.selectedListRow);
                }

                if (this.repaintGrid) { // grid isn't always loading showing all data
                    $log.info("repaint");
                    this.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
            e.component.endUpdate();
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };

        
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.currentDeselectedRowKeys.length > 0) {
                super.unlockCh(e.currentDeselectedRowKeys[0].chsn);
            }
            this.domain.clearRecordSpecificDomainData();
            this.setPhysAcctButtons(e);
            this.domain.selectedRows = e.selectedRowsData;
            this.domain.rowCount = (this.domain.selectedRows ? this.domain.selectedRows.length : 0);
            this.setRecord((this.domain.getCurrentGridResults()[this.domain.currentChRecordIndex]), true);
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
                    this.listGridSelect(e.data, true);
                } else {
                    this.clickTimer = setTimeout(function () {
                    // console.log('single');
                        self.listGridSelect(e.data, false);
                    }, 350);
                }
                this.lastRowCLickedId = e.rowIndex;
            }
        };
        gridConfig.stateStoring = this.chListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.chListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));
        return gridConfig;
    }

    loadChListGrid(params: QueryBuilderQueryType, qsource?: QuerySourceType): void {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        this.domain.lastQuery = params;
        if (params) {
            $log.info(`queryChList start: ${new Date().getTime() - this.domain.startMs}`);
            this.chListService.queryChList(params)
                .subscribe(data => {
                    $log.info(`queryChList received: ${new Date().getTime() - this.domain.startMs}`);
                    $log.info('loadChListGrid Received: ', data);
                    if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.pivotGridConfig = {};
                        this.loadPivotGrid = false;
                        let dataGrid = this.chListDataGrid.getGridInstance();
                        dataGrid.beginUpdate();
                        this.chListGridData = data.chList ? data.chList : [];
                        this.updatePivotDataSource();
                        this.updateMapSource();
                        this.domain.setCurrentGridResults(this.chListGridData);
                        this.domain.pwAdmin = data.chPwadmin;
                        this.chPwAdmin = data.chPwadmin;
                        this.setGridOptions();
                        this.domain.setChList(data.chList);
                        this.domain.currentChRecordIndex = 0;
                        this.firstLoad = true;
                        this.domain.setSelectedListRow(null);
                        this.repaintGrid = true;

                        if (data.chList && data.chList.length == 1 && params.previewQuery != true) {
                            this.listGridSelect(data.chList[0], true);
                        }
                        setTimeout(() => {
                            this.loadPivotGrid = true;
                            this.setPivotGridConfig();
                        }, 100);
                        dataGrid.endUpdate();
                    }
                    this.domain.listGridLoadModule = this.getCurrentModule(this.currentStateName);
                    // var dataGrid = getGridInstance(this.chListGridContainer);
                    // dataGrid.refresh();
                    
                });
        }
    }

    setPivotGridConfig(): void {
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    refreshData(): void {
        if (this.domain.lastQuery) {
            this.loadChListGrid(this.domain.lastQuery);
        }
    }

    listGridSelect(rowData: ChListDTO, navigateToPage: boolean): void {
        $log.info('listGridSelect', rowData);
        if (rowData) {
            //var rowData = e.key;
            this.domain.currentChRecordIndex = this.domain.currentGridResults.indexOf(rowData);
            this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentChRecordIndex];
            this.domain.setSelectedListRow(rowData);
            this.changeSelectedRow();
            this.domain.setChType("");
            this.domain.setChTypeObject({});

            let request: ChRecordGetRequestDTO = {
                "loginId":       this.userData.loginId,
                "businessUnit":   rowData.businessUnit,
                "chsn":           rowData.chsn,
                "chnumber":       rowData.chNumber,
                "securityGroups":this.userData.securityGroups,
                "isChViewOnly":   navigateToPage ? rowData.isChViewOnly : true
            };
            this.complainthandlingservice.getChRecord(request)
                .subscribe(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setChData(data);
                        super.setHeaderInfo(data.chRecord);
                        this.domain.setChType(data.chRecord.chType);
                        this.domain.setChTypeObject(data.chTypeObject);
                        if (navigateToPage && !this.domain.isRecordRefreshing) {
                            this.navigateToIdentificationTab(rowData);
                        }
                        this.domain.isRecordRefreshing = false;
                    }
                });
        }
    }

    loadSelectedListRow(selectedListRow: ChListDTO): void {
        // self.chsn = complainthandlingdomain.selectedListRow.chsn;
        if (!lodash.isEmpty(selectedListRow)) {
            let request: ChRecordGetRequestDTO = {
                "loginId":        this.userData.loginId,
                "businessUnit":   selectedListRow.businessUnit,
                "chsn":           selectedListRow.chsn,
                "chnumber":       selectedListRow.chNumber,
                "securityGroups": this.userData.securityGroups,
                "isChViewOnly":   true
            };
            this.complainthandlingservice.getChRecord(request)
                .subscribe(data => {
                    if (!data.message || data.messageType === 'INFO') {
                        this.domain.setChData(data);
                        super.setHeaderInfo(data.chRecord);
                        this.domain.setChType(data.chRecord.chType);
                        this.domain.setChTypeObject(data.chTypeObject)
                    }
                });
        }
    }

    setPhysAcctButtons(e): void {
        // chList.html uses selectedCheckedStatus == [x] to enable/disable buttons.
        //  All selected rows must match status or nothing is enabled
        this.selectedCheckedStatus = null;
        let elStatus = "";
        e.selectedRowsData.forEach(element => {
            elStatus = (element.checkedStatus == null) ? "" : element.checkedStatus.toUpperCase();
            if (this.selectedCheckedStatus == null && element.physicalAccountability) {
                this.selectedCheckedStatus = elStatus;
            } else if (elStatus != this.selectedCheckedStatus || !element.physicalAccountability) {
                this.selectedCheckedStatus = "";
            }
        });
    }

    // createChRecCopy() {
    //     openCopyMultiChForm(this);
    // }

    // createChRecCopyAllowed() {
    //     if (this.domain.pwAdmin.allowMultipleCh == 'T' || this.domain.pwAdmin.allowCopyCh == 'T') {
    //         return true;
    //     }
    //     return false;
    // }

    /**
     * TODO the commented code in checkoutDisabled, CheckInDisabled and unReleaseDisabled can be removed
     * once a security group setup is added for this purpose.
     * We do not want every user in the company to see these buttons.
     */
    checkOutDisabled(): boolean {
        return true; //(this.selectedCheckedStatus != 'I' || this.chPwAdmin.allowPhysicalAccountProcess != 'T');
    }

    checkInDisabled(): boolean {
        return true; //(this.selectedCheckedStatus != 'O' || this.chPwAdmin.allowPhysicalAccountProcess != 'T');
    }

    unReleaseDisabled(): boolean {
        return true; //(this.selectedCheckedStatus != 'R' || this.chPwAdmin.allowPhysicalAccountProcess != 'T');
    }

    navigateToIdentificationTab(rowData: ChIdentification) {
        // if (this.chPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(rowData)) {
        //     $('#chDisposition').hide();
        // } else {
        //     $('#chDisposition').show();
        // }
        let params = { "chDTO": rowData, "fromState": this.fromState };
        $log.info('navigateToCaIdentification', params);
        this.navigateToIdentification(params);
    }

    isLowerThanWCL(rowData: ChIdentification): boolean {
        if (rowData.chStatus != 'WCL' && rowData.chStatus != 'CLS') {
            return true;
        }
        return false;
    }

    changeSelectedRow(): void {
        // if (this.chPwAdmin.allowViewWdPriorToWcl == 'F' && this.isLowerThanWCL(this.domain.selectedListRow)) {
        //     $('#chDisposition').hide();
        // } else {
        //     $('#chDisposition').show();
        // }
        let dataGrid = this.chListDataGrid.getGridInstance();
        if (dataGrid) {
            if (this.domain.selectedRows && this.domain.selectedRows.length > 1) {
                dataGrid.selectRows(this.domain.selectedRows, false);
            } else {
                dataGrid.selectRows([this.domain.selectedListRow], false);
            }
            this.domain.selectedRows = dataGrid.getSelectedRowsData();
            this.domain.rowCount = (this.domain.selectedRows ? this.domain.selectedRows.length : 0);
            if (this.oldChRecordIndex != this.domain.currentChRecordIndex) {
                GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentChRecordIndex, this.domain.selectedListRow);
                // this.scrollToSelectedListRow(dataGrid, this.domain.currentChRecordIndex);
                this.oldChRecordIndex = this.domain.currentChRecordIndex;
            }
        }
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    updateListView(): void {
        this.isDetailView = (this.listViewType == 'detail');
    }

    loadSfeQuery(workOrder: ShopFloorWorkOrderItem): void {
        if (!lodash.isEqual(this.domain.sfeWorkOrder, workOrder)) {
            this.domain.sfeWorkOrder = workOrder;
            let params: QueryBuilderQueryType = {};
            let tempCondition: QueryConditionType = {};
            let crit = [ tempCondition ];

            params.queryType = "CH";
            tempCondition.columnValue = 121;
            tempCondition.operationValue = "1";
            tempCondition.criteriaValue = [ this.domain.sfeWorkOrder.workOrder ];
            let q = {
                "conditions": crit
            };
            params.conditions = JSON.stringify(q);
            params.ignoreSupplierRestriction = true;

            this.domain.setChList([]);
            this.domain.currentGridResults = [];
            this.domain.query = params;
        }
        this.domain.sfeOperation = this.domain.externalDomain.currentOperationInfo;
        this.domain.sfeClockState = this.domain.externalDomain.sfeClockState;
        this.domain.externalCreateFlag = (this.domain.externalDomain.currentOperationInfo.woOperationStepRecord && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.launchExternalType == 'N' && this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C') ? true : false;
    }

    checkOutSelected(): void {
        $log.info("Checkout selected")
    }

    checkInSelected(): void {
        $log.info("CheckIN selected")
    }

    releaseSelected(): void {
        $log.info("Release selected")
    }

    unReleaseSelected(): void {
        $log.info("UnRelease selected")
    }

    createNcRecCopyAllowed(): boolean {
        return false;
    }

    createNcRecCopy(): void {
        $log.info("create nc copy selected")
    }

    
    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                break;
            case "tip:download":
                break;
            case "unloadHandler": {
                break;
            }
            case "tip:logout": {
                $log.info("chlist tip:logout");
                this.removeOrAddListeners(false);
                let doLogout = super.cleanup("tip:logout");
                if (lodash.isUndefined(doLogout)) {
                    doLogout = true;
                }
                if (doLogout) {
                    this.logout(true);
                } else {
                    this.springlogout();
                }
                break;
            }
        }
        return true;
    }

    checkRecordLockStatusForRefreshingList(chsn: number): Promise<RecordLockStatusDTO> {
        let previouslock = lodash.cloneDeep(this.domain.lockedByOther);
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockSN":       chsn,
            "moduleCode":   "CH"
        };
        return firstValueFrom(this.complainthandlingservice.recordLockStatus(params)).then( result => {
            if (result) {
                if (!(result.isLocked && result.lockedBy != this.userData.loginId) && !(result.isLocked && result.lockedBy == this.userData.loginId)) {
                    if(previouslock) {
                        this.refreshSelectedRecord();
                    }
                } 

                return result;
            }
            return null;
        });
    }

}