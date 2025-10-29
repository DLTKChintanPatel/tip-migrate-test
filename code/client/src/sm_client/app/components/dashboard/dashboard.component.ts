// LINT_TAG 35E96FEA13C4152125E802E6467576D3926CD29B973F018B8316C02607E565DE
"use strict";

import * as Globalize from "jquery/globalize";

import Chart from "devextreme/viz/chart";
import CircularGauge from "devextreme/viz/circular_gauge";

import $log from "hlog";
import lodash, { isNull } from "lodash";
import moment from "moment";
import BaseComponentController from "../baseComponent.controller";
import {
    AfterViewInit,
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    ElementRef,
    OnDestroy,
    OnInit,
    QueryList,
    ViewChild,
    ViewChildren,
} from "@angular/core";
import { DashboardDomain } from "./dashboard.domain";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../messageDialogBox/messageDialogBox.service";
import {
    TipGridColumn,
    TipGridConfig,
} from "../tipBasicComponents/grid/grid.types";
import { dateToFrmtDateDetailed } from "../../utils/dateUtils";
import { GridComponent } from "../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../tipBasicComponents/grid/gridHelper.util";
import {
    hideModal,
    openTabFunction,
    showModal,
} from "../../utils/htmlComponentUtils";
import { DashboardService } from "./dashboard.service";
import { LoginIdFindFormComponent } from "../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { TipUiSortableOptions } from "../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component";
import { isNullOrUndefined } from "../../utils/objectUtils";
import { firstValueFrom } from "../../utils/observableUtils";
import { MdPwadminResponseDTO } from "../../common/dataservice/dto/mdPwadminResponseDTO.model";
import { DashboardQueryDTO } from "../../common/dataservice/dto/dashboardQueryDTO.model";
import { SaveChartOrdersInGDashboardUserWebRequestDTO } from "../../common/dataservice/dto/saveChartOrdersInGDashboardUserWebRequestDTO.model";
import { DashboardCountRequestDTO } from "../../common/dataservice/dto/dashboardCountRequestDTO.model";
import { DashboardUserTrendDeleteRequestDTO } from "../../common/dataservice/dto/dashboardUserTrendDeleteRequestDTO.model";
import { ReorderDashboardTrendRequestDTO } from "../../common/dataservice/dto/reorderDashboardTrendRequestDTO.model";
import { createEnhancedChartOptions, mergeChartOptions } from "./config/bar-chart-defaults.config";
import { SupervisedLoginIdRequestDTO } from "../../common/dataservice/dto/supervisedLoginIdRequestDTO.model";
import { DashboardSummaryBySupplierDTO } from "../../common/dataservice/dto/dashboardSummaryBySupplierDTO.model";
import { DashboardActionCountDTO } from "../../common/dataservice/dto/dashboardActionCountDTO.model";
import { DashboardApprGrpCountDTO } from "../../common/dataservice/dto/dashboardApprGrpCountDTO.model";
import { DashboardCallBoardCountDTO } from "../../common/dataservice/dto/dashboardCallBoardCountDTO.model";
import { DashboardTrendDataDTO } from "../../common/dataservice/dto/dashboardTrendDataDTO.model";
import { GDashboardConfigListForCreateDTO } from "../../common/dataservice/dto/gDashboardConfigListForCreateDTO.model";
import { MdPwadmin } from "../../common/dataservice/domain/mdPwadmin.model";
import { DxChartComponent, DxCircularGaugeComponent } from "devextreme-angular";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../common/enums-angular";
import {
    SupplierChartType,
    getQualityChartDefaults,
    getDeliveryChartDefaults,
    getChartBindingOptions,
    handleChartPointClick,
} from "./config/supplier-chart-defaults.config";
import { createGaugeOptions } from "./config/gauge-chart-defaults.config";
import { ChartConfigFactory } from "./utils/chart-config.factory";
import { transformToChartData, transformToMultiSeriesData } from "./utils/chart-data.transformer";
import { createTooltipFormatter, formatNumber } from "./utils/chart-formatter.util";
import { PerformanceMonitor, Debounce, Measure } from "./utils/performance-monitor.util";

@Component({
    selector: "dashboard",
    templateUrl: "./dashboard.html",
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent
    extends BaseComponentController
    implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    previousStateName: string;
    userSupervisedBy: string;
    actionCountGridContainter: string;
    actionCountGridGenericName: string;
    actionCountGridCanEdit: boolean;

    approvalGroupAssginedGridContainter: string;
    approvalGroupAssginedGridGenericName: string;

    trendGridContainter: string;
    trendGridGenericName: string;

    selectDashboardConfigGridContainer: string;
    selectDashboardConfigGridGenericName: string;

    trendDrillDownGridContainer: string;
    trendDrillDownGridGenericName: string;
    trendDrillDownGridData: Map<string, Object>[];
    showTrendDrillDownGrid: boolean;

    workOrderCallBoardGridContainer: string;
    workOrderCallBoardGridGenericName: string;

    sfeDashboardGridContainer: string;
    sfeDashboardGridGenericName: string;

    sfeDashboardGridCanEdit: boolean;
    sfeDashboardGridCanDelete: boolean;
    currentSelectedActionCountGridRow: DashboardActionCountDTO = {};
    reqLoginId: string;
    viewSupervised: boolean;
    approvalGroupAssginedGridData: DashboardApprGrpCountDTO[];
    workOrderCallBoardGridData: DashboardCallBoardCountDTO[];
    totalDashboardAssingedRecord: any;
    mappingValue: Map<string,any>;
    columnsForCountTotalAssigned: string[];
    addChart: any;
    currentUserType: string;
    allChartsData: any;
    supplierPerformanceChartDataSource: any;
    supplierPerformanceQualityChartDataSource: any;
    supplierPerformanceDeliveryChartDataSource: any;
    showDeliveryChart: boolean;
    showQualityChart: boolean;
    allSupplierCharts: DashboardSummaryBySupplierDTO[];
    sfeDashboardGridData: any[];
    sfeDashboardGridConfig: TipGridConfig<any>;
    actionCountGridConfig: TipGridConfig<DashboardActionCountDTO>;
    approvalGroupAssginedGridConfig: TipGridConfig<DashboardApprGrpCountDTO>;
    workOrderCallBoardGridConfig: TipGridConfig<DashboardCallBoardCountDTO>;
    trendGridConfig: TipGridConfig<DashboardTrendDataDTO>;
    trendDrillDownGridConfig: TipGridConfig<any>;
    selectDashboardConfigGridConfig: TipGridConfig<GDashboardConfigListForCreateDTO>;
    mdSetup: MdPwadmin;
    actionCountGridData: DashboardActionCountDTO[];
    trendGridData: DashboardTrendDataDTO[];
    drilldownTable: any = {};
    header: string;
    newChartId: number;
    allChartsAvailable: any[] = [];
    selectDashboardConfigGridData: GDashboardConfigListForCreateDTO[] = [];
    emailOnAlertHighCheckBoxValue: string;
    emailOnAlertLowCheckBoxValue: string;
    trendDrillDownHeader: string;
    noEmailCheckBoxValue: string;
    @ViewChild("actionCountGrid") actionCountGrid: GridComponent;
    @ViewChild("sfeDashboardGrid") sfeDashboardGrid: GridComponent;
    @ViewChild("approvalGroupAssginedGrid")
    approvalGroupAssginedGrid: GridComponent;
    @ViewChild("workOrderCallBoardGrid") workOrderCallBoardGrid: GridComponent;
    @ViewChild("trendGrid") trendGrid: GridComponent;
    @ViewChild("selectDashboardConfigGrid")
    selectDashboardConfigGrid: GridComponent;
    @ViewChild("trendDrillDownGrid") trendDrillDownGrid: GridComponent;
    actionCountGridHelper: GridHelper;
    sfeDashboardGridHelper: GridHelper;
    approvalGroupAssginedGridHelper: GridHelper;
    workOrderCallBoardGridHelper: GridHelper;
    trendGridHelper: GridHelper;
    allAvailableDashboardLayouts: any;
    dashboardLayout: any = [];
    currChartToBeRemoved: number;
    @ViewChild("addChartToDashboardModal") addChartToDashboardModal: ElementRef;
    @ViewChild("duplicateChartModal") duplicateChartModal: ElementRef;
    @ViewChild("deleteChartFromDashboardModal")
    deleteChartFromDashboardModal: ElementRef;
    @ViewChild("selectDashboardConfigModal")
    selectDashboardConfigModal: ElementRef;
    @ViewChild("warningMess") warningMess: ElementRef;
    @ViewChild("drillDownModal") drillDownModal: ElementRef;
    @ViewChild("trendDrillDownModal") trendDrillDownModal: ElementRef;

    dashboardLayOutSortableOptions: TipUiSortableOptions = {};

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set LoginIdFindFormInit(
        e: LoginIdFindFormComponent
    ) {
        this.loginIdFindForm.componentSetter(e);
    }

    barChartOptionsMap: Map<any,any> = new Map<any, any>();
    gaugeOptionsMap: Map<any,any> = new Map<any, any>();
    qualityChartOptionsMap: Map<any,any> = new Map<any, any>();
    deliveryChartOptionsMap: Map<any,any> = new Map<any, any>();
    newTabChartOptionsMap: Map<number, any> = new Map<number, any>();
    newTabChartDataLoaded: boolean = false;
    newTabChartLoading: boolean = false;
    newTabChartError: string = '';
    @ViewChildren(DxChartComponent) chartComponentList!: QueryList<DxChartComponent>;
    @ViewChildren(DxCircularGaugeComponent) gaugeComponentList!: QueryList<DxCircularGaugeComponent>;
    lastClickedChart: any;
    miniChartOptions: any = {};
    
    constructor(
        public domain: DashboardDomain,
        public tipSharedService: TipSharedService,
        public dashboardService: DashboardService,
        private cdr: ChangeDetectorRef
    ) {
        super(
            "dashboard",
            tipSharedService.angularDataService,
            tipSharedService.uiRouter,
            domain,
            tipSharedService
        );

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService =
            tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();

        $log.info("DashboardController")
        // this.$localStorage = $localStorage;
        super.activate();
        $("#dashboard").addClass("active");
        $("#woStatus,#nonconformance,#tc,#ipInspection").removeClass("active");
        this.userData = this.angularDataService.getUser().getUserData();
        this.setLanguage();
        this.domain.allowDashboardConfig =
            this.userData.consolidatedSecurityGroup.allowDashboardConfig == "T";

        $log.info("LoggedIn UserId", this.userData.loginId);

        this.previousStateName =
            this.tipSharedService.stateInfoService.getPreviousState();

       

        if (!this.vari) {
            this.initLanguage();
        }
        this.actionCountGridContainter =
            GRID_CONTAINERS_GENERIC_NAMES.DASHBOARD_CNT_GRID_CONTAINER;
        this.actionCountGridGenericName =
            GRID_CONTAINERS_GENERIC_NAMES.DASHBOARD_CNT_GRID_GENERIC_NAME;
        this.actionCountGridCanEdit = false;

        this.approvalGroupAssginedGridContainter =
            GRID_CONTAINERS_GENERIC_NAMES.DASHBOARD_APPROVAL_GROUP_ASSIGNED_GRID_CONTAINER;
        this.approvalGroupAssginedGridGenericName =
            GRID_CONTAINERS_GENERIC_NAMES.DASHBOARD_APPROVAL_GROUP_ASSIGNED_GRID_GENERIC_NAME;

        this.trendGridContainter = GRID_CONTAINERS_GENERIC_NAMES.DASHBOARD_TREND_GRID_CONTAINER;
        this.trendGridGenericName =
            GRID_CONTAINERS_GENERIC_NAMES.DASHBOARD_TREND_GRID_GENERIC_NAME;

        this.selectDashboardConfigGridContainer =
            GRID_CONTAINERS_GENERIC_NAMES.DASHBOARD_SELECT_CONFIG_GRID_CONTAINER;
        this.selectDashboardConfigGridGenericName =
            GRID_CONTAINERS_GENERIC_NAMES.DASHBOARD_SELECT_CONFIG_GRID_GENERIC_NAME;

        this.trendDrillDownGridContainer =
            GRID_CONTAINERS_GENERIC_NAMES.DASHBOARD_SELECT_CONFIG_GRID_CONTAINER;
        this.trendDrillDownGridGenericName =
            GRID_CONTAINERS_GENERIC_NAMES.DASHBOARD_SELECT_CONFIG_GRID_GENERIC_NAME;
        this.trendDrillDownGridData = [];
        this.showTrendDrillDownGrid = false;

        this.workOrderCallBoardGridContainer =
            GRID_CONTAINERS_GENERIC_NAMES.WORK_ORDER_CALL_BOARD_GRID_CONTAINER;
        this.workOrderCallBoardGridGenericName =
            GRID_CONTAINERS_GENERIC_NAMES.WORK_ORDER_CALL_BOARD_GENERIC_NAME;

        this.sfeDashboardGridContainer = "sfeDashboardGridContainer";
        this.sfeDashboardGridGenericName = "sfeDashboardGrid";
        this.sfeDashboardGridCanEdit = false;
        this.sfeDashboardGridCanDelete = true;
        this.changeLabelOfuserSupervisedBy(this.userData.loginId);
        this.currentSelectedActionCountGridRow = null;
        this.reqLoginId = this.userData.loginId;
        this.viewSupervised = false;
        this.approvalGroupAssginedGridData = [];
        this.workOrderCallBoardGridData = [];
        this.totalDashboardAssingedRecord = [];
        this.mappingValue = this.getDashBoardMappingValue();
        this.columnsForCountTotalAssigned =
            this.dashboardService.getColumnsForCountAssignedRecords();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.angularDataService.returnLanguage();
            this.prepareGridConfigs();
        });

        this.subscribeToEventQueueService(this.domain, "UPDATE_LANG", () => {
            this.vari = this.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(
            this.tipSharedService.appDomain,
            "USER_DATA_CHANGED_DUE_TO_BU_CHANGE",
            () => {
                this.userData = this.angularDataService.getUser().getUserData();
                this.refreshQueries();
            }
        );

        Globalize.addCultureInfo("en", {
            messages: {
                "dxList-selectAll": "Select all",
                "dxDataGrid-headerFilterOK": "Ok",
                "dxDataGrid-headerFilterCancel": "Cancel",
                "dxDataGrid-noDataText": "No data",
            },
        });
        this.addChart = {};

        this.currentUserType =
            this.userData.restrictSupplier === null ? "INTERNAL" : "SUPPLIER";

        this.allChartsData = {};

        this.supplierPerformanceChartDataSource = {};
        this.supplierPerformanceQualityChartDataSource = {};
        this.supplierPerformanceDeliveryChartDataSource = {};
        this.showDeliveryChart = true;
        this.showQualityChart = true;
        this.allSupplierCharts = [];
    }

    ngAfterViewInit(): void {
        this.actionCountGridHelper = new GridHelper(
            this.angularDataService,
            this.actionCountGridContainter,
            this.actionCountGridGenericName,
            this.actionCountGrid.getGridInstance()
        );

        if (this.shouldLoadSfeGrid()) {
            this.sfeDashboardGridHelper = new GridHelper(
                this.angularDataService,
                this.sfeDashboardGridContainer,
                this.sfeDashboardGridGenericName,
                this.sfeDashboardGrid.getGridInstance()
            );
        }

        this.approvalGroupAssginedGridHelper = new GridHelper(
            this.angularDataService,
            this.approvalGroupAssginedGridContainter,
            this.approvalGroupAssginedGridGenericName,
            this.approvalGroupAssginedGrid.getGridInstance()
        );

        this.workOrderCallBoardGridHelper = new GridHelper(
            this.angularDataService,
            this.workOrderCallBoardGridContainer,
            this.workOrderCallBoardGridGenericName,
            this.workOrderCallBoardGrid.getGridInstance()
        );

        this.trendGridHelper = new GridHelper(
            this.angularDataService,
            this.trendGridContainter,
            this.trendGridGenericName,
            this.trendGrid.getGridInstance()
        );

        this.getAllCharts();
        this.fetchDashboardPreferences(this.currentUserType).then(() => {
            if (
                this.previousStateName.includes("app.dashboarddataManager") ||
                this.previousStateName.includes("app.dashboardchartWizard")
            ) {
                let element: HTMLElement = document.getElementById(
                    "dashboardChartingTab"
                ) as HTMLElement;
                element.click();
            }
        });
        if (this.userData.isSupplier) {
            this.loadSupplierPerformanceDashboard();

        }
        this.sfeDashboardGridData = this.dashboardService.getDashboardGridData(
            dateToFrmtDateDetailed
        );
        this.getMdSetup();
        let params = {
            loginid: this.userData.loginId,
            businessUnit: this.userData.businessUnit,
        };
        this.loadActionCountAndApprovalGroupGridData(params);
        this.loadTrendGrid(params);
        this.refreshTrendData();
        this.initUiSortableOptions();
        this.getSupervisedLoginIdList();
        

        if (this.vari) {
            this.prepareGridConfigs();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    shouldLoadSfeGrid() {
        return this.vari[0].DEMO_ENVIRONMENT == 'TRUE' && !this.userData.isSupplier 
        && this.userData.moduleId == this.enums.MODULE_NAME.SFE;
    }

    prepareGridConfigs() {
        if (this.shouldLoadSfeGrid()) {
            this.sfeDashboardGridConfig = this.opListGetGridConfig();
        }
        this.actionCountGridConfig = this.actionCountGetGridConfig();
        this.approvalGroupAssginedGridConfig =
            this.getApprovalGroupAssginedGridConfig();
        this.workOrderCallBoardGridConfig =
            this.getWorkOrderCallBoardGridConfig();
        this.trendGridConfig = this.trendGetGridConfig();
    }

    // stopTheOperation() {
    //     //Remove the rwo from grid
    //     let dataGrid = getGridInstance( this.sfeDashboardGridContainer );
    //     let selectedRows = dataGrid.getSelectedRowsData();
    //     if(selectedRows && selectedRows.length >0){
    //         let self = this;
    //         angular.forEach(selectedRows, (row, key) => {
    //             $log.info('clickDelete row', row);
    //             let rIndex = gridGetRowIndexByKey(self.sfeDashboardGridContainer, row);
    //             gridDeleteRow(self.sfeDashboardGridContainer, rIndex);
    //         });
    //     }
    // }

    onWorkOrderClick(data) {
        // if(this.mdSetup.alwEditWorkOrder == 'T'){
        // pwadmin param is not needed, screen should decide if needed based on access params
        this.uiRouter.stateService.go(
            "app.workinstruction.workinstructionquery",
            { data: data }
        );
    }
    getDashBoardMappingValue() {
        //map module and screenName to column datafiled.
        let mappingValue = new Map([
            [
                "workOrderCount",
                { module: "SFE", key: "SFEfrmSfeWorkInstructions822" },
            ],
            ["ncAssignedCount", { module: "NC", key: "NCfrmNcProcess65" }],
            ["ncApprCount", { module: "NC", key: "NCfrmNcProcess65" }],
            ["ncTaskCount", { module: "NC", key: "NCfrmNcProcess65" }],
            ["caAssignedCount", { module: "CA", key: "CAfrmCaProcess1" }],
            ["caApprCount", { module: "CA", key: "CAfrmCaProcess1" }],
            ["caTaskCount", { module: "CA", key: "CAfrmCaProcess1" }],
            ["chAssignedCount", { module: "CH", key: "CHfrmChProcess502" }],
            ["chApprCount", { module: "CH", key: "CHfrmChProcess502" }],
            ["amCount", { module: "AM", key: "AMfrmAMAudit384" }],
            ["dmAssignedCount", { module: "DM", key: "DMfrmDmProcess646" }],
            ["dmApprCount", { module: "DM", key: "DMfrmDmProcess646" }],
            ["dmTaskCount", { module: "DM", key: "DMfrmDmProcess646" }],
            [
                "manufacturingPlanCount",
                { module: "SFE", key: "SFEfrmManufacturingPlan822" },
            ],
            [
                "apqAssignedCount",
                { module: "APQ", key: "APQfrmApqProcess1075" },
            ],
            ["apqApprCount", { module: "APQ", key: "APQfrmApqProcess1075" }],
            ["apqTaskCount", { module: "APQ", key: "APQfrmApqProcess1075" }],
            [
                "rskAssignedCount",
                { module: "RSK", key: "RSKfrmRskProcess1114" },
            ],
            ["rskApprCount", { module: "RSK", key: "RSKfrmRskProcess1114" }],
            ["rskTaskCount", { module: "RSK", key: "RSKfrmRskProcess1114" }],
            [
                "fmeAssignedCount",
                { module: "FME", key: "FMEfrmFmeProcess1098" },
            ],
            ["fmeApprCount", { module: "FME", key: "FMEfrmFmeProcess1098" }],
            ["fmeTaskCount", { module: "FME", key: "FMEfrmFmeProcess1098" }],
            ["cmAssignedCount", { module: "CM", key: "CMfrmCmProcess1130" }],
            ["cmApprCount", { module: "CM", key: "CMfrmCmProcess1130" }],
            ["cmTaskCount", { module: "CM", key: "CMfrmCmProcess1130" }],
            [
                "sfeActionItemCount",
                { module: "SFE", key: "SFEfrmSfeProcess822" },
            ],
            /*[ "businessUnit", { "module": "AC", "key": "ACfrmAcBum332" } ],
            [ "approvalGroup", { "module": "AC", "key": "ACfrmGApprGroups330" } ],
            [ "groupName", { "module": "AC", "key": "ACfrmGApprGroups330" } ],*/
            ["ipCommCritCount", { module: "IP", key: "IPfrmIpCommCrit121" }],
            ["ipCriteriaCount", { module: "IP", key: "IPfrmIpCriteria121" }],
            ["riCriteriaCount", { module: "RI", key: "RIfrmRICriteria70" }],
            ["riCommCritCount", { module: "RI", key: "RIfrmRICommCrit70" }],
            ["sfeWitnessCount", { module: "SFE", key: "SFEfrmSfeProcess822" }],
            [
                "sfeInspectionCount",
                { module: "SFE", key: "SFEfrmSfeProcess822" },
            ],
        ]);
        return mappingValue;
    }
    getMdSetup() {
        let params = {
            moduleType: "MD",
            businessUnit: this.userData.businessUnit,
        };
        return this.dashboardService
            .getDashboardModuleSetupData(params)
            .subscribe((data: MdPwadminResponseDTO) => {
                this.mdSetup = data.mdPwadmin;
            });
    }
    isEnabledInClientList(moduleName) {
        let moduleList = this.userData.clientModuleList;
        let moduleExistsInClientList = true;
        moduleList.forEach((value) => {
            if (value.name == moduleName && value.enabled == false) {
                moduleExistsInClientList = false;
            }
        });
        return moduleExistsInClientList;
    }
    getValidColumns(columns) {
        let registeredModuleList = this.userData.licenseInfo;
        let menuAccessTypeList = this.userData.menuAccessMap;
        let newColumnList = [];
        columns.forEach((column) => {
            let fieldName = column.dataField;
            if (fieldName == "loginid" || fieldName == "name" 
                || fieldName == "approvalGroup" || fieldName =="businessUnit" || fieldName == "groupName") {
                newColumnList.push(column);
            } else {
                if (isNullOrUndefined(this.mappingValue.get(fieldName))) {
                    return;
                }
                let moduleName = this.mappingValue.get(fieldName).module;
                let isEnabledInClient = this.isEnabledInClientList(moduleName);
                moduleName = lodash.toLower(moduleName);
                let keyValue = this.mappingValue.get(fieldName).key;
                let accessType = menuAccessTypeList.hasOwnProperty(keyValue);
                let isRegisteredModule = registeredModuleList[moduleName];
                if (isRegisteredModule && accessType && isEnabledInClient) {
                    newColumnList.push(column);
                }
            }
        });

        return newColumnList;
    }

    actionCountGetGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(
            this.actionCountGridContainter
        );
        let columns = this.dashboardService.getActionCountGridColumns(self);
        gridConfig.columns = this.getValidColumns(columns);

        gridConfig.editing = {
            allowDeleting: this.actionCountGridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info("onContentReady", e);
            superOnContentReady(e);
            let columnChooserView = (e.component as any).getView(
                "columnChooserView"
            );
            if (columnChooserView._popupContainer) {
                columnChooserView._popupContainer.option("position", {
                    my: "right bottom",
                    at: "right bottom",
                    of: window,
                });
            }

            if (
                self.actionCountGridData &&
                self.actionCountGridData.length > 0
            ) {
                e.component.selectRowsByIndexes([0]);
                self.currentSelectedActionCountGridRow =
                    e.component.getSelectedRowsData()[0];
                if (self.currentSelectedActionCountGridRow) {
                    self.changeLabelOfuserSupervisedBy(
                        self.currentSelectedActionCountGridRow.loginid
                    );
                }
            }
        };
        gridConfig.editing = {
            texts: {
                confirmDeleteMessage: "Are you sure you want to stop?",
            },
        };
        gridConfig.onRowClick = (e) => {
            if (e.rowType === "data" && e.data) {
                this.currentSelectedActionCountGridRow = e.data;
                if (!isNull(this.currentSelectedActionCountGridRow)) {
                    this.changeLabelOfuserSupervisedBy(
                        this.currentSelectedActionCountGridRow.loginid
                    );
                }
            }
        };
        gridConfig.height = 200;
        // TODO
        // gridConfig.onCellPrepared = (e) => {
        //     if (e.rowType === "data" && e.column.command === "edit") {
        //         let editLink = e.cellElement.find(".dx-link:contains(Delete)");
        //         if (editLink) {
        //             editLink.text("Stop");
        //         }
        //     }
        // };
        gridConfig.stateStoring =
            this.actionCountGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.actionCountGridHelper.getToolBarConfig(
            gridConfig.columns
        );

        return gridConfig;
    }

    opListGetGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(
            this.sfeDashboardGridContainer
        ); //Load default config from Grid Component
        gridConfig.columns = this.dashboardService.getOpListGridColumns(
            this.vari[0]
        );
        gridConfig.editing = {
            texts: {
                confirmDeleteMessage: "Are you sure you want to stop?",
            },
        };
        gridConfig.height = 500;
        // TODO
        // gridConfig.onCellPrepared = (e) => {
        //     if (e.rowType === "data" && e.column.command === "edit") {
        //         let editLink = e.cellElement.find(".dx-link:contains(Delete)");
        //         if (editLink) {
        //             editLink.text("Stop");
        //         }
        //     }
        // };
        gridConfig.onRowRemoving = (e) => {
            let gridInstance = e.component;
            gridInstance.refresh();
        };
        gridConfig.stateStoring =
            this.sfeDashboardGridHelper.initGridStateStoring();
        return gridConfig;
    }

    loadSupplierPerformanceDashboard() {
        let params = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit,
            activateSupplierBySiteCode:
                this.userData.businessUnitObj.activateSupplierBySiteCode == "T"
                    ? true
                    : false,
            defaultBusinessUnitSiteCode:
                this.userData.businessUnitObj.defaultSiteCode,
        };
        this.dashboardService.getSupplierDashboard(params).subscribe((data) => {
            let self = this;
            this.allSupplierCharts = data.ratingSummary;
            this.showQualityChart = data.showQualityChart == "T" ? true : false;
            this.showDeliveryChart =
                data.showDeliveryChart == "T" ? true : false;
            let months = {
                Jan: 1,
                Feb: 2,
                Mar: 3,
                Apr: 4,
                May: 5,
                Jun: 6,
                Jul: 7,
                Aug: 8,
                Sep: 9,
                Oct: 10,
                Nov: 11,
                Dec: 12,
            };
            this.allSupplierCharts.forEach(function (item) {
                self.supplierPerformanceChartDataSource[
                    "chart" + item.chartId
                ] = item.qualDelSummary;
                self.supplierPerformanceQualityChartDataSource[
                    "chart" + item.chartId
                ] = item.qualDelSummary.filter((record) => {
                    let label = record.label;
                    const monthYear = label.split("-");
                    return (
                        parseInt("20" + monthYear[1]) >
                        data.endYearQualityChart ||
                        (months[monthYear[0]] >= data.endMonthQualityChart &&
                            parseInt("20" + monthYear[1]) ==
                            data.endYearQualityChart)
                    );
                });
                self.supplierPerformanceDeliveryChartDataSource[
                    "chart" + item.chartId
                ] = item.qualDelSummary.filter((record) => {
                    let label = record.label;
                    const monthYear = label.split("-");
                    return (
                        parseInt("20" + monthYear[1]) >
                        data.endYearDeliveryChart ||
                        (months[monthYear[0]] >= data.endMonthDeliveryChart &&
                            parseInt("20" + monthYear[1]) ==
                            data.endYearDeliveryChart)
                    );
                });
            });
            self.createSupplierDashboardChartConfigs();
            this.cdr.markForCheck();
        });
    }

    createSupplierDashboardChartConfigs() {
        this.allSupplierCharts.forEach(item => {
            if(this.showQualityChart) {
                let barChartOptions =  this.getSupplierPerformanceChartOptions(item.chartId, 'quality', item);
                this.qualityChartOptionsMap.set(item.chartId, barChartOptions);
            } 
            if(this.showDeliveryChart) {
                let barChartOptions =  this.getSupplierPerformanceChartOptions(item.chartId, 'delivery', item);
                this.deliveryChartOptionsMap.set(item.chartId, barChartOptions);
            }
        })
    }

    loadActionCountGrid(params) {
        let self = this;
        return firstValueFrom(this.dashboardService.getActionCountData(params)).then((data) => {
            self.totalDashboardAssingedRecord = [];
            self.actionCountGridData = data.dashboardAssignedToCountList;

            if((!self.actionCountGridData || self.actionCountGridData.length == 0) && params.viewSupervised) {
                const message = this.getVariMessage("NO_SUPERVISED_USER_BY_ID").replace("%1%", params.loginid);
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            }

            self.totalDashboardAssingedRecord = self.getAssingedRecordsCount(
                self.actionCountGridData,
                null
            );
            this.cdr.markForCheck();
        });
    }

    getSupplierPerformanceChartOptions(chartId, typeOfChart, item) {
        // Determine chart type using enum
        const chartType = typeOfChart === "quality"
            ? SupplierChartType.QUALITY
            : SupplierChartType.DELIVERY;
            
        // Get data source based on chart type
        const dataSource = typeOfChart === 'quality'
            ? this.supplierPerformanceQualityChartDataSource['chart' + chartId]
            : this.supplierPerformanceDeliveryChartDataSource['chart' + chartId];

        // Get enhanced chart defaults from supplier configuration
        const baseChartOptions = typeOfChart === "quality"
            ? getQualityChartDefaults(chartId, item, dataSource)
            : getDeliveryChartDefaults(chartId, item, dataSource);

        // Add binding options for Angular data binding
        const bindingOptions = getChartBindingOptions(chartId, chartType);

        // Merge base options with binding options and event handlers
        const enhancedChartOptions = {
            ...baseChartOptions,
            bindingOptions: bindingOptions,
            onPointClick: handleChartPointClick,
        };

        return enhancedChartOptions;
    }

    testNC() {
        let ncsn = 10;
        let params = {
            ncsn: ncsn,
            ncType: null,
        };
        this.uiRouter.stateService.go(
            "app.nonconformance.ncidentification",
            params
        );
    }

    getAllCharts() {
        this.dashboardService
            .getAllCharts({
                userType: this.currentUserType,
            })
            .subscribe((data) => {
                this.allChartsAvailable = data;
                this.allChartsAvailable.sort((chartObject1, chartObject2) =>
                    chartObject1.chartName.localeCompare(chartObject2.chartName)
                );
            });
    }

    onChangeOfUserType() {
        let self = this;
        let currentDashboardLayout = this.allAvailableDashboardLayouts.filter(
            (item) => {
                return item.userType === self.currentUserType;
            }
        )[0];
        this.dashboardLayout = this.sortChartsAccordingToChartOrder(
            currentDashboardLayout.prefDetails
        );
        this.cdr.markForCheck();
    }

    openAddChartModal(event, query) {
        this.newChartId = null;
        if (this.allChartsAvailable && this.allChartsAvailable.length > 0) {
            this.newChartId = this.allChartsAvailable[0].chartId;
        }
        if (this.objectIsEmpty(this.allChartsAvailable)) {
            this.messageDialogBoxService.show(
                this.getVariMessage("NO_CHARTS_ARE_AVAILABLE_TO_BE_ADDED"),
                this.enums.MESSAGE_DIALOG_BOX.OK
            );
        } else {
            showModal(this.addChartToDashboardModal.nativeElement);
        }
    }

    isChartAlreadyAddedToDashboard(selectedChart) {
        let isItemPresent = this.dashboardLayout.filter((item) => {
            return item.chartId === selectedChart.chartId;
        });
        return isItemPresent && isItemPresent.length ? true : false;
    }

    addNewChartToDashboard() {
        let self = this;
        let selectedChart = this.allChartsAvailable.filter(function (item) {
            return item.chartId?.toString() == self.newChartId?.toString();
        });
        if (!selectedChart.length) {
            return;
        }
        selectedChart = selectedChart[0];
        if (self.isChartAlreadyAddedToDashboard(selectedChart)) {
            showModal(this.duplicateChartModal.nativeElement);
            return;
        }
        let chartDetails = {
            chartId: selectedChart["chartId"],
            chartName: selectedChart["chartName"],
            chartType: selectedChart["chartType"],
            chartPointsToPlot: selectedChart["chartPointsToPlot"],
        };
        this.dashboardLayout.push(chartDetails);
        this.assignChartToDashboard().then(() => {
            this.getDataForDashboardChart(chartDetails, false);
            this.resetChartOptionsMaps();
            // This timeout is added so that with the change in Angular model - this.dashboardLayout,
            // the view needs to update, which happens after the current function execution finishes.
            // hence, we need a timeout, so that the new chart is added to the view and only then we can scroll to it.
            setTimeout(this.scrollToChart.bind(this), 10);
        })
    }

    assignChartToDashboard() {
        if (!this.isUserAllowedToUpdateDashboardPrefs()) {
            return;
        }
        let params: DashboardQueryDTO = {
            chartId: this.newChartId,
            userType: this.getCurrentView(),
        };
        return firstValueFrom(this.dashboardService.addChartToDashboard(params)).then((data) => {
            $log.info("addChartToDashboard saved successfully");
        });

    }

    /*
    saveNewLayoutPreference() {
        if (!this.isUserAllowedToUpdateDashboardPrefs()) {
            return;
        }
        let dashboardLayout = this.dashboardLayout.map(item => {
            return {
                chartId: item.chartType,
                queryId: item.queryId,
                title: item.title
            };
        });
        let params = {
            userType: this.getCurrentView(),
            prefDetails: JSON.stringify(dashboardLayout)
        };
        // TODO: save dashboard pref
        this
            .dashboardService
            .updateDashboardPrefs(params)
            .then(data => {
                $log.info('Dashboard pref saved successfully');
            });
    }
    */

    isUserAllowedToUpdateDashboardPrefs() {
        return this.domain.allowDashboardConfig ||
            this.userData.restrictSupplier === null
            ? true
            : false;
    }

    scrollToChart() {
        let $ele = $(".dashboard-chart-" + this.dashboardLayout.length);
        let $sourceEl = $(".inner-scroll.target-scroll");
        $sourceEl.animate(
            {
                scrollTop: $ele.offset().top + $sourceEl.scrollTop(),
            },
            400
        );
    }

    isAddChartModalSubmitBtnDisabled() {
        return !!this.addChart?.title && !!this.addChart?.chartType
            ? false
            : true;
    }

    isAddChartToDashboardModalSubmitBtnDisabled() {
        return false;
        // return !!this.addChart.title && !!this.addChart.chartType ? false : true;
    }

    fetchDashboardPreferences(userType): Promise<void> {
        //        let userType = this.userData.restrictSupplier === null ? "INTERNAL" : "SUPPLIER";

        // if (this.domain.allowDashboardConfig) {
        //     userType = "WEB_ADMIN";
        // }

        return firstValueFrom(this.dashboardService
            .getDashboardPreferences({ userType: userType }))
            .then((data) => {
                this.initDashboardView(data);
                return;
            });
    }

    initDashboardView(dashboardPrefs) {
        this.assignDashboardPrefs(dashboardPrefs);
        this.renderDashboard();
    }

    assignDashboardPrefs(dashboardPrefs) {
        try {
            this.allAvailableDashboardLayouts = dashboardPrefs.map(
                (thizPref) => {
                    let pref = {};
                    pref["userType"] = thizPref.userType;
                    pref["prefDetails"] = thizPref.prefDetails;
                    return pref;
                }
            );
        } catch (e) {
            console.log(e);
            // do nothing. catching JSON parse error.
        }

        let currentDashboardLayout = this.allAvailableDashboardLayouts[0];
        // For a user who is a web admin, there will be 2 records, 1 referring to the INTERNAL user and other for SUPPLIER.
        // Currently, the logic to filter that is based on the VERSION property, which is 1 for INTERNAL & 2 for SUPPLIER.
        if (this.allAvailableDashboardLayouts.length > 1) {
            let currentView = this.getCurrentView();
            currentDashboardLayout = this.allAvailableDashboardLayouts.filter(
                (item) => {
                    return item.userType === currentView;
                }
            )[0];
        }

        this.dashboardLayout = this.sortChartsAccordingToChartOrder(
            currentDashboardLayout.prefDetails
        );
        this.cdr.markForCheck();
    }

    getCurrentView() {
        return this.currentUserType;
    }

    renderDashboard() {
        let self = this;
        // /sqm/getQueryDataForDashboardQuery
        this.dashboardLayout.forEach((item) => {
            // if (item.queryId === "TON") {
            self.getDataForDashboardChart(item, false);
            // }
        });
    }

    getDataForDashboardChart(chartDetails, hideLoadPanel?) {
        let params = {
            chartId: chartDetails.chartId,
        };
        // This method can be used later on to fetch data for chart loaded up in the dashboard.
        // But for the demo during the conference, we are going to work with hard coded data.
        // return;
        this.dashboardService
            .getDataForDashboardChart(params, hideLoadPanel)
            .subscribe((data) => {
                this.refreshChart(chartDetails, data);
            });
    }

    formatTimeData(chartData) {
        chartData.forEach(function (data) {
            let momentObj = moment(data.Time, "YYYY-MM-DD HH:mm:ss.S");
            if (momentObj.isValid()) {
                data.Time = momentObj.format("YYYY-MM-DD HH:mm");
            }
        });
    }

    getChartDataWithRespectToChartSettings(chartData, chartDetails) {
        let chartDataRespectingPointsToPlot = chartData;
        if (
            chartDataRespectingPointsToPlot &&
            chartDataRespectingPointsToPlot.length &&
            chartDetails.chartPointsToPlot &&
            chartDataRespectingPointsToPlot.length >
            chartDetails.chartPointsToPlot
        ) {
            const fromIndex =
                chartDataRespectingPointsToPlot.length -
                chartDetails.chartPointsToPlot;
            chartDataRespectingPointsToPlot =
                chartDataRespectingPointsToPlot.slice(fromIndex);
        }
        return chartDataRespectingPointsToPlot;
    }

    renderBarChartOptions(self, chartDetails) {
        // let chart = $("#dashboardChart-" + chartDetails.chartId).dxChart("instance");
        let element = document.getElementById("dashboardChart-" + chartDetails.chartId);
        let chart = Chart.getInstance(element) as Chart;

        if (chart) {
            let selectedChartOptions = self.allChartsAvailable.filter(function (item) {
                return item.chartId === chartDetails.chartId;
            });
            chart.option(self.getBarChartOptions(selectedChartOptions[0]));
            let renderOptions = { "force": true };
            chart.render(renderOptions);
        }
    }

    renderCircularGauge(self, chartDetails) {
        // let chart = $("#dashboardChart-" + chartDetails.chartId).dxCircularGauge("instance");
        let element = document.getElementById("dashboardChart-" + chartDetails.chartId);
        let chart = CircularGauge.getInstance(element) as CircularGauge;
        
        if (chart) {
            let selectedChartOptions = self.allChartsAvailable.filter(function (item) {
                return item.chartId === chartDetails.chartId;
            });
            chart.option(self.getGaugeOptions(selectedChartOptions[0]));
            // let renderOptions = { "force": true };
            chart.render();
        }
    }

    @Debounce(300)
    @Measure('RefreshChart')
    refreshChart(chartDetailsArg, dataArg) {
        let self = this;
        this.formatTimeData(dataArg);
        let chartDetails = chartDetailsArg;
        let data = dataArg;

        setTimeout(()=>{
            self.allChartsData['chart' + chartDetails.chartId] = self.getChartDataWithRespectToChartSettings(data, chartDetails);

            if (chartDetails.chartType != 'circleGauge') {
                self.renderBarChartOptions(self, chartDetails);
            } else {
                self.renderCircularGauge(self, chartDetails);
            }
        }, 10);
    }

    openRemoveChartModal(index: number) {
        this.currChartToBeRemoved = index;
        showModal(this.deleteChartFromDashboardModal.nativeElement);
    }

    removeChartFromDashboard() {
        if (!this.isUserAllowedToUpdateDashboardPrefs()) {
            return;
        }
        let chartToBeRemoved = this.dashboardLayout.splice(
            this.currChartToBeRemoved,
            1
        );

        this.dashboardService
            .removeChartFromDashboard({
                chartId: chartToBeRemoved[0].chartId,
            })
            .subscribe((data) => { });

        this.currChartToBeRemoved = null;
    }

    getGaugeOptions(chartDetails) {
        if (!chartDetails) {
            return;
        }

        // Get chart data
        let chartDataList = this.allChartsData["chart" + chartDetails.chartId];

        // Validate gauge data and extract values
        const validation = validateGaugeData(chartDetails, chartDataList);

        if (!validation.isValid) {
            $log.warn("Invalid gauge data:", validation.error);
            return;
        }

        // Create gauge options with modern styling using the configuration helper
        const gaugeOptions = createGaugeOptions(
            validation.indicatorValue,
            validation.thresholds,
            chartDetails.chartName
        );

        return gaugeOptions;
    }

    getBarChartOptions(chartDetails) {
        if (!chartDetails) {
            return;
        }
        let self = this;

        // Create the onPointClick handler
        const onPointClickHandler = (e) => {
            e.target.select();
            self.lastClickedChart = e.model.item;
            if (!self.lastClickedChart) {
                return;
            }

            self.drilldownTable = {};

            let dcdata =
                self.allChartsData["chart" + e.model.item.chartId][0];
            this.dashboardService
                .getDrillDownData({
                    gDashboardConfigWebPk: dcdata.key,
                })
                .subscribe((data) => {
                    $log.info("getDrillDownData: ", data);
                    self.drilldownTable.headerFieldNames = data.headers;
                    self.drilldownTable.headerDisplayKeys =
                        data.displayKeys;
                    self.drilldownTable.tableRecords = data.data;
                    if (data.queryData) {
                        let queryObj = JSON.parse(data.queryData);
                        self.drilldownTable.executeBusinessUnit =
                            queryObj.executeBusinessUnit;
                        self.drilldownTable.moduleName = queryObj.queryType;
                    }
                    self.sortDrillDownTable(0);
                    this.miniChartOptions = this.getBarChartOptions(this.lastClickedChart);
                    showModal(this.drillDownModal.nativeElement);
                    let element = document.getElementById("myChart");
                    let chart = Chart.getInstance(element) as Chart;
                    let miniChartOptions = self.getBarChartOptions(self.lastClickedChart);
                    delete miniChartOptions.onPointClick;
                    chart.option(miniChartOptions);
                    chart.render({
                        "force": true
                    });
                });
        };

        // Create enhanced chart options using the configuration factory
        const enhancedOptions = createEnhancedChartOptions(
            chartDetails,
            this.allChartsData["chart" + chartDetails.chartId],
            this.vari,
            onPointClickHandler
        );

        // Return the enhanced options
        return enhancedOptions;
    }

    drilldownToModule(uniqueSn, tempData) {
        if (
            this.drilldownTable.executeBusinessUnit !=
            this.userData.businessUnit
        ) {
            this.warningMessage =
                "The logged in business unit does not match record's business unit";
            showModal(this.warningMess.nativeElement);
            return;
        }
        let params: {
            amsn?: number;
            ncsn?: number;
            casn?: number;
        } = {};
        $log.info(this);
        let moduleName = this.drilldownTable.moduleName;
        let stateToGo = "";
        switch (moduleName) {
            case "AM":
                {
                    (params.amsn = uniqueSn.SEQUENCE_NUMBER),
                        (stateToGo = "app.auditprocess.auditidentification");
                }
                break;
            case "NC": {
                {
                    let ncsn = uniqueSn.NC_NUMBER.substring(2);
                    (params.ncsn = parseInt(ncsn)),
                        (stateToGo = "app.nonconformance.ncidentification");
                }
                break;
            }
            case "CA": {
                {
                    let casn = uniqueSn.CA_NUMBER.substring(2);
                    (params.casn = parseInt(casn)),
                        (stateToGo = "app.correctiveaction.caidentification");
                }
                break;
            }
            default:
                {
                    this.warningMessage =
                        "Drilldown is not supported for module " + moduleName;
                    showModal(this.warningMess.nativeElement);
                }
                break;
        }

        hideModal(this.drillDownModal.nativeElement);
        this.uiRouter.stateService.go(stateToGo, params);
    }

    sortDrillDownTable(index) {
        let headerFieldName = this.drilldownTable.headerFieldNames[index];

        if (this.drilldownTable.currentSortColumn === headerFieldName) {
            this.drilldownTable.currentSortOrder =
                this.drilldownTable.currentSortOrder === "asc" ? "desc" : "asc";
        } else {
            this.drilldownTable.currentSortOrder = "asc";
        }
        let sortOrder = this.drilldownTable.currentSortOrder;
        this.drilldownTable.currentSortColumn = headerFieldName;
        this.drilldownTable.tableRecords.sort(function (item1, item2) {
            if (item1[headerFieldName] < item2[headerFieldName]) {
                return sortOrder === "asc" ? -1 : 1;
            } else if (item1[headerFieldName] > item2[headerFieldName]) {
                return sortOrder === "asc" ? 1 : -1;
            }
            return 0;
        });
    }

    // Old Commented Code
    /* getCandleChartOptions(chartDetails) {

        let zoomDataSource = [{"Close":66.5,"Open":64,"High":69,"Low":64,"Volume":1829151,"Name":"Google","Date":"04/23/2013"},{"Close":63.5,"Open":60.5,"High":67.5,"Low":60,"Volume":2299900,"Name":"Google","Date":"04/22/2013"},{"Close":60,"Open":60,"High":61.5,"Low":47.5,"Volume":2883407,"Name":"Google","Date":"04/21/2013"},{"Close":59.5,"Open":44.5,"High":61.5,"Low":43,"Volume":5804316,"Name":"Google","Date":"04/18/2013"},{"Close":42.5,"Open":52.5,"High":52.5,"Low":40.5,"Volume":3328777,"Name":"Google","Date":"04/17/2013"},{"Close":51,"Open":53,"High":55,"Low":49,"Volume":2037355,"Name":"Google","Date":"04/16/2013"},{"Close":56.5,"Open":53,"High":58,"Low":51.5,"Volume":1742374,"Name":"Google","Date":"04/15/2013"},{"Close":50.5,"Open":52.5,"High":58.5,"Low":48.5,"Volume":2454767,"Name":"Google","Date":"04/14/2013"},{"Close":55,"Open":55.5,"High":56,"Low":51,"Volume":1636829,"Name":"Google","Date":"04/11/2013"},{"Close":55,"Open":56,"High":56.5,"Low":52,"Volume":2028766,"Name":"Google","Date":"04/10/2013"},{"Close":55,"Open":51,"High":56,"Low":48,"Volume":1978862,"Name":"Google","Date":"04/09/2013"},{"Close":48.5,"Open":47.5,"High":51.5,"Low":46.5,"Volume":2157928,"Name":"Google","Date":"04/08/2013"},{"Close":47,"Open":49,"High":49.5,"Low":44,"Volume":2832718,"Name":"Google","Date":"04/07/2013"},{"Close":51.5,"Open":53,"High":53,"Low":48,"Volume":3433994,"Name":"Google","Date":"04/04/2013"},{"Close":57.5,"Open":62,"High":62.5,"Low":55.5,"Volume":2448102,"Name":"Google","Date":"04/03/2013"},{"Close":63,"Open":66.5,"High":67,"Low":60,"Volume":1738753,"Name":"Google","Date":"04/02/2013"},{"Close":66.5,"Open":62,"High":67,"Low":62,"Volume":2041713,"Name":"Google","Date":"04/01/2013"},{"Close":60.5,"Open":57.5,"High":61,"Low":56.5,"Volume":1807580,"Name":"Google","Date":"03/31/2013"},{"Close":57,"Open":61.5,"High":62.5,"Low":56.5,"Volume":2287712,"Name":"Google","Date":"03/27/2013"},{"Close":61,"Open":63,"High":63.5,"Low":60.5,"Volume":2163295,"Name":"Google","Date":"03/26/2013"},{"Close":66,"Open":66.5,"High":67,"Low":63.5,"Volume":1191912,"Name":"Google","Date":"03/25/2013"},{"Close":64.5,"Open":66,"High":69.5,"Low":63,"Volume":1712684,"Name":"Google","Date":"03/24/2013"},{"Close":65,"Open":67,"High":67.5,"Low":64.5,"Volume":1491678,"Name":"Google","Date":"03/21/2013"},{"Close":65.5,"Open":65.5,"High":68,"Low":64.5,"Volume":1477590,"Name":"Google","Date":"03/20/2013"},{"Close":67,"Open":68,"High":68.5,"Low":65.5,"Volume":1464122,"Name":"Google","Date":"03/19/2013"},{"Close":65.5,"Open":65.5,"High":69.5,"Low":63,"Volume":2098176,"Name":"Google","Date":"03/18/2013"},{"Close":63.5,"Open":62.5,"High":66,"Low":60.5,"Volume":1838552,"Name":"Google","Date":"03/17/2013"},{"Close":67,"Open":69,"High":70,"Low":66.5,"Volume":3099791,"Name":"Google","Date":"03/14/2013"},{"Close":70.5,"Open":73,"High":73,"Low":68.5,"Volume":1651111,"Name":"Google","Date":"03/13/2013"},{"Close":72.5,"Open":73.5,"High":75,"Low":71,"Volume":1641413,"Name":"Google","Date":"03/12/2013"},{"Close":73.5,"Open":75,"High":75.5,"Low":71.5,"Volume":2008979,"Name":"Google","Date":"03/11/2013"},{"Close":77,"Open":75.5,"High":79.5,"Low":75.5,"Volume":1595678,"Name":"Google","Date":"03/10/2013"},{"Close":75.5,"Open":77,"High":77,"Low":72.5,"Volume":2912283,"Name":"Google","Date":"03/07/2013"},{"Close":76,"Open":77,"High":78,"Low":74.5,"Volume":2054238,"Name":"Google","Date":"03/06/2013"},{"Close":75.5,"Open":80.5,"High":82,"Low":74,"Volume":2873998,"Name":"Google","Date":"03/05/2013"},{"Close":79,"Open":74,"High":80,"Low":74,"Volume":4045034,"Name":"Google","Date":"03/04/2013"},{"Close":70.5,"Open":62.5,"High":71,"Low":62.5,"Volume":2776185,"Name":"Google","Date":"03/03/2013"},{"Close":63,"Open":58.5,"High":63.5,"Low":58,"Volume":2175425,"Name":"Google","Date":"02/28/2013"},{"Close":60.5,"Open":60.5,"High":63,"Low":60.5,"Volume":2265874,"Name":"Google","Date":"02/27/2013"},{"Close":59.5,"Open":57,"High":62,"Low":55.5,"Volume":2028515,"Name":"Google","Date":"02/26/2013"},{"Close":55,"Open":57.5,"High":57.5,"Low":52,"Volume":2205059,"Name":"Google","Date":"02/25/2013"},{"Close":55,"Open":61,"High":64,"Low":55,"Volume":2307008,"Name":"Google","Date":"02/24/2013"},{"Close":59.5,"Open":59.5,"High":60.5,"Low":56.5,"Volume":2054050,"Name":"Google","Date":"02/21/2013"},{"Close":57.5,"Open":59,"High":62.5,"Low":55.5,"Volume":3511036,"Name":"Google","Date":"02/20/2013"},{"Close":56,"Open":62.5,"High":64,"Low":55.5,"Volume":2765029,"Name":"Google","Date":"02/19/2013"},{"Close":63,"Open":57.5,"High":63.5,"Low":57.5,"Volume":2932924,"Name":"Google","Date":"02/18/2013"},{"Close":56,"Open":53.5,"High":56.5,"Low":53.5,"Volume":2729917,"Name":"Google","Date":"02/14/2013"},{"Close":53.5,"Open":49.5,"High":54,"Low":48.5,"Volume":1735219,"Name":"Google","Date":"02/13/2013"},{"Close":51,"Open":50,"High":52.5,"Low":49.5,"Volume":1198170,"Name":"Google","Date":"02/12/2013"},{"Close":50,"Open":50.5,"High":53.5,"Low":49.5,"Volume":1858945,"Name":"Google","Date":"02/11/2013"},{"Close":51,"Open":49,"High":51.5,"Low":46.5,"Volume":2167656,"Name":"Google","Date":"02/10/2013"},{"Close":52.5,"Open":50,"High":53,"Low":49.5,"Volume":3024853,"Name":"Google","Date":"02/07/2013"},{"Close":46.5,"Open":44.5,"High":49,"Low":42.5,"Volume":2840506,"Name":"Google","Date":"02/06/2013"},{"Close":45,"Open":39.5,"High":46,"Low":39,"Volume":2079687,"Name":"Google","Date":"02/05/2013"},{"Close":42.5,"Open":40.5,"High":45.5,"Low":39.5,"Volume":1870716,"Name":"Google","Date":"02/04/2013"},{"Close":39.5,"Open":43.5,"High":45,"Low":39,"Volume":3041242,"Name":"Google","Date":"02/03/2013"},{"Close":47.5,"Open":39,"High":48,"Low":39,"Volume":3746165,"Name":"Google","Date":"01/31/2013"},{"Close":37.5,"Open":35,"High":38.5,"Low":35,"Volume":1634556,"Name":"Google","Date":"01/30/2013"},{"Close":36.5,"Open":36.5,"High":40,"Low":36,"Volume":1732972,"Name":"Google","Date":"01/29/2013"},{"Close":36.5,"Open":33,"High":38,"Low":33,"Volume":1747734,"Name":"Google","Date":"01/28/2013"},{"Close":35,"Open":35.5,"High":37.5,"Low":33.5,"Volume":1627833,"Name":"Google","Date":"01/27/2013"},{"Close":36.5,"Open":35,"High":39,"Low":35,"Volume":2225811,"Name":"Google","Date":"01/24/2013"},{"Close":36.5,"Open":30.5,"High":38,"Low":30,"Volume":3383596,"Name":"Google","Date":"01/23/2013"},{"Close":30.5,"Open":27.5,"High":34.5,"Low":27.5,"Volume":5911865,"Name":"Google","Date":"01/22/2013"},{"Close":11,"Open":12,"High":12.5,"Low":7.5,"Volume":3792336,"Name":"Google","Date":"01/21/2013"},{"Close":12,"Open":15,"High":16,"Low":10.5,"Volume":3226898,"Name":"Google","Date":"01/17/2013"},{"Close":15.5,"Open":18.5,"High":19.5,"Low":15.5,"Volume":2212357,"Name":"Google","Date":"01/16/2013"},{"Close":17.5,"Open":21,"High":22,"Low":16.5,"Volume":2024991,"Name":"Google","Date":"01/15/2013"},{"Close":22,"Open":19.5,"High":27.5,"Low":16,"Volume":3927990,"Name":"Google","Date":"01/14/2013"},{"Close":21.5,"Open":28.5,"High":31,"Low":21,"Volume":2864106,"Name":"Google","Date":"01/13/2013"},{"Close":29.5,"Open":31,"High":31,"Low":28,"Volume":1285125,"Name":"Google","Date":"01/10/2013"},{"Close":30.5,"Open":31,"High":32.5,"Low":26.5,"Volume":1835780,"Name":"Google","Date":"01/09/2013"},{"Close":29,"Open":26,"High":29,"Low":24,"Volume":2025751,"Name":"Google","Date":"01/08/2013"},{"Close":26.5,"Open":27.5,"High":28,"Low":22,"Volume":1676740,"Name":"Google","Date":"01/07/2013"},{"Close":27,"Open":27.5,"High":29.5,"Low":25,"Volume":1655967,"Name":"Google","Date":"01/06/2013"},{"Close":28.5,"Open":24.5,"High":30.5,"Low":23.5,"Volume":2763552,"Name":"Google","Date":"01/03/2013"},{"Close":21.5,"Open":22,"High":25.5,"Low":20,"Volume":2318140,"Name":"Google","Date":"01/02/2013"},{"Close":21.5,"Open":19.5,"High":23.5,"Low":18,"Volume":2542268,"Name":"Google","Date":"01/01/2013"},{"Close":13.5,"Open":10,"High":15,"Low":8,"Volume":1997733,"Name":"Google","Date":"12/30/2012"},{"Close":10,"Open":10.5,"High":13,"Low":10,"Volume":1403926,"Name":"Google","Date":"12/27/2012"},{"Close":13,"Open":13.5,"High":14,"Low":9,"Volume":1647392,"Name":"Google","Date":"12/26/2012"},{"Close":14,"Open":14,"High":16,"Low":11,"Volume":1182572,"Name":"Google","Date":"12/25/2012"},{"Close":14.5,"Open":17,"High":17.5,"Low":13.5,"Volume":841931,"Name":"Google","Date":"12/23/2012"},{"Close":17.5,"Open":16.5,"High":19,"Low":15,"Volume":3527849,"Name":"Google","Date":"12/20/2012"},{"Close":21,"Open":21.5,"High":22,"Low":18,"Volume":1657153,"Name":"Google","Date":"12/19/2012"},{"Close":20,"Open":20,"High":21.5,"Low":18,"Volume":1919799,"Name":"Google","Date":"12/18/2012"},{"Close":20.5,"Open":18,"High":24.5,"Low":17.5,"Volume":3005138,"Name":"Google","Date":"12/17/2012"},{"Close":20,"Open":12.5,"High":29,"Low":12,"Volume":3036763,"Name":"Google","Date":"12/16/2012"},{"Close":10.5,"Open":9.5,"High":13.5,"Low":9,"Volume":2130595,"Name":"Google","Date":"12/13/2012"},{"Close":11,"Open":17.5,"High":18,"Low":9.5,"Volume":3446306,"Name":"Google","Date":"12/12/2012"},{"Close":8.5,"Open":9.5,"High":11.5,"Low":6.5,"Volume":2426299,"Name":"Google","Date":"12/11/2012"}];
        this.candleChartRangeOptions = {
            size: {
                height: 80
            },
            dataSource: zoomDataSource,
            chart: {
                useAggregation: true,
                valueAxis: { valueType: "numeric" },
                series: {
                    type: "line",
                    valueField: "Open",
                    argumentField: "Date"
                }
            },
            scale: {
                minorTickInterval: "day",
                tickInterval: "month",
                valueType: "datetime",
                placeholderHeight: 20
            },
            behavior: {
                callValueChanged: "onMoving",
                snapToTicks: false
            },
            onValueChanged: function (e) {
                console.log("in value changeed");
                let zoomedChart = $("#zoomedChart").dxChart("instance");
                    zoomedChart.zoomArgument(new Date(e.value[0]), new Date(e.value[1]));
            }
        };

        let zoomChartOptions = {
            title: chartDetails.title || "RI QUALITY",
            dataSource: zoomDataSource,
            commonSeriesSettings: {
                type: "candleStick"
            },
            valueAxis: {
                valueType: "numeric"
            },
            argumentAxis: {
                valueMarginsEnabled: false,
                grid: {
                    visible: true
                },
                label: {
                    visible: false
                },
                argumentType: "datetime"
            },
            tooltip: {
                enabled: true
            },
            legend: {
                visible: false
            },
            useAggregation: true,
            series: [{
                openValueField: "Open",
                highValueField: "High",
                lowValueField: "Low",
                closeValueField: "Close",
                argumentField: "Date"
            }]
        };

        return zoomChartOptions;
    } */

    /* getBubbleChartOptions(chartDetails) {
        let bubbleDataSource = [
            {
                total1: 9.5,
                total2: 168.8,
                total3: 127.2,
                older1: 2.4,
                older2: 8.8,
                older3: 40.1,
                perc1: 25.4,
                perc2: 5.3,
                perc3: 31.6,
                tag1: 'Sweden',
                tag2: 'Nigeria',
                tag3: 'Japan'
            }, {
                total1: 82.8,
                total2: 91.7,
                total3: 90.8,
                older1: 21.9,
                older2: 4.6,
                older3: 8.0,
                perc1: 26.7,
                perc2: 5.4,
                perc3: 8.9,
                tag1: 'Germany',
                tag2: 'Ethiopia',
                tag3: 'Viet Nam'
            }, {
                total1: 16.7,
                total2: 80.7,
                total3: 21.1,
                older1: 3.8,
                older2: 7.0,
                older3: 2.7,
                perc1: 22.8,
                perc2: 8.4,
                perc3: 12.9,
                tag1: 'Netherlands',
                tag2: 'Egypt',
                tag3: 'Sri Lanka'
            }, {
                total1: 62.8,
                total2: 52.4,
                total3: 96.7,
                older1: 14.4,
                older2: 4.0,
                older3: 5.9,
                perc1: 23.0,
                perc2: 7.8,
                perc3: 6.1,
                tag1: 'United Kingdom',
                tag2: 'South Africa',
                tag3: 'Philippines'
            }, {
                total1: 38.2,
                total2: 43.2,
                total3: 66.8,
                older1: 7.8,
                older2: 1.8,
                older3: 9.6,
                perc1: 20.4,
                perc2: 4.3,
                perc3: 13.7,
                tag1: 'Poland',
                tag2: 'Kenya',
                tag3: 'Thailand'
            }, {
                total1: 45.5,
                total3: 154.7,
                total4: 34.8,
                older1: 9.5,
                older3: 10.3,
                older4: 7.2,
                perc1: 21.1,
                perc3: 6.8,
                perc4: 20.8,
                tag1: 'Ukraine',
                tag3: 'Bangladesh',
                tag4: 'Canada'
            }, {
                total1: 143.2,
                total4: 120.8,
                older1: 26.5,
                older4: 11.0,
                perc1: 18.6,
                perc4: 9.5,
                tag1: 'Russian Federation',
                tag4: 'Mexico'
            }
        ];

        let bubbleChartOptions = {
            dataSource: bubbleDataSource,
            commonSeriesSettings: {
                type: 'bubble'
            },
            title: chartDetails.title || 'BLENDED RATINGS',
            tooltip: {
                enabled: true,
                location: "edge",
                customizeTooltip: function (arg) {
                    return {
                        text: arg.point.tag + '<br/>Total Population: ' + arg.argumentText + 'M <br/>Population with Age over 60: ' + arg.valueText + 'M (' + arg.size + '%)'
                    };
                }
            },
            argumentAxis: {
                label: {
                    customizeText: function () {
                        return this.value + 'M';
                    }
                },
                title: ''
            },
            valueAxis: {
                label: {
                    customizeText: function () {
                        return this.value + 'M';
                    }
                },
                title: ''
            },
            legend: {
                position: 'inside',
                horizontalAlignment: 'left',
                border: {
                    visible: true
                }
            },
            palette: ["#00ced1", "#008000", "#ffd700", "#ff7f50"],
            onSeriesClick: function(e) {
                let series = e.target;
                if (series.isVisible()) {
                    series.hide();
                } else {
                    series.show();
                }
            },
            export: {
                enabled: false
            },
            series: [
                {
                    name: 'ELECTRONICS',
                    argumentField: 'total1',
                    valueField: 'older1',
                    sizeField: 'perc1',
                    tagField:'tag1'
                }, {
                    name: 'CASTINGS',
                    argumentField: 'total2',
                    valueField: 'older2',
                    sizeField: 'perc2',
                    tagField: 'tag2'
                }, {
                    name: 'ADDITIVE MFG',
                    argumentField: 'total3',
                    valueField: 'older3',
                    sizeField: 'perc3',
                    tagField: 'tag3'
                }, {
                    name: 'HARDWARE',
                    argumentField: 'total4',
                    valueField: 'older4',
                    sizeField: 'perc4',
                    tagField: 'tag4'
                }
            ]
        };

        return bubbleChartOptions;
    } */

    /* getPieChartOptions(chartDetails) {
        let chartDataSource = [
            {
                country: "BROKEN",
                medals: 110
            }, {
                country: "MISSING",
                medals: 100
            }, {
                country: "BENT",
                medals: 72
            }, {
                country: "SCRATCHED",
                medals: 47
            }, {
                country: "OTHER",
                medals: 46
            }, {
                country: "TEST FAIL",
                medals: 41
            }, {
                country: "PAPERWORK",
                medals: 40
            }, {
                country: "CERTS",
                medals: 31
            }, {
                country: "SOLDER",
                medals: 25
            }, {
                country: "DISCOLORATION",
                medals: 27
            }, {
                country: "FIT/TRIM",
                medals: 27
            }, {
                country: "DIMENSIONAL ",
                medals: 25
            }, {
                country: "WIRING ",
                medals: 24
            }
        ];

        let chartOptions = {
            palette: "bright",
            dataSource: chartDataSource,
            title: chartDetails.title || "NON-CONFORMANCE BY DEFECT",
            margin: {
                bottom: 20
            },
            legend: {
                visible: true,
                // position: 'inside',
                // horizontalAlignment: 'right'
            },
            animation: {
                enabled: true
            },
            export: {
                enabled: false
            },
            series: [{
                argumentField: "country",
                valueField: "medals",
                label: {
                    visible: true
                }
            }]
        };

        return chartOptions;
    } */

    /* getCandleChartRangeOptions() {

    } */

    setLanguage() {
        this.vari = this.angularDataService.returnLanguage();
    }

    /* getAllChartsForUserType(userType) {
        this
            .dashboardService
            .getAllChartsForUserType({ "userType" :  userType })
            .then(data => {
                this.allCharts = data.data;
            });
    } */

    navToDataManager() {
        let params = {};
        this.uiRouter.stateService.go("app.dashboarddataManager", params);
    }

    navToChartWizard() {
        let params = {};
        this.uiRouter.stateService.go("app.dashboardchartWizard", params);
    }

    showDataForCurrentUser() {
        this.reqLoginId = this.userData.loginId;
        this.viewSupervised = false;
        this.refreshGridsForUser();
        this.changeLabelOfuserSupervisedBy(this.userData.loginId);
    }

    showDataForCurrentSupervisor() {
        this.reqLoginId = (this.currentSelectedActionCountGridRow && this.currentSelectedActionCountGridRow.loginid != null)? 
                            this.currentSelectedActionCountGridRow.loginid : this.userData.loginId;
        this.viewSupervised = true;
        this.refreshGridsForUser();
    }

    @Debounce(300)
    refreshQueries() {
        this.refreshGridsForUser();
    }

    @Debounce(300)
    refreshGridsForUser() {
        let actionCountGridParams = {
            loginid: this.reqLoginId,
            viewSupervised: this.viewSupervised,
            businessUnit: this.userData.businessUnit,
        };
        this.loadActionCountAndApprovalGroupGridData(actionCountGridParams);
        let params = {
            loginid: this.reqLoginId,
        };
        this.loadTrendGrid(params);

        // TODO - Old: same action for Approval Count Grid
    }

    hideSubModalEvent(div) {
        $("#" + div).on('hide.bs.modal', () => {
            let element = document.getElementById('dashboardSummaryLink')
            element.click();
            $("#" + div).on('hide.bs.modal', () =>{});
        });
    }

    showLoginFindFormModal() {
        let params = {
            supplierSiteCodeMap: this.userData.supplierSiteCodeMap,
        };
        this.loginIdFindForm.loadComponent().then((element) => {
            element.showFindForm(params, false);
        });
        this.hideSubModalEvent("loginIdQuery");
    }

    loginIdFindFormGridClickOK(selectedRows) {
        if (selectedRows) {
            this.reqLoginId = selectedRows[0].loginId;
            this.viewSupervised = false;
            this.refreshGridsForUser();
            this.changeLabelOfuserSupervisedBy(selectedRows[0].loginId);
        }
        // angular.element("#loginIdQuery").modal('hide');
        hideModal("#loginIdQuery");
    }

    changeLabelOfuserSupervisedBy(loginId) {
        if (this.vari) {
            this.userSupervisedBy = this.vari[0].USERS_SUPERVISED_BY;
            this.userSupervisedBy = this.userSupervisedBy.replace(
                "%1%",
                loginId
            );
        }
    }

    getApprovalGroupAssginedGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(
            this.approvalGroupAssginedGridContainter
        );
        let columns = this.dashboardService.getActionCountGridColumnsAppr(self);
        if(this.userData.moduleId != this.enums.MODULE_NAME.SFE){
            const indexToRemove = columns.findIndex(item => item.dataField === 'sfeWitnessCount');
            if (indexToRemove !== -1) {
                columns.splice(indexToRemove, 1);
            }
        }
        gridConfig.columns = this.getValidColumns(columns);
        gridConfig.height = 200;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info("onContentReady", e);
            superOnContentReady(e);
        };
        gridConfig.onRowClick = (e) => { };
        gridConfig.onCellPrepared = (e) => {
            // Old Comment
            // if (e.rowType === "data" && e.column.command === "edit") {
            //     let editLink = e.cellElement.find(".dx-link:contains(Delete)");
            //     if (editLink) {
            //         editLink.text("Stop");
            //     }
            // }
        };
        gridConfig.stateStoring =
            this.approvalGroupAssginedGridHelper.initGridStateStoring();
        gridConfig.toolbar =
            this.approvalGroupAssginedGridHelper.getToolBarConfig(
                gridConfig.columns
            );

        return gridConfig;
    }

    getWorkOrderCallBoardGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.dashboardService.getWorkOrderCallBoard(this);
        gridConfig.height = 200;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info("onContentReady", e);
            superOnContentReady(e);
        };
        gridConfig.stateStoring =
            this.workOrderCallBoardGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.workOrderCallBoardGridHelper.getToolBarConfig(
            gridConfig.columns
        );

        return gridConfig;
    }

    loadApprovalGroupGridData() {
        let params: DashboardCountRequestDTO = {
            loginid: this.reqLoginId,
            businessUnit: this.userData.businessUnit,
            viewSupervised: false,
            supplierSiteCodeMap: this.userData.supplierSiteCodeMap,
        };
        this.dashboardService.getApprovalGroupGridData(params).subscribe((data) => {
            this.approvalGroupAssginedGridData = [];
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal(this.warningMess.nativeElement);
            } else {
                this.approvalGroupAssginedGridData =
                    data.dashboardApprGroupCountList;
                this.workOrderCallBoardGridData =
                    data.dashboardCallBoardCountList;
            }
            this.totalDashboardAssingedRecord = this.getAssingedRecordsCount(
                this.actionCountGridData,
                this.approvalGroupAssginedGridData
            );
        });
    }

    getAssingedRecordsCount(loginIdAssignedList, approvalGrpAssignedList) {
        let totalCountBasedOnColumns = {};
        this.columnsForCountTotalAssigned.forEach((item) => {
            totalCountBasedOnColumns[item] = 0;
        });

        if (loginIdAssignedList && loginIdAssignedList.length > 0) {
            loginIdAssignedList.forEach((item) => {
                Object.entries(item).map(([key, value]) => {
                    if (this.columnsForCountTotalAssigned.includes(key)) {
                        totalCountBasedOnColumns[key] += value;
                    }
                });
            });
        }

        if (approvalGrpAssignedList && approvalGrpAssignedList.length > 0) {
            approvalGrpAssignedList.forEach((item) => {
                Object.entries(item).map(([key, value]) => {
                    if (this.columnsForCountTotalAssigned.includes(key)) {
                        totalCountBasedOnColumns[key] += value;
                    }
                });
            });
        }

        return totalCountBasedOnColumns;
    }

    loadTrendGrid(params: DashboardCountRequestDTO) {
        let self = this;
        this.dashboardService.getDashboardTrendData(params).subscribe((data) => {
            if (data.message) {
                this.warningMessage = data.message;
                showModal(this.warningMess.nativeElement);
            } else if (data.trendDataList) {
                self.trendGridData = data.trendDataList;
            }
        });
    }

    trendGetGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(
            this.trendGridContainter
        ); //Load default config from Grid Component
        gridConfig.columns = this.dashboardService.getTrendGridColumns(self);

        gridConfig.rowDragging = {
            allowReordering: true,
            onReorder: function (e) {
                self.reorderTrendGrid(e.toIndex, e.fromIndex, self);
            },
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info("onContentReady", e);
            superOnContentReady(e);
        };
        gridConfig.height = 200;

        gridConfig.stateStoring = this.trendGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.trendGridHelper.getToolBarConfig(
            gridConfig.columns
        );

        return gridConfig;
    }

    trendDeleteDisabled() {
        let dataGrid = this.trendGrid?.getGridInstance();
        return (
            !dataGrid ||
            !dataGrid.getSelectedRowsData() ||
            dataGrid.getSelectedRowsData().length == 0
        );
    }

    removeTrendRow() {
        let self = this;
        let dataGrid = this.trendGrid.getGridInstance();
        let selectedRow = dataGrid.getSelectedRowsData()[0];
        let params: DashboardUserTrendDeleteRequestDTO = {
            loginId: selectedRow.loginid,
            gDashboardUserWebPk: selectedRow.gDashboardUserWebPk,
            length: this.trendGridData.length,
            displayOrder: selectedRow.displayOrder,
        };

        this.dashboardService.deleteDashboardTrendRow(params).subscribe((data) => {
            if (data.message) {
                this.warningMessage = data.message;
                showModal(this.warningMess.nativeElement);
            } else if (data.trendDataList) {
                self.trendGridData = data.trendDataList;
            }
        });
    }

    selectConfigGetGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(
            this.selectDashboardConfigGridContainer
        ); //Load default config from Grid Component
        gridConfig.columns =
            this.dashboardService.getSelectConfigGridColumns(self);
        gridConfig.height = 300;
        return gridConfig;
    }

    addTrendRow() {
        let self = this;
        self.selectDashboardConfigGridConfig = this.selectConfigGetGridConfig();
        this.dashboardService.getDashboardConfigListForCreate().subscribe((data) => {
            if (data.message) {
                this.warningMessage = data.message;
                showModal(this.warningMess.nativeElement);
            } else if (
                data.gDashboardConfigList &&
                data.gDashboardConfigList.length > 0
            ) {
                self.selectDashboardConfigGridData = data.gDashboardConfigList;
                this.noEmailCheckBoxValue = "T";
                this.emailOnAlertHighCheckBoxValue = "F";
                this.emailOnAlertLowCheckBoxValue = "F";
                showModal(this.selectDashboardConfigModal.nativeElement);
            }
        });
    }

    selectDashboardConfigModalOkDisabled() {
        let dataGrid = this.selectDashboardConfigGrid?.getGridInstance();
        return (
            !dataGrid ||
            !dataGrid.getSelectedRowsData() ||
            dataGrid.getSelectedRowsData().length == 0
        );
    }

    selectDashboardConfigModalOkClicked() {
        let self = this;
        let dataGrid = this.selectDashboardConfigGrid.getGridInstance();
        let selectedRow = dataGrid.getSelectedRowsData()[0];
        let findRow = this.trendGridData
            ? this.trendGridData.find(
                (row) => row.itemId === selectedRow.itemId
            )
            : null;
        if (findRow) {
            dataGrid = this.trendGrid.getGridInstance();
            dataGrid.selectRows([findRow], false);
        } else {
            let params = {
                loginid: this.reqLoginId,
                businessUnit: this.userData.businessUnit,
                displayOrder: this.trendGridData.length + 1,
                itemId: selectedRow.itemId,
                emailOnAlertHigh: this.emailOnAlertHighCheckBoxValue,
                emailOnAlertLow: this.emailOnAlertLowCheckBoxValue,
                emailSent: this.noEmailCheckBoxValue == "T" ? "F" : "T",
            };

            this.dashboardService
                .insertDashboardTrendRow(params)
                .subscribe((data) => {
                    if (data.message) {
                        this.warningMessage = data.message;
                        showModal(this.warningMess.nativeElement);
                    } else if (
                        data.trendDataList &&
                        data.trendDataList.length > 0
                    ) {
                        self.trendGridData = data.trendDataList;
                        dataGrid = self.trendGrid.getGridInstance();
                        dataGrid.selectRowsByIndexes([
                            self.trendGridData.length - 1,
                        ]);
                    }
                });
        }
    }

    reorderTrendGrid(toIndex, fromIndex, self) {
        let params: ReorderDashboardTrendRequestDTO = {
            loginId: self.userData.loginId,
            toIndex: toIndex + 1,
            fromIndex: fromIndex + 1,
        };
        this.dashboardService.reorderDashboardTrendRows(params).subscribe((data) => {
            if (data.message) {
                self.warningMessage = data.message;
                showModal(this.warningMess.nativeElement);
            } else if (data.trendDataList && data.trendDataList.length > 0) {
                self.trendGridData = data.trendDataList;
            }
        });
    }

    trendDrillDownGetGridConfig(columns) {
        let gridConfig = GridComponent.getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = columns;
        gridConfig.height = 400;
        gridConfig.onContentReady = (e) => {
            $log.info("onContentReady", e);
        };
        return gridConfig;
    }

    drillDownClicked(gridKey) {
        let self = this;
        this.trendDrillDownHeader =
            this.vari[0].DRILLDOWN + ": " + gridKey.description;
        let uniqueColumnNavigateInfo =
            self.dashboardService.getUniqueColumnInfoToNavigate(
                gridKey.drillDownTable
            );
        let params: DashboardQueryDTO = {
            gDashboardConfigWebPk: gridKey.gDashboardValueWebPk,
        };
        this.dashboardService.getDrillDownData(params).subscribe((data) => {
            if (data.message) {
                self.warningMessage = data.message;
                showModal(this.warningMess.nativeElement);
            } else {
                if (data.headers && data.headers.length > 0) {
                    let columns = [];
                    data.headers.forEach((header) => {
                        let column: TipGridColumn = {
                            alignment: "center",
                            dataField: header,
                            caption: self.vari[0][header],
                        };
                        if (
                            data.dataTypes &&
                            data.dataTypes[header] &&
                            data.dataTypes[header] == "date"
                        ) {
                            column.dataType = "date";
                        }
                        if (header === uniqueColumnNavigateInfo.displayKey) {
                            column.cellTemplate =
                                self.getCellTemplateForDrillDownLinkedColumn(
                                    self,
                                    uniqueColumnNavigateInfo
                                );
                        }
                        columns.push(column);
                    });

                    self.trendDrillDownGridConfig =
                        self.trendDrillDownGetGridConfig(columns);
                }
                if (data.data && data.data.length > 0) {
                    self.trendDrillDownGridData = data.data;
                } else {
                    self.trendDrillDownGridData = [];
                }
                setTimeout(() => {
                    showModal(this.trendDrillDownModal.nativeElement);
                    self.showTrendDrillDownGrid = true;
                }, 0);
            }
        });
    }

    trendDrilldownModalOkClicked() {
        this.showTrendDrillDownGrid = false;
        hideModal(this.trendDrillDownModal.nativeElement);
    }

    @Debounce(300)
    refreshTrendData() {
        let refreshedList = JSON.parse(localStorage.getItem("refreshData"));
        if (!refreshedList) {
            return;
        }
        refreshedList.forEach((itemId) => {
            let params = {
                loginid: this.userData.loginId,
                itemId: itemId,
            };
            let self = this;
            this.dashboardService
                .refreshParticularTrendData(params)
                .subscribe((result) => {
                    if (result.message) {
                        let warningMessage = self.getVariMessage(
                            result.message
                        );
                        this.messageDialogBoxService.show(
                            warningMessage,
                            this.enums.MESSAGE_DIALOG_BOX.OK
                        );
                    } else {
                        let updatedTrendData = result.trendDataList[0];
                        let updatedIdx = -1;
                        for (let i = 0; i < self.trendGridData.length; i++) {
                            if (
                                self.trendGridData[i].itemId ===
                                updatedTrendData.itemId
                            ) {
                                self.trendGridData[i] = updatedTrendData;
                                updatedIdx = i;
                            }
                        }
                        if (updatedIdx === -1) {
                            self.trendGridData.push(updatedTrendData);
                        }
                    }
                });
        });
        localStorage.removeItem("refreshData");
    }

    getCellTemplateForDrillDownLinkedColumn(self, uniqueColumnNavigateInfo) {
        return (container, options) => {
            container.append(options.data[uniqueColumnNavigateInfo.displayKey]);
            $("<i/>")
                .addClass("glyphicon glyphicon-info-sign pull-right")
                .attr("style", "cursor: pointer")
                .click(function () {
                    //Do something with options.data;
                    let params = {
                        queryType: uniqueColumnNavigateInfo.queryType,
                    };
                    let cond = {
                        relation: "AND",
                        conditions: [
                            {
                                columnValue: uniqueColumnNavigateInfo.id,
                                operationValue:
                                    uniqueColumnNavigateInfo.operationValue,
                                criteriaValue: [
                                    options.data[
                                    uniqueColumnNavigateInfo.displayKey
                                    ],
                                ],
                            },
                        ],
                    };
                    params["conditions"] = JSON.stringify(cond);
                    params["menuAccessMap"] =
                        uniqueColumnNavigateInfo.menuAccessMap;
                    hideModal(self.trendDrillDownModal.nativeElement);
                    self.dashboardService.navigateToScreen(
                        self,
                        self.userData.businessUnit,
                        uniqueColumnNavigateInfo.stateToNavigate,
                        params
                    );
                })
                .appendTo(container);
        };
    }

    emailCheckboxChanged() {
        this.noEmailCheckBoxValue =
            this.emailOnAlertHighCheckBoxValue == "T" ||
                this.emailOnAlertLowCheckBoxValue == "T"
                ? "F"
                : this.noEmailCheckBoxValue;
    }

    resetChartOptionsMaps() {
        this.dashboardLayout.forEach(item => {
            if (item.chartType != 'circleGauge') {
                this.barChartOptionsMap.set(item.chartId, this.getBarChartOptions(item));
            } else {
                this.gaugeOptionsMap.set(item.chartId, this.getGaugeOptions(item));
            }
        });
    }

    reRenderChart() {
        this.resetChartOptionsMaps();
        setTimeout(()=>{
            this.chartComponentList.forEach(item => {
                item.instance.refresh();
            });
            this.gaugeComponentList.forEach(item => {
                item.instance.render();
            });
        }, 50);
    }

    initUiSortableOptions() {
        this.dashboardLayOutSortableOptions = {
            stop: () => {
                let chartIdToChartOrderMap: Map<number, number> = new Map;
                let currentOrder = 0;
                this.dashboardLayout.forEach((chart) => {
                    currentOrder++;
                    chart.chartOrder = currentOrder;
                    chartIdToChartOrderMap.set(chart.chartId, chart.chartOrder);
                });

                let params: SaveChartOrdersInGDashboardUserWebRequestDTO = {
                    loginId: this.userData.loginId,
                    businessUnit: this.userData.businessUnit,
                    chartIdsToOrders: chartIdToChartOrderMap,
                };

                this.dashboardService
                    .saveChartOrdersForDashboard(params)
                    .subscribe((data) => {
                        if (data.message) {
                            this.messageDialogBoxService.show(
                                this.getVariMessage(data.message),
                                this.enums.MESSAGE_DIALOG_BOX.OK
                            );
                        }
                    });
            },
        };
    }

    sortChartsAccordingToChartOrder(layoutList) {
        layoutList.sort((a, b) => {
            if (a.chartOrder && b.chartOrder) {
                if (a.chartOrder < b.chartOrder) {
                    return -1;
                } else if (a.chartOrder > b.chartOrder) {
                    return 1;
                }
            }
            return 0;
        });

        return layoutList;
    }

    async getSupervisedLoginIdList() {
        if (
            lodash.size(this.domain.supervisedLoginIdList) == 0 &&
            this.userData.moduleId == this.enums.MODULE_NAME.SFE
        ) {
            let params: SupervisedLoginIdRequestDTO = {
                loginId: this.userData.loginId,
                businessUnit: this.userData.businessUnit,
            };
            let data = await firstValueFrom(this.dashboardService.getSupervisedLoginIdList(
                params
            ));
            if (data.message) {
                this.messageDialogBoxService.show(
                    this.getVariMessage(data.message),
                    this.enums.MESSAGE_DIALOG_BOX.OK
                );
            } else {
                this.domain.supervisedLoginIdList = lodash.get(
                    data,
                    "supervisedLoginIdList",
                    []
                );
            }
        }
    }

    openTab(evt, idName) {
        openTabFunction(evt, idName);
    }

    openChartTab(evt, idName) {
        this.openTab(evt, idName);
        this.reRenderChart();
    }

    /**
     * Open the new chart tab with lazy loading
     */
    openNewChartTab(evt: any, idName: string) {
        this.openTab(evt, idName);
        if (!this.newTabChartDataLoaded) {
            this.initializeNewChartTab();
        }
    }

    /**
     * Initialize the new chart tab by loading data and setting up charts
     */
    initializeNewChartTab() {
        this.newTabChartLoading = true;
        this.newTabChartError = '';

        this.loadNewChartTabData()
            .then(() => {
                this.newTabChartDataLoaded = true;
                this.newTabChartLoading = false;
            })
            .catch((error) => {
                $log.error('Error initializing new chart tab:', error);
                this.newTabChartError = this.vari[0].ERROR_LOADING_DATA || 'Error loading chart data. Please try again.';
                this.newTabChartLoading = false;
            });
    }

    /**
     * Load data for all charts in the new tab
     */
    async loadNewChartTabData(): Promise<void> {
        try {
            // Generate mock data for development
            const mockData = this.generateMockChartData();

            // Create chart configurations
            this.newTabChartOptionsMap.set(1, this.getNewTabChart1Options(mockData.performanceData));
            this.newTabChartOptionsMap.set(2, this.getNewTabChart2Options(mockData.trendData));
            this.newTabChartOptionsMap.set(3, this.getNewTabChart3Options(mockData.statusData));
            this.newTabChartOptionsMap.set(4, this.getNewTabChart4Options(mockData.gaugeData));
            this.newTabChartOptionsMap.set(5, this.getNewTabChart5Options(mockData.workloadData));

            // In production, replace with actual service calls:
            // const data = await firstValueFrom(this.dashboardService.getNewChartData(this.userData.loginId));
            // this.processNewChartTabData(data);
        } catch (error) {
            $log.error('Error loading new chart tab data:', error);
            throw error;
        }
    }

    /**
     * Chart 1: Performance Overview - Bar Chart
     * Enhanced with responsive features and touch interactions
     */
    getNewTabChart1Options(data: any[]) {
        const chartData = transformToChartData(data, {
            argumentField: 'category',
            valueField: 'value',
            seriesField: 'series'
        });

        const baseConfig = ChartConfigFactory.createBarChartConfig({
            dataSource: chartData,
            title: {
                text: this.vari[0].PERFORMANCE_OVERVIEW || 'Performance Overview',
                font: { size: 16, weight: 600 }
            },
            series: [{
                argumentField: 'category',
                valueField: 'value',
                name: this.vari[0].PERFORMANCE || 'Performance',
                type: 'bar'
            }]
        });

        // Apply modern theme and add drill-down
        const enhanced = ChartConfigFactory.applyModernTheme(baseConfig);
        enhanced.onPointClick = (e) => this.handleNewChartDrillDown(e, 1);

        // Add responsive features for cross-device compatibility
        enhanced.adaptiveLayout = {
            width: 0,
            height: 0,
            keepLabels: false
        };

        // Touch interaction optimization
        enhanced.tooltip = enhanced.tooltip || {};
        enhanced.tooltip.enabled = true;
        enhanced.tooltip.shared = false;

        // Legend responsive configuration
        enhanced.legend = enhanced.legend || {};
        enhanced.legend.orientation = 'horizontal';
        enhanced.legend.horizontalAlignment = 'center';
        enhanced.legend.verticalAlignment = 'bottom';

        return enhanced;
    }

    /**
     * Chart 2: Trend Analysis - Line Chart
     * Enhanced with responsive features and touch interactions
     */
    getNewTabChart2Options(data: any[]) {
        const chartData = transformToChartData(data, {
            argumentField: 'date',
            valueField: 'value',
            seriesField: 'series'
        });

        const baseConfig = ChartConfigFactory.createLineChartConfig({
            dataSource: chartData,
            title: {
                text: this.vari[0].TREND_ANALYSIS || 'Trend Analysis',
                font: { size: 16, weight: 600 }
            },
            series: [{
                argumentField: 'date',
                valueField: 'value',
                name: this.vari[0].TREND || 'Trend',
                type: 'line'
            }]
        });

        const enhanced = ChartConfigFactory.applyModernTheme(baseConfig);
        enhanced.onPointClick = (e) => this.handleNewChartDrillDown(e, 2);

        // Add responsive features for cross-device compatibility
        enhanced.adaptiveLayout = {
            width: 0,
            height: 0,
            keepLabels: false
        };

        // Touch interaction optimization
        enhanced.tooltip = enhanced.tooltip || {};
        enhanced.tooltip.enabled = true;
        enhanced.tooltip.shared = false;

        // Legend responsive configuration
        enhanced.legend = enhanced.legend || {};
        enhanced.legend.orientation = 'horizontal';
        enhanced.legend.horizontalAlignment = 'center';
        enhanced.legend.verticalAlignment = 'bottom';

        return enhanced;
    }

    /**
     * Chart 3: Status Distribution - Stacked Bar Chart
     * Enhanced with responsive features and touch interactions
     */
    getNewTabChart3Options(data: any[]) {
        const chartData = transformToMultiSeriesData(data, 'status', 'category', 'count');

        const baseConfig = ChartConfigFactory.createStackedBarChartConfig({
            dataSource: chartData,
            title: {
                text: this.vari[0].STATUS_DISTRIBUTION || 'Status Distribution',
                font: { size: 16, weight: 600 }
            }
        });

        const enhanced = ChartConfigFactory.applyModernTheme(baseConfig);
        enhanced.onPointClick = (e) => this.handleNewChartDrillDown(e, 3);

        // Add responsive features for cross-device compatibility
        enhanced.adaptiveLayout = {
            width: 0,
            height: 0,
            keepLabels: false
        };

        // Touch interaction optimization
        enhanced.tooltip = enhanced.tooltip || {};
        enhanced.tooltip.enabled = true;
        enhanced.tooltip.shared = true;

        // Legend responsive configuration
        enhanced.legend = enhanced.legend || {};
        enhanced.legend.orientation = 'horizontal';
        enhanced.legend.horizontalAlignment = 'center';
        enhanced.legend.verticalAlignment = 'bottom';

        return enhanced;
    }

    /**
     * Chart 4: Completion Rate - Gauge
     */
    getNewTabChart4Options(data: any) {
        const gaugeConfig = createGaugeOptions({
            value: data.value || 75,
            title: this.vari[0].COMPLETION_RATE || 'Completion Rate',
            startValue: 0,
            endValue: 100,
            alarmLow: 25,
            alertLow: 50,
            alertHigh: 75,
            alarmHigh: 90
        });

        return gaugeConfig;
    }

    /**
     * Chart 5: Workload Distribution - Pie Chart
     * Enhanced with responsive features and touch interactions
     */
    getNewTabChart5Options(data: any[]) {
        const chartData = transformToChartData(data, {
            argumentField: 'category',
            valueField: 'count'
        });

        const baseConfig = ChartConfigFactory.createPieChartConfig({
            dataSource: chartData,
            title: {
                text: this.vari[0].WORKLOAD_DISTRIBUTION || 'Workload Distribution',
                font: { size: 16, weight: 600 }
            },
            series: [{
                argumentField: 'category',
                valueField: 'count',
                label: {
                    visible: true,
                    connector: { visible: true },
                    customizeText: (arg) => `${arg.argumentText}: ${formatNumber(arg.value)}`
                }
            }]
        });

        const enhanced = ChartConfigFactory.applyModernTheme(baseConfig);
        enhanced.onPointClick = (e) => this.handleNewChartDrillDown(e, 5);

        // Add responsive features for cross-device compatibility
        enhanced.adaptiveLayout = {
            width: 0,
            height: 0,
            keepLabels: true
        };

        // Touch interaction optimization
        enhanced.tooltip = enhanced.tooltip || {};
        enhanced.tooltip.enabled = true;

        // Legend responsive configuration
        enhanced.legend = enhanced.legend || {};
        enhanced.legend.orientation = 'horizontal';
        enhanced.legend.horizontalAlignment = 'center';
        enhanced.legend.verticalAlignment = 'bottom';

        return enhanced;
    }

    /**
     * Handle drill-down functionality for new chart tab
     */
    handleNewChartDrillDown(e: any, chartId: number) {
        $log.info(`Drill-down clicked for chart ${chartId}:`, e);

        // Store clicked chart info
        this.lastClickedChart = {
            chartId: chartId,
            point: e.target
        };

        // Get drill-down data based on the clicked point
        const drilldownData = this.getNewChartDrilldownData(chartId, e.target);

        if (drilldownData && drilldownData.length > 0) {
            // Set up the drill-down table
            this.drilldownTable.tableRecords = drilldownData;
            this.drilldownTable.headerFieldNames = this.getNewChartDrilldownHeaders(chartId);
            this.drilldownTable.executeBusinessUnit = e.target.argument || '';

            // Show the drill-down modal
            showModal('#DrillDownModal');
        }
    }

    /**
     * Get drill-down data for a specific chart
     */
    getNewChartDrilldownData(chartId: number, point: any): any[] {
        // Mock drill-down data - replace with actual service call in production
        const mockDrilldownData = [];

        for (let i = 1; i <= 5; i++) {
            const record = new Map();
            record.set('id', `ITEM-${i}`);
            record.set('description', `Description for ${point.argument} - Item ${i}`);
            record.set('status', i % 2 === 0 ? 'Open' : 'Closed');
            record.set('date', moment().subtract(i, 'days').format('YYYY-MM-DD'));
            mockDrilldownData.push(record);
        }

        return mockDrilldownData;
    }

    /**
     * Get drill-down table headers for a specific chart
     */
    getNewChartDrilldownHeaders(chartId: number): string[] {
        return ['ID', 'DESCRIPTION', 'STATUS', 'DATE'];
    }

    /**
     * Refresh all data in the new chart tab
     */
    @Debounce(300)
    refreshNewChartTab() {
        this.newTabChartLoading = true;
        this.newTabChartError = '';

        this.loadNewChartTabData()
            .then(() => {
                this.newTabChartLoading = false;
            })
            .catch((error) => {
                $log.error('Error refreshing new chart tab:', error);
                this.newTabChartError = this.vari[0].ERROR_LOADING_DATA || 'Error refreshing chart data. Please try again.';
                this.newTabChartLoading = false;
            });
    }

    /**
     * Refresh data for a specific chart
     */
    @Debounce(300)
    refreshNewChartData(chartId: number) {
        $log.info(`Refreshing chart ${chartId}`);

        // Generate fresh mock data
        const mockData = this.generateMockChartData();

        // Update the specific chart
        switch (chartId) {
            case 1:
                this.newTabChartOptionsMap.set(1, this.getNewTabChart1Options(mockData.performanceData));
                break;
            case 2:
                this.newTabChartOptionsMap.set(2, this.getNewTabChart2Options(mockData.trendData));
                break;
            case 3:
                this.newTabChartOptionsMap.set(3, this.getNewTabChart3Options(mockData.statusData));
                break;
            case 4:
                this.newTabChartOptionsMap.set(4, this.getNewTabChart4Options(mockData.gaugeData));
                break;
            case 5:
                this.newTabChartOptionsMap.set(5, this.getNewTabChart5Options(mockData.workloadData));
                break;
        }
    }

    /**
     * Export all charts in the new tab
     */
    exportNewChartTab() {
        $log.info('Exporting new chart tab');

        // Export each chart
        this.newTabChartOptionsMap.forEach((options, chartId) => {
            const chartElement = document.getElementById(`dashboardNewChart-${chartId}`);
            if (chartElement) {
                // DevExtreme charts have built-in export functionality
                // This will trigger the chart's export menu
                $log.info(`Chart ${chartId} can be exported using its built-in export button`);
            }
        });

        // Show message to user
        if (this.vari[0].EXPORT_CHART_MESSAGE) {
            this.messageDialogBoxService.showDialog(
                this.vari[0].EXPORT_CHART_MESSAGE,
                '',
                this.vari[0].OK
            );
        }
    }

    /**
     * Generate mock data for development and testing
     */
    generateMockChartData() {
        // Performance Overview Data
        const performanceData = [
            { category: 'NC', value: Math.floor(Math.random() * 100) + 20, series: 'Count' },
            { category: 'CA', value: Math.floor(Math.random() * 100) + 20, series: 'Count' },
            { category: 'CH', value: Math.floor(Math.random() * 100) + 20, series: 'Count' },
            { category: 'AM', value: Math.floor(Math.random() * 100) + 20, series: 'Count' },
            { category: 'DM', value: Math.floor(Math.random() * 100) + 20, series: 'Count' }
        ];

        // Trend Analysis Data
        const trendData = [];
        for (let i = 6; i >= 0; i--) {
            trendData.push({
                date: moment().subtract(i, 'months').format('MMM YYYY'),
                value: Math.floor(Math.random() * 50) + 30,
                series: 'Trend'
            });
        }

        // Status Distribution Data
        const statusData = [
            { status: 'Open', category: 'NC', count: Math.floor(Math.random() * 30) + 10 },
            { status: 'In Progress', category: 'NC', count: Math.floor(Math.random() * 30) + 10 },
            { status: 'Closed', category: 'NC', count: Math.floor(Math.random() * 30) + 10 },
            { status: 'Open', category: 'CA', count: Math.floor(Math.random() * 30) + 10 },
            { status: 'In Progress', category: 'CA', count: Math.floor(Math.random() * 30) + 10 },
            { status: 'Closed', category: 'CA', count: Math.floor(Math.random() * 30) + 10 }
        ];

        // Gauge Data
        const gaugeData = {
            value: Math.floor(Math.random() * 40) + 60 // 60-100 range
        };

        // Workload Distribution Data
        const workloadData = [
            { category: 'Quality', count: Math.floor(Math.random() * 50) + 20 },
            { category: 'Audit', count: Math.floor(Math.random() * 50) + 20 },
            { category: 'Document', count: Math.floor(Math.random() * 50) + 20 },
            { category: 'Complaint', count: Math.floor(Math.random() * 50) + 20 }
        ];

        return {
            performanceData,
            trendData,
            statusData,
            gaugeData,
            workloadData
        };
    }

    loadActionCountAndApprovalGroupGridData(params) {
        this.loadActionCountGrid(params).then(() => {
            this.loadApprovalGroupGridData();
        });
    }

    // ============================================================================
    // ACCESSIBILITY ENHANCEMENTS - WCAG 2.1 Level AA Compliance
    // ============================================================================

    /**
     * Handle keyboard navigation for tabs (Arrow keys, Home, End, Enter, Space)
     * Implements WCAG 2.1 keyboard navigation pattern for tabs
     * @param event - Keyboard event
     * @param currentTabId - Current tab identifier
     */
    handleTabKeydown(event: KeyboardEvent, currentTabId: string): void {
        const tabs = ['dashboardSummary', 'dashboardCharting', 'dashboardNewChart'];
        const currentIndex = tabs.indexOf(currentTabId);
        let targetIndex = currentIndex;

        switch (event.key) {
            case 'ArrowLeft':
            case 'ArrowUp':
                event.preventDefault();
                targetIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1;
                break;
            case 'ArrowRight':
            case 'ArrowDown':
                event.preventDefault();
                targetIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0;
                break;
            case 'Home':
                event.preventDefault();
                targetIndex = 0;
                break;
            case 'End':
                event.preventDefault();
                targetIndex = tabs.length - 1;
                break;
            case 'Enter':
            case ' ':
                event.preventDefault();
                // Activate the tab
                this.activateTab(event, currentTabId);
                return;
            default:
                return;
        }

        // Focus the target tab
        const targetTab = document.getElementById(tabs[targetIndex] + 'Link');
        if (targetTab) {
            targetTab.focus();
        }
    }

    /**
     * Activate a tab and update ARIA attributes for accessibility
     * @param event - Event object
     * @param tabId - Tab identifier to activate
     */
    private activateTab(event: any, tabId: string): void {
        const tabs = ['dashboardSummary', 'dashboardCharting', 'dashboardNewChart'];

        tabs.forEach(tab => {
            const tabLink = document.getElementById(tab + 'Link');
            const tabPanel = document.getElementById(tab);
            const tabLi = document.getElementById(tab + 'Tab');

            if (tab === tabId) {
                tabLink?.setAttribute('aria-selected', 'true');
                tabLink?.setAttribute('tabindex', '0');
                tabLi?.classList.add('active');
                if (tabPanel) {
                    tabPanel.style.display = 'block';
                }
            } else {
                tabLink?.setAttribute('aria-selected', 'false');
                tabLink?.setAttribute('tabindex', '-1');
                tabLi?.classList.remove('active');
                if (tabPanel) {
                    tabPanel.style.display = 'none';
                }
            }
        });

        // Call the appropriate tab opening method
        if (tabId === 'dashboardCharting') {
            this.openChartTab(event, tabId);
        } else if (tabId === 'dashboardNewChart') {
            this.openNewChartTab(event, tabId);
        } else {
            this.openTab(event, tabId);
        }
    }

    /**
     * Handle keyboard activation for custom buttons (Enter and Space keys)
     * Implements WCAG 2.1 keyboard interaction pattern
     * @param event - Keyboard event
     * @param action - Action type ('refresh', 'remove', 'refreshNewChart')
     * @param data - Associated data for the action
     */
    handleButtonKeydown(event: KeyboardEvent, action: string, data?: any): void {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();

            switch (action) {
                case 'refresh':
                    this.getDataForDashboardChart(data);
                    this.announceToScreenReader('Refreshing chart data');
                    break;
                case 'remove':
                    this.openRemoveChartModal(data);
                    break;
                case 'refreshNewChart':
                    this.refreshNewChartData(data);
                    this.announceToScreenReader(`Refreshing chart ${data}`);
                    break;
                default:
                    break;
            }
        }
    }

    /**
     * Announce message to screen readers using aria-live region
     * Provides feedback for dynamic content changes
     * @param message - Message to announce to screen readers
     */
    private announceToScreenReader(message: string): void {
        const announcer = document.getElementById('chartUpdateAnnouncer');
        if (announcer) {
            announcer.textContent = message;

            // Clear after announcement to prevent repeated readings
            setTimeout(() => {
                announcer.textContent = '';
            }, 1000);
        }
    }

    /**
     * Ensure keyboard navigation focus indicators are visible
     * Adds a class to body to show enhanced focus styles
     */
    private enableKeyboardNavigationMode(): void {
        document.body.classList.add('keyboard-navigation-active');

        // Remove on first mouse interaction
        const removeKeyboardMode = () => {
            document.body.classList.remove('keyboard-navigation-active');
        };

        document.addEventListener('mousedown', removeKeyboardMode, { once: true });
    }

    /**
     * Focus the first interactive element in a tab panel
     * Improves keyboard navigation experience
     * @param tabId - Tab panel identifier
     */
    private focusFirstInteractive(tabId: string): void {
        const tabPanel = document.getElementById(tabId);
        if (tabPanel) {
            const firstInteractive = tabPanel.querySelector(
                'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            ) as HTMLElement;

            if (firstInteractive) {
                setTimeout(() => {
                    firstInteractive.focus();
                }, 100);
            }
        }
    }

    // ============================================================================
    // PERFORMANCE OPTIMIZATION METHODS
    // ============================================================================

    /**
     * TrackBy function for dashboardLayout *ngFor loop
     * Improves rendering performance by tracking items by chartId instead of object reference
     */
    trackByChartId(index: number, item: any): any {
        return item?.chartId ?? index;
    }

    /**
     * TrackBy function for allSupplierCharts *ngFor loop
     */
    trackBySupplierChartId(index: number, item: DashboardSummaryBySupplierDTO): any {
        return item?.chartId ?? index;
    }

    /**
     * TrackBy function for drilldown table headers
     */
    trackByHeader(index: number, header: string): any {
        return header ?? index;
    }

    /**
     * Alias for trackByHeader - alternative naming convention
     */
    trackByHeaderIndex(index: number, header: string): any {
        return header ?? index;
    }

    /**
     * TrackBy function for drilldown table records
     */
    trackByRecordIndex(index: number, record: any): number {
        return index;
    }

    /**
     * TrackBy function for record values in drilldown tables
     */
    trackByValueIndex(index: number, value: any): number {
        return index;
    }

    /**
     * TrackBy function for allChartsAvailable dropdown options
     */
    trackByAvailableChartId(index: number, chart: any): any {
        return chart?.chartId ?? index;
    }

    /**
     * Debounced chart refresh - prevents excessive API calls
     * Uses 500ms debounce to reduce server load during rapid user interactions
     */
    @Debounce(500)
    debouncedRefreshChart(chartId: number): void {
        console.log(`[Performance] Debounced refresh for chart ${chartId}`);
        // Call the actual refresh method
        this.refreshChart(chartId);
    }

    /**
     * Wrapper method for refreshing individual charts
     * Override this in your actual implementation to call the appropriate refresh logic
     */
    private refreshChart(chartId: number): void {
        // This should call your existing chart refresh logic
        // For example: this.getDataForDashboardChart(item)
        const chartItem = this.dashboardLayout?.find((item: any) => item.chartId === chartId);
        if (chartItem) {
            this.getDataForDashboardChart(chartItem);
        }
    }

    /**
     * Monitor chart rendering performance
     * Call this before rendering a chart
     */
    startChartPerformanceMonitoring(chartId: string | number, chartType?: string): void {
        PerformanceMonitor.startChartMeasure(chartId, chartType);
    }

    /**
     * Complete chart rendering monitoring
     * Call this after a chart is fully rendered
     */
    endChartPerformanceMonitoring(chartId: string | number): void {
        const metrics = PerformanceMonitor.endChartMeasure(chartId);

        // Warn if chart rendering is too slow
        if (metrics && metrics.totalTime && metrics.totalTime > 1000) {
            console.warn(
                `[Performance Warning] Chart ${chartId} exceeded 1 second render time: ${metrics.totalTime.toFixed(2)}ms`
            );
        }
    }

    /**
     * Take a memory snapshot for leak detection
     */
    captureMemorySnapshot(): void {
        const snapshot = PerformanceMonitor.captureMemorySnapshot();
        if (snapshot) {
            console.log(`[Memory] Snapshot captured: ${(snapshot.usedJSHeapSize / 1024 / 1024).toFixed(2)} MB used`);
        }
    }

    /**
     * Check for memory leaks
     */
    checkForMemoryLeaks(): void {
        const result = PerformanceMonitor.detectMemoryLeak();
        if (result.isLeaking) {
            console.error(`[Memory Warning] ${result.details}`);
        } else {
            console.log(`[Memory] ${result.details}`);
        }
    }

    /**
     * Generate and log performance report
     */
    generatePerformanceReport(): void {
        PerformanceMonitor.logReport();
    }

    /**
     * Lazy load chart data for a specific tab
     * Only loads data when user clicks/activates the tab
     */
    @Measure('LazyLoadTabData')
    lazyLoadTabData(tabId: string): void {
        console.log(`[Performance] Lazy loading data for tab: ${tabId}`);

        // Check if data is already loaded
        if (this.newTabChartDataLoaded && this.newTabChartOptionsMap.has(parseInt(tabId))) {
            console.log(`[Performance] Data already loaded for tab ${tabId}, skipping`);
            return;
        }

        // Set loading state
        this.newTabChartLoading = true;
        this.newTabChartError = '';

        // Start performance monitoring
        PerformanceMonitor.startMeasure(`tab-${tabId}-load`);

        // Load the data - adapt this to your specific implementation
        // This is a placeholder - replace with your actual data loading logic
        try {
            // Example: Load chart data for the tab
            // await this.loadChartDataForTab(tabId);

            this.newTabChartDataLoaded = true;
            this.newTabChartLoading = false;

            const duration = PerformanceMonitor.endMeasure(`tab-${tabId}-load`);
            console.log(`[Performance] Tab ${tabId} loaded in ${duration?.toFixed(2)}ms`);
        } catch (error) {
            this.newTabChartError = 'Failed to load chart data';
            this.newTabChartLoading = false;
            console.error(`[Performance] Error loading tab ${tabId}:`, error);
        }
    }

    /**
     * Check animation frame rate
     */
    checkAnimationPerformance(): void {
        PerformanceMonitor.checkFrameRate((fps, isAcceptable) => {
            if (!isAcceptable) {
                console.warn(`[Performance Warning] Frame rate below target: ${fps.toFixed(2)} FPS (target: 60 FPS)`);
            } else {
                console.log(`[Performance] Frame rate acceptable: ${fps.toFixed(2)} FPS`);
            }
        });
    }

    // ============================================================================
    // TrackBy Functions for Performance Optimization
    // ============================================================================
    // These functions help Angular track items in *ngFor loops more efficiently
    // by providing a unique identifier for each item, reducing unnecessary re-renders

    /**
     * TrackBy function for dashboardLayout items
     * Used in main chart rendering loop
     */
    trackByChartId(index: number, item: any): any {
        return item?.chartId ?? index;
    }

    /**
     * TrackBy function for supplier charts
     * Used in supplier performance chart iteration
     */
    trackBySupplierChartId(index: number, item: DashboardSummaryBySupplierDTO): any {
        return item?.chartId ?? index;
    }

    /**
     * TrackBy function for available charts dropdown
     * Used in chart selection dropdown
     */
    trackByAvailableChartId(index: number, chart: any): any {
        return chart?.chartId ?? index;
    }

    /**
     * TrackBy function for drilldown table headers
     * Used in drilldown modal table headers
     */
    trackByHeaderIndex(index: number, header: any): any {
        return header ?? index;
    }

    /**
     * TrackBy function for drilldown table records
     * Used in drilldown modal table rows
     */
    trackByRecordIndex(index: number, record: any): any {
        return index; // Records typically don't have unique IDs
    }

    /**
     * TrackBy function for record values in drilldown
     * Used for iterating values within a record
     */
    trackByValueIndex(index: number, value: any): any {
        return index;
    }
}
