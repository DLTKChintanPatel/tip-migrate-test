import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { QueryBuilderConfig, QueryBuilderField, QueryParamsType, QuerySourceType } from "../../tipBasicComponents/query-builder/query-builder.types";
import { SupplierMasterService } from "../supplierMaster.svc";
import { SupplierMasterCommonController } from "../supplierMasterCommon.controller";
import { SupplierMasterDomainNew } from "../supplierMasterNew.domain";
import { SupplierQueryService } from "./supplierQuery.svc";
import $log from 'hlog';
import DataSource from "devextreme/data/data_source";
import { GridComponent, gridDoubleClick } from "../../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../../tipBasicComponents/grid/gridHelper.util";
import { TipPivotGridComponent } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
import { dateToFrmtDate } from "src/sm_client/app/utils/dateUtils";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { TipPivotGridHelper } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import lodash from "lodash";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../common/enums-angular";
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { TipPivotGridConfig } from "../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types";
import { SupplierListResultDTO } from "src/sm_client/app/common/dataservice/dto/supplierListResultDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { GVendorRequestDTO } from "src/sm_client/app/common/dataservice/dto/gVendorRequestDTO.model";
import dxDataGrid from "devextreme/ui/data_grid";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";


@Component({
    templateUrl: './supplierQuery.html',
    selector: 'supplier-query'
})
export class SupplierQueryComponent extends SupplierMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    queryArg: QueryBuilderConfig;
    autoload: boolean;
    addCol: {[key: string]: QueryBuilderField;};
    internalUser: boolean;
    smListGridContainer: string;
    smListGenericName: string;
    caTypeListGridContainer: string;
    vnumbers: string;
    pivotGridConfig: TipPivotGridConfig = {};
    smListGridConfig: any;
    loadPivotGrid: boolean;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    counter: number;
    gridCanEdit: boolean;
    smRecord: any;
    smRowData: any;
    mapSource: DataSource;
    smListGridHelper: GridHelper;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    smLineItem: any;
    @ViewChild('smListGrid') smListGrid: GridComponent;
    isSmSupplierQueryViewOnly: boolean;
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;

    constructor( public domain: SupplierMasterDomainNew, public tipSharedService: TipSharedService, public supplierQueryService: SupplierQueryService,
        public notificationService: NotificationService, public supplierMasterService: SupplierMasterService) {
        super('supplierQuery', domain, tipSharedService, notificationService, supplierMasterService);
    }

    ngOnInit(): void {
        super.onInit();
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.smListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_LIST_CONTAINER;
        if (this.userData.activateSupplierBySiteCode) {
            this.smListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_QUERY_GENERIC_NAME_SITE_MANAGED;
        } else {
            this.smListGenericName = GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_QUERY_GENERIC_NAME_NON_SITE_MANAGED;
        }
        this.caTypeListGridContainer = 'caTypeListGridContainer';
        this.vnumbers = this.userData.suppliers;
        this.domain.setSupplierSelected(false);
        $log.info("domain.supplierSelected: " + this.domain.supplierSelected);
        let self = this;
        this.smListGridData = this.domain.getSupplierList();
        this.loadPivotGrid = true;
        this.pivotGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.SUPPLIER_MASTER_LIST_PIVOT_GENERIC_NAME;
        this.counter = 1;

        this.gridCanEdit = true;
        this.activate();
        this.addCol = {};
        this.addCol.active = {
            "display": 'ACTIVE',
            "val":     true
        };
        this.addCol.scheduledAssetsOnly = {
            "display": this.showChildBUCheckBox(),
            "label": 'INCLUDE_CHILD_BU',
            "val":     false
        };
        // query builder component initialization
        this.queryArg = {
            "queryType":    'SM',
            "accessName":   'SRfrmSupplier3',
            "useDefault":   true,
            "autoLoad":     !listNullOrEmpty(this.domain.currentGridResults) ? false : true,
            "addCol":       this.addCol
        };
        this.subscribeToEventQueueService(this.domain, "SUPPLIER_CHANGED", () => {
            self.smRecord = self.smRowData = self.domain.getSmRecord();
            self.loadGVendor().then(() => self.changeSelectedRow());
            self.clearDone();
        });

        self.mapSource = new DataSource ({
            "store":    this.smListGridData,
            "paginate": false
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.smListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.smListGridContainer, this.smListGenericName, this.smListGrid.getGridInstance());

        if (this.vari) {
            this.smListGridConfig = this.getListGridConfig();
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                this.smListGridConfig = this.getListGridConfig();
            });
        }
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.smListGridConfig = this.getListGridConfig();
        });
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        setTimeout(() => {
            this.updatePivotDataSource();
            this.setPivotGridConfig();
        }, 100);
    }

    getListGridConfig(): TipGridConfig<SupplierListResultDTO> {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.smListGridContainer, true);
        gridConfig.columns = this.supplierQueryService.getSupplierQueryGridColumnsT(this.vari[0], this.userData.activateSupplierBySiteCode);
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.dataEdited = false;
            self.clearDone();
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = e.component;

            let filter = dataGrid.getCombinedFilter();
            $log.info('filter', filter);
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && lodash.size(self.smListGridData)) {
                if (this.firstLoad) {
                    this.firstLoad = false;
                    e.component.selectRowsByIndexes([0]);
                    self.smRowData = e.component.getSelectedRowsData()[0];
                    if (self.smRowData) {
                        self.domain.currentRecordIndex = 0;
                        this.setRespectiveData();
                        super.setHeaderInfo(self.smRowData);
                        super.getSupplierSites();
                    }
                } else {
                    let tempCurrentSelectedIndex = 0;
                    if (this.domain.getCurrentSupplier()) {
                        tempCurrentSelectedIndex = this.smListGridData.indexOf(this.domain.getCurrentSupplier())
                    }
                    this.domain.currentRecordIndex =  tempCurrentSelectedIndex < 0 ? 0: tempCurrentSelectedIndex;
                    this.smRowData = this.smListGridData[this.domain.currentRecordIndex];

                    if (this.smRowData) {
                        this.setRespectiveData();
                        this.changeSelectedRow();
                    }
                }
            }

            if (self.mapSource) {
                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentGridResults = this.mapSource.store() ? (this.mapSource.store() as any)._array.slice() : [];

                if (filter || sortOptions) {
                    self.mapSource.load().then(function (items) {
                        self.domain.currentGridResults = items;
                        self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.getCurrentSupplier());
                        self.changeSelectedRow();
                    });
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.smRowData = e.data;
                if (self.smRowData) {
                    if (gridDoubleClick(e)) {
                        self.getSrSetupRecord(self.smRowData)
                            .then(data => {
                                self.domain.setSrSetup(data);
                                self.navigateToGeneralTab(self.smRowData);
                            });
                    } else {
                        self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                        this.setRespectiveData();
                    }
                }
            }
        };
        gridConfig.stateStoring = this.smListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.smListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));

        return gridConfig;
    }

    setRespectiveData(): void {
        this.domain.setSmRecord(this.smRowData);
        this.smRecord = this.smRowData;
        this.domain.setCurrentSupplier(this.smRowData);
        this.domain.setSupplierSelected(true);
        this.domain.setCurrentSiteCode(this.smRowData.siteCode ? this.smRowData.siteCode : (this.userData.businessUnitObj.activateSupplierBySiteCode !== 'T' ? this.userData.businessUnitObj.defaultSiteCode : "N/A"));
        $log.info("domain.supplierSelected: " + this.domain.supplierSelected);
        this.domain.setCurrentSupplierNumber(this.smRowData.supplier);
        this.domain.setSupplierBusinessUnit(this.smRowData.businessUnit);
        this.domain.setSupplierReadOnly((this.smRowData.businessUnit == this.userData.businessUnit && this.smRowData.rStatus == 'A') ? false : true);
        setTimeout(() => {
            this.getSrSetupRecord(this.smRowData).then(data => {
                this.domain.setSrSetup(data);
            });
        }, 360);
    }

    refreshData(): void {
        if (this.domain.query) {
            this.queryArg.autoLoad = false;
            let params = this.domain.query;
            this.loadSupplierList(params);
        }
    }

    defaultSuppliers(): void {
        this.angularDataService.getDefaultVNumbers().subscribe(data =>{
            $log.info("defaultSuppliers: " + data);
            if ( data ) {
                $log.info("vnumbers: " + data.vnumbers.length);
                this.angularDataService.getUser().getUserData().suppliers = new Set(data.vnumbers);
                $log.info("suppliers: " + this.angularDataService.getUser().getUserData().suppliers.size);
            }
        });
    }

    navigateToGeneralTab(smRecord: SupplierListResultDTO): void {
        super.setHeaderInfo(smRecord);
        this.navigateToFirstAvailable(smRecord);
    }

    activate(): void {
        super.activate();
        this.smRecord = {};
        this.smLineItem = {};
    }

    queryData(queryParams: QueryParamsType) {
        this.loadSupplierList(queryParams.params, queryParams.querySource);
    }

    loadSupplierList(query, qsource?: QuerySourceType) {
        console.log("loadSupplierList: " + query);
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(query);
        }
        if ( query ) {
            query.rStatus = this.addCol.active.val ? 'A' : 'I';
            query.queryLbu = this.addCol.scheduledAssetsOnly.val;
            this.domain.setQuery(query);
            var self = this;
            this.supplierMasterService.getSupplierListData(query)
                .subscribe(data => {
                    $log.info('Received: ', data);
                    if (data.message && !self.isMessageTypeInfo(data.message, data.messageType)) {
                        self.warningMessage = self.getVariMessage(data.message);
                        showModal( '#warningMessSupplierQuery' );
                        //this.$state.go('error', { data: data.message });
                    } else {
                        self.pivotGridConfig = {};
                        self.loadPivotGrid = false;
                        self.smListGridData = data.supplierListResponseDTO;
                        this.updatePivotDataSource();
                        this.firstLoad = true;
                        self.mapSource = new DataSource({
                            "store":    this.smListGridData,
                            "paginate": false
                        });
                        if (self.smListGridData) {
                            for (var i = 0; i < self.smListGridData.length; i++) {
                                self.smListGridData[i].lastReceipt = dateToFrmtDate(self.smListGridData[i].lastReceipt);
                            }
                            self.domain.setSupplierList(self.smListGridData);
                            if (self.smListGridData.length) {
                                self.domain.setCurrentSupplier(self.domain.supplierList[0]);
                                self.domain.setSupplierSelected(true);
                            } else {
                                self.domain.setCurrentSupplier({});
                                self.domain.setSupplierSelected(false);
                            }
                            self.domain.setDomainData(self.smListGridData[0]);
                        }
                        setTimeout(() => {
                            self.loadPivotGrid = true;
                            self.setPivotGridConfig();
                        }, 100);
                        $log.info('loadSupplierList RESULTS: ', self.smListGridData);
                    }
                });
        } else {
            this.pivotGridConfig = {};
            this.loadPivotGrid = false;
            if (this.domain.supplierList && this.domain.supplierList.length > 0) {
                this.smListGridData = this.domain.supplierList;
            } else {
                this.smListGridData = [];
            }

            this.mapSource = new DataSource({
                "store":    this.smListGridData,
                "paginate": false
            });

            if (this.smListGridData) {
                for (var i = 0; i < this.smListGridData.length; i++) {
                    this.smListGridData[i].lastReceipt = dateToFrmtDate(this.smListGridData[i].lastReceipt);
                }
                this.domain.setSupplierList(this.smListGridData);
                if (this.smListGridData.length) {
                    this.domain.setCurrentSupplier(this.domain.supplierList[0]);
                    this.domain.setSupplierSelected(true);
                } else {
                    this.domain.setCurrentSupplier({});
                    this.domain.setSupplierSelected(false);
                }
            }
            setTimeout(() => {
                this.loadPivotGrid = true;
                this.setPivotGridConfig();
            }, 100);
            $log.info('loadSupplierList RESULTS: ', this.smListGridData);
            if (this.domain.currentSupplier) {
                let dataGrid = this.getGridInstance();
                if ( dataGrid ) {
                    dataGrid.selectRows([this.domain.currentSupplier], false);
                }
            }
        }
    }

    getGridInstance() {
        return  this.smListGrid.getGridInstance();
    }

    loadGVendor(): Promise<any> {
        if (this.domain.getCurrentSupplierNumber() && this.domain.getSupplierBusinessUnit()) {
            let gVendorRequestDto: GVendorRequestDTO = {
                "vnumber":      this.domain.getCurrentSupplierNumber(),
                "businessUnit": this.domain.getSupplierBusinessUnit()
            };
            return firstValueFrom(this.supplierQueryService.getGVendor(gVendorRequestDto))
                .then(data => {
                    this.smRecord.supplier = data.vnumber;
                    this.smRecord.supplierName = data.vname;
                    this.smRecord.parentSupplierID = data.parentVNumber;
                    this.smRecord.poYearToDate = data.poYrToDateAmt;
                    this.smRecord.previousYearPOTotal = data.prevsYrPoTotalAmt;
                    this.smRecord.paymentYearToDate = data.pymntYrToDateAmt;
                    this.smRecord.supplierLimitedToToolManufacturing = data.toolMfgOnly;
                    this.smRecord.calibrationSupplier = data.calibrationSupplier;
                    this.smRecord.suppressEscalationEmail = data.suppressEscalationEmail;
                    this.smRecord.attachmentGrp = data.attachmentGrp;
                    this.smLineItem.vtype = data.vtype;
                    this.smRecord.supplierMtsn = data.supplierMtsn;
                    this.smRecord.appliesToFracas = data.appliesToFracas;
                    this.smRecord.fromHost = data.fromHost;
                    this.smRecord.vstatus = data.vstatus;
                    this.smRecord.rStatus = data.rstatus;
                    this.smRecord.supplierStatus = data.supplierStatus;
                    this.smRecord.businessUnit = data.businessUnit;
                    this.smRecord.dateLastLogin = data.dateLastLogin;
                    this.smRecord.lastReceipt = data.vlastRec;

                    // super.setHeaderInfo(this.smRecord);
                    if ( this.smRecord.businessUnit == this.userData.businessUnit && this.smRecord.rStatus == 'A') {
                        this.domain.setSupplierReadOnly(false);
                    } else {
                        this.domain.setSupplierReadOnly(true);
                    }
                });
        }
    }

    applyMenuItemAccess(): void {
        /*Based on menu item access set following flag
        For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly(): void {
        this.isSmSupplierQueryViewOnly = true;
        this.gridCanEdit = false;
    }

    changeSelectedRow(): void {
        let dataGrid = this.smListGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSupplier], false);
        dataGrid.refresh();
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
    }

    scrollToSelectedListRow(dataGrid: dxDataGrid, rowIndex: number) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    refreshList(): void {
        let lastQuery = this.domain.getQuery();
        if (lastQuery) {
            this.loadSupplierList(lastQuery);
        }
    }

    setPivotGridConfig(): void {
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    buildAdditionalGridColumns(): any {
        let dataGrid = this.getGridInstance();
        let columns = this.supplierQueryService.getSupplierQueryGridColumnsT(this.vari[0], this.userData.activateSupplierBySiteCode);
        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.smListGridData, columns, []);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource(): void {
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.smListGridData,
            this.buildAdditionalGridColumns());
    }


}
