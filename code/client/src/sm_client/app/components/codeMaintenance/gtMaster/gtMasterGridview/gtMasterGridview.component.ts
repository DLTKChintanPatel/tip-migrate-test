'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, effect, viewChild } from "@angular/core";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GtMasterCommonController } from "../gtMasterCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { GtMasterService } from "../gtMaster.service";
import { ExtendedGtMaster, GtMasterDomain } from "../gtMaster.domain";
import { GtMasterGridViewService } from "./gtMasterGridview.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
import { GridComponent, gridDoubleClick } from '../../../tipBasicComponents/grid/grid.component';
import { TipPivotGridComponent } from '../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../../tipBasicComponents/query-builder/query-builder.types';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ContractFindFormComponent, ContractFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component';
import { CustomerFindFormComponent, CustomerFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { AssetFamilyFindFormComponent, AssetFamilyFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { GtMasterHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterHistRequestDTO.model';
import { GTMasterMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gTMasterMassUpdateRequestDTO.model';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { TipPivotGridConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { TipPivotGridHelper } from '../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import { TipGridConfig, TipGridConfigPreparationParams, TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { AcGtAccess } from 'src/sm_client/app/common/dataservice/domain/acGtAccess.model';
import { GtTypeDomain } from '../../gtType/gtType.domain';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import CustomStore from 'devextreme/data/custom_store';
import { LoadResultObject } from "devextreme/common/data/custom-store";
import dxDataGrid from "devextreme/ui/data_grid";
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';

@Component({
    selector: 'gt-master-grid-view',
    templateUrl: './gtMasterGridView.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
    TipPivotGridComponent,
    QueryBuilderComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    DxCheckBoxModule,
    GridComponent,
    ContractFindFormComponent,
    CustomerFindFormComponent,
    PartNumberFindFormComponent,
    AssetFamilyFindFormComponent
  ]
})
export class GtMasterGridViewComponent extends GtMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    gridListContainer: string;
    gridListGenericName: string;
    gridListConfig: TipGridConfig<ExtendedGtMaster>;
    gtTypeList: string[];
    stockroomList: string[];
    partNumberMRUValues: string[];
    routingListGridData: ExtendedGtMaster[];
    gtStockRoomListWithDups: AcGtAccess[];
    gtStockRoomList: AcGtAccess[];
    selectedGtMasters: ExtendedGtMaster[];
    massUpdatePartNumber: string;
    massUpdateOwningContract: string;
    massUpdateContractAuthDoc: string;
    massUpdateContractAuthDate: Date;
    massUpdateOwningOrganization: string;
    massUpdateLocation: string;
    massUpdateAssetFamily: string;
    owningContractClean: boolean;
    contractAuthDocClean: boolean;
    dateAuthDocClean: boolean;
    customerClean: boolean;
    stockRoomLocationClean: boolean;
    partNumClean: boolean;
    assetFamilyClean: boolean;
    gtMasterListGridHelper: GridHelper;
    loadPivotGrid: boolean;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    pivotGridConfig: TipPivotGridConfig = {};
    pivotDataSource: PivotGridDataSource;
    pivotGridHelper: TipPivotGridHelper;
    gtMasterListGridCustomStore: CustomStore;

    gtMasterListGridComponent = viewChild.required<GridComponent>(GridComponent);
    pivotGridComponent = viewChild.required<TipPivotGridComponent>(TipPivotGridComponent);

    contractFindFormRef = viewChild<ContractFindFormComponent>(ContractFindFormComponent);
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();

    customerFindFormRef = viewChild<CustomerFindFormComponent>(CustomerFindFormComponent);
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();

    partNumberFindFormRef = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();

    assetFamilyFindFormRef = viewChild<AssetFamilyFindFormComponent>(AssetFamilyFindFormComponent);
    assetFamilyFindForm = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();

    constructor(private gtMasterGridViewService: GtMasterGridViewService, public gtMasterService: GtMasterService, public domain: GtMasterDomain, public notificationService: NotificationService, public tipSharedService: TipSharedService, public gtTypeDomain: GtTypeDomain, router: Router) {
        super("gtMasterGridView", gtMasterService, domain, tipSharedService, notificationService, gtTypeDomain, router);
        this.setupLazyLoadedComponentEffects();
    }

    private setupLazyLoadedComponentEffects(): void {
        effect(() => {
            const component = this.contractFindFormRef();
            if (component) {
                this.contractFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.customerFindFormRef();
            if (component) {
                this.customerFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.partNumberFindFormRef();
            if (component) {
                this.partNumberFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        effect(() => {
            const component = this.assetFamilyFindFormRef();
            if (component) {
                this.assetFamilyFindForm.componentSetter(component);
            }
        }, { allowSignalWrites: true });

        // Watch for data changes to trigger grid refresh
        effect(() => {
            this.domain.refreshDataSource();
            // Refresh grid when parent notifies of data changes (save/delete/reactivate)
            if (this.domain.lastQuery && this.gtMasterListGridHelper) {
                this.refreshList();
            }
        }, { allowSignalWrites: true });
    }

    ngOnInit(): void {
        super.onInit();
        this.getGtType();
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_MASTER_LIST_GENERIC_NAME;
        this.pivotGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_MASTER_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_MASTER_LIST_PIVOT_GENERIC_NAME;
        this.gtTypeList = [ '' ];
        this.stockroomList = [ '' ];
        this.loadPivotGrid = true;
        this.getStockRoomLocation();
        this.domain.addCol = {};
        this.domain.addCol.gtTypeStockroom = {
            "display":        true,
            "gtType":         this.userData.gtData.gtype,
            "stockroom":      this.userData.gtData.stockRoom,
            "gtTypeList":     this.gtTypeList,
            "stockroomList":  this.stockroomList,
            "gtTypeLabel":    'GTYPE',
            "stockroomLabel": 'STOCK_ROOM'
        };
        this.domain.addCol.active = {
            "display": 'ACTIVE',
            "val":     this.domain.lastQuery?.rStatus != "I"
        };

        this.domain.queryArg = {
            "queryType":    'GT_MS',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     listNullOrEmpty(this.domain.getListGridCurrentPageResults()),
            "addCol":       this.domain.addCol
        };

        this.partNumberMRUValues = this.tipSharedService.angularDataService.getMRUList("partNumberMRU");
        this.routingListGridData = [];

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            this.refreshList();
        });
        if(this.domain.isRecordRefreshing) {
            this.refreshList();
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
            this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
        }
    }

    ngAfterViewInit(): void {
        this.gtMasterListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridListContainer,
                                                                    this.gridListGenericName, this.getGridInstance());
        this.gridListConfig = this.getListGridConfigs();
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer,
            this.pivotGridGenericName, this.pivotGridComponent().getPivotInstance());

        this.loadListGridBasedOnPreviousActions();
        this.checkRecordLockStatusForRefreshingList(this.domain.currentSelectedRecord()?.toolNum);
    }

    getGridInstance(): dxDataGrid {
        return this.gtMasterListGridComponent()?.getGridInstance();
    }

    loadListGridBasedOnPreviousActions(): void {
        if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
            this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.gtMasterListGridComponent());
            this.loadGTMasterData();
        } else if (!isObjectNullOrEmpty(this.domain.lastQuery)) {
            this.domain.queryArg.autoLoad = false;
            this.loadGTMasterData(this.domain.lastQuery);
        }
    }

    getStockRoomLocation () {
        this.gtStockRoomListWithDups = [];
        let gtStockRoomList = [];
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.gtMasterGridViewService.getToolTypeToStockRoom(request))
            .then(data => {
                if (data.message) {
                    this.navigate(['error'], { "data": data.message });
                } else {
                    this.gtStockRoomListWithDups = data.gtAccess; // list of AcGtAccess records
                    let stockRoomMap = {};
                    for (let i = 0; i < this.gtStockRoomListWithDups.length; i++) {
                        let key = this.gtStockRoomListWithDups[i].gtype + this.gtStockRoomListWithDups[i].stockRoom;
                        if (!stockRoomMap[key]) {
                            stockRoomMap[key] = [];
                            gtStockRoomList.push(this.gtStockRoomListWithDups[i]);
                            stockRoomMap[key].push(this.gtStockRoomListWithDups[i].acGtsn);
                        } else {
                            stockRoomMap[key].push(this.gtStockRoomListWithDups[i].acGtsn);
                        }
                    }
                    for (let i = 0; i < gtStockRoomList.length; i++) {
                        let groupKey = gtStockRoomList[i].gtype + gtStockRoomList[i].stockRoom;
                        gtStockRoomList[i].gtsnGroup = stockRoomMap[groupKey];
                    }
                    this.gtStockRoomList = gtStockRoomList;
                    for (let item of this.gtStockRoomList) {
                        if (this.gtTypeList.indexOf(item.gtype) == -1) {
                            this.gtTypeList.push(item.gtype);
                        }
                        if (this.stockroomList.indexOf(item.stockRoom) == -1) {
                            this.stockroomList.push(item.stockRoom);
                        }
                    }
                }
            });
    }

    queryGtMaster(params: QueryBuilderQueryType) {
        return firstValueFrom(this.getGtMasterListData( params )).then( result => result );
    }

    updateGridRow() {
        let dataGrid = this.gtMasterListGridComponent().getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord()], false).then(() => {
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord());
        });
    }

    getListGridConfigs(): TipGridConfig<ExtendedGtMaster> {
        let gridConfig = this.gtMasterListGridComponent().getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        gridConfig.columns = this.gtMasterGridViewService.getListGridColumns(this.lang());
        gridConfig.toolbar = this.gtMasterListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.lang(), this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.lang(), this.pivotGridComponent(), () => this.openPivotGrid()));
        return gridConfig;
    }

    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
        return {
            "isListGrid": true,
            "dataSource": this.gtMasterListGridCustomStore,
            "gridContainer": this.gridListContainer,
            "gridHelper": this.gtMasterListGridHelper,
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
            "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
            "isMultiSelect": true
        };
    }

    listGridSelect(rowData: ExtendedGtMaster, navigateToPage: boolean): void {
        this.domain.recordEdited.set(false);
        this.domain.currentSelectedRecord.set(rowData);
        this.domain.headerToolNum = this.domain.currentSelectedRecord()?.toolNum;
        if (navigateToPage || this.domain.initiateQuery) {
            this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
            this.domain.initiateQuery = false;
        }
        GridHelper.scrollToSelectedListRowStandard(this.getGridInstance(), rowData[this.domain.getKeyName()]);
        if (navigateToPage) {
            this.navToIdentificationTab();
        }
    }

    navToIdentificationTab() {
        this.navigate(['/app/gtmaster/gtmasteridentification'], {});
    }

    getgtMasterRevisiomHistory(req: GtMasterHistRequestDTO) {
        return firstValueFrom(this.gtMasterGridViewService.getgtMasterRevisiomHistory(req)).then(result => result);
    }

    navToListTab() {
        this.navigate(['/app/gtmaster/gtmasteridentification'], {});
    }

    onAssetTypeChanged(event: { gtype: string, stockroom: string }): void {
        // Update userData.gtData when dropdown values change
        this.userData.gtData.gtype = event.gtype;
        this.userData.gtData.stockRoom = event.stockroom;

        // Update descriptions by finding the matching record in gtStockRoomListWithDups
        if (this.gtStockRoomListWithDups && this.gtStockRoomListWithDups.length > 0) {
            const matchingRecord = this.gtStockRoomListWithDups.find(
                item => item.gtype === event.gtype && item.stockRoom === event.stockroom
            );
            if (matchingRecord) {
                this.userData.gtData.gtTypeDesc = matchingRecord.gtTypeDesc;
                this.userData.gtData.stockRoomDesc = matchingRecord.stockRoomDesc;
            }
        }

        // Update the query builder config to stay in sync
        if (this.domain.addCol && this.domain.addCol.gtTypeStockroom) {
            this.domain.addCol.gtTypeStockroom.gtType = event.gtype;
            this.domain.addCol.gtTypeStockroom.stockroom = event.stockroom;
        }
    }

    queryData(queryParams: QueryParamsType): void {
        this.domain.initGridStateInfo();
        this.domain.gridStateInfo.listQueryInitiated = true;
        this.domain.isPivotGridUpdated = false;
        this.domain.initiateQuery = true;
        this.loadGTMasterData(queryParams.params, queryParams.querySource);
    }

    loadGTMasterData(params?: QueryBuilderQueryType, qsource?: QuerySourceType): void {
        if (isObjectNullOrEmpty(params)) {
            params = { queryType: "GT_MS", conditions: '{}' };
        }

        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }

        if (params && this.userData && this.userData.gtData) {
            if (qsource == 'QB') {
                params.stockRoom = this.userData.gtData.stockRoom;
                params.toolType = this.userData.gtData.gtype;
            }
        }

        if (!listNullOrEmpty(this.getGridInstance()?.getCombinedFilter())) {
            let loadoption = {filter: this.getGridInstance().getCombinedFilter()};
            params.loadOptions = this.gtMasterListGridComponent().extractValidLoadOptionsAsPlainObject(loadoption);
        }
        params.rStatus = this.domain.addCol.active.val ? 'A' : 'I';
        this.domain.lastQuery = params;
        this.setupCustomStoreForQuery(params);
    }

    setupCustomStoreForQuery(params: QueryBuilderQueryType): void {
        this.gtMasterListGridCustomStore = this.gtMasterListGridComponent().setupCustomStoreForQuery(
            this.domain.getKeyName(),
            params,
            (params) => this.performGtMasterListQuery(params)
        );
    }

    formateDateProperty(gtMasterListGridData: ExtendedGtMaster[]) {
        gtMasterListGridData.forEach(rowData => {
            rowData.dateModified = dateToFrmtDate(rowData.dateModified);
            rowData.lastActivityDate = dateToFrmtDate(rowData.lastActivityDate);
            rowData.lastCalDate = dateToFrmtDate(rowData.lastCalDate);
            rowData.calDueDate = dateToFrmtDate(rowData.calDueDate);
            rowData.purchaseDate = dateToFrmtDate(rowData.purchaseDate);
            rowData.contractAuthDate = dateToFrmtDate(rowData.contractAuthDate);
            rowData.contractPostDate = dateToFrmtDate(rowData.contractPostDate);
            rowData.invDate = frmtDateToDate(rowData.invDate);
            rowData.invRefDocDate = frmtDateToDate(rowData.invRefDocDate);
            rowData.invPostDate = dateToFrmtDate(rowData.invPostDate);
            rowData.dateService = dateToFrmtDate(rowData.dateService);
            rowData.dueDate = dateToFrmtDate(rowData.dueDate);
            rowData.freqChangeDate = dateToFrmtDate(rowData.freqChangeDate);
            rowData.recalcCalStatusDate = dateToFrmtDate(rowData.recalcCalStatusDate);
            rowData.pmDueDate = dateToFrmtDate(rowData.pmDueDate);
        });
        return gtMasterListGridData;
    }
    performGtMasterListQuery(params: QueryBuilderQueryType, isPivotGridQuery = false): Promise<LoadResultObject> {
        return firstValueFrom(this.getGtMasterListData(params as QueryRequestDTO))
        .then((data) => {
            let gtMasterListGridData: ExtendedGtMaster[] = data.gtMasterResponseList ?? [];
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (!isPivotGridQuery && !params.exportingData) {
               // PERFORMANCE FIX: Commented out queryAssetTrans preload call
               // Issue: This call loads first 20 random transactions from entire database (not filtered by displayed tool numbers)
               // Impact: Adds 5-10 seconds to grid load time for data that is rarely used and mostly irrelevant
               // Usage: Data only used in "View Asset Transaction" tab, which filters by selected tool (usually results in 0-2 matches from the 20 random records)
               // Recommendation: Implement on-demand loading when user navigates to View Asset Transaction tab for specific tool
               // this.loadGTAssetTransData(params);
               gtMasterListGridData = this.formateDateProperty(gtMasterListGridData);
               this.populateGtMasterDescList();
            }
            this.domain.isPivotGridUpdated = isPivotGridQuery;
            this.routingListGridData = gtMasterListGridData;
            return Promise.resolve({
                "data": gtMasterListGridData ?? [],
                "totalCount": data.totalCount ?? 0
            })
        }).catch(err => {
                console.error(err);
                return Promise.resolve({
                    "data": [],
                    "totalCount": 0
                });
            });
    }

    refreshData(): void {
        if (this.domain.lastQuery) {
            this.domain.queryArg.autoLoad = false;
            this.getGridInstance()?.getDataSource()?.reload();
        }
    }

    loadGTAssetTransData(params) {
        params.type = params.gtType;
        params.skippable = params.stockroom;
        this.gtMasterGridViewService.queryGtAssetTrans(params).subscribe( data => {
            $log.info("queryGtAssetTrans result: ", data);
            if (data.message) {
                this.warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                showModal('#warningMessGTMasterQuery');
            } else {
                this.domain.viewTransactionListGridData = data.records;
            }
        });
    }

    openGtMassUpdateModal() {
        this.selectedGtMasters = this.domain.getAllSelectedListRows();
        if (this.selectedGtMasters && this.selectedGtMasters.length) {
            showModal("#gtMasterMassUpdateModal");
        }
    }

    massUpdateClickOk() {
        if (this.massUpdatePartNumber) {
            this.tipSharedService.angularDataService.addMRUEntry('partNumberMRU', this.massUpdatePartNumber);
        }
        let params: GTMasterMassUpdateRequestDTO = {
            "selectedGtMasters": this.selectedGtMasters ? this.selectedGtMasters.map(gtMasters => {
                return {
                    "toolNum":      gtMasters.toolNum,
                    "businessUnit": gtMasters.businessUnit
                };
            }) : [],
            "owningContract":         this.massUpdateOwningContract,
            "contractAuthDoc":        this.massUpdateContractAuthDoc,
            "contractAuthDate":       this.massUpdateContractAuthDate,
            "owningOrganization":     this.massUpdateOwningOrganization,
            "location":               this.massUpdateLocation,
            "partNumber":             this.massUpdatePartNumber,
            "assetFamily":            this.massUpdateAssetFamily,
            "owningContractClean":    this.owningContractClean ? true : false,
            "contractAuthDocClean":   this.contractAuthDocClean ? true : false,
            "dateAuthDocClean":       this.dateAuthDocClean ? true : false,
            "customerClean":          this.customerClean ? true : false,
            "stockRoomLocationClean": this.stockRoomLocationClean ? true : false,
            "partNumClean":           this.partNumClean ? true : false,
            "assetFamilyClean":       this.assetFamilyClean ? true : false
        };

        this.massUpdateGtMaster(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let mapByGtMasterBU = {};
                for (let gtMaster of this.routingListGridData) {
                    mapByGtMasterBU[gtMaster.toolNum] = {};
                    mapByGtMasterBU[gtMaster.toolNum][gtMaster.businessUnit] = gtMaster;
                }
                for (let gtMaster of this.selectedGtMasters) {
                    if (mapByGtMasterBU[gtMaster.toolNum] && mapByGtMasterBU[gtMaster.toolNum][gtMaster.businessUnit]) {
                        let updatedGtMasters = mapByGtMasterBU[gtMaster.toolNum][gtMaster.businessUnit];
                        updatedGtMasters.owningContract = this.massUpdateOwningContract;
                        updatedGtMasters.contractAuthDoc = this.massUpdateContractAuthDoc;
                        updatedGtMasters.contractAuthDate = this.massUpdateContractAuthDate;
                        updatedGtMasters.owningOrganization = this.massUpdateOwningOrganization;
                        updatedGtMasters.location = this.massUpdateLocation;
                    }
                }
                this.clearMassUpdate();
                // Trigger grid refresh after mass update
                this.domain.refreshDataSource.update(val => val + 1);
            }
        }).catch(err => {
            this.clearMassUpdate();
        });
    }

    massUpdateGtMaster(params: GTMasterMassUpdateRequestDTO) {
        return firstValueFrom(this.gtMasterGridViewService.massUpdateGtMaster(params)).then(result => result);
    }

    clearMassUpdate() {
        this.massUpdateOwningContract = null;
        this.massUpdateContractAuthDoc = null;
        this.massUpdateContractAuthDate = null;
        this.massUpdateOwningOrganization = null;
        this.massUpdateLocation = null;
        this.massUpdatePartNumber = null;
        this.owningContractClean = false;
        this.contractAuthDocClean = false;
        this.dateAuthDocClean = false;
        this.customerClean = false;
        this.stockRoomLocationClean = false;
        this.partNumClean = false;
    }

    openContractFind () {
        this.contractFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    contractFindFormGridClickOK( rowData: ContractFindFormEvent ) {
        if (lodash.size(rowData)) {
            this.massUpdateOwningContract = rowData[0].contract;
        }
    }

    openCustomerFindForm () {
        this.customerFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    customerFindFormGridClickOK ( selectedRows: CustomerFindFormEvent ) {
        if (lodash.size(selectedRows)) {
            this.massUpdateOwningOrganization = selectedRows[0].customer;
        }
    }

    openPartNumberFindForm() {
        this.partNumberFindForm.loadComponent().then(component => {
            component.showFindForm(true)
        });
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent) {
        if (lodash.size(selectedRows)) {
            this.massUpdatePartNumber = selectedRows[0].partNumber;
        }
    }

    openAssetFamilyFindForm () {
        this.assetFamilyFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    assetFamilyFindFormGridClickOK(selectedRows: AssetFamilyFindFormEvent) {
        if (selectedRows &&  selectedRows[0] && selectedRows[0].toolFamily) {
            this.massUpdateAssetFamily = selectedRows[0].toolFamily;
        }
    }

    refreshList() {
        if (this.domain.lastQuery) {
            this.loadGTMasterData(this.domain.lastQuery);
        }
    }

    setPivotGridConfig() {
        this.pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        this.pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
    }

    buildAdditionalGridColumns(): TipGridColumn[] {
        // TFS-2528864: Commented out allSelectedRowsKey logic - causes unwanted row auto-selection
        // When user manually selects a row, after 5 seconds this setTimeout re-selects all previously
        // selected rows (including the first row), causing multiple rows to be selected unexpectedly.
        // NC module doesn't have this logic and works correctly without it.
        // let allSelectedRowsKey = this.domain.gridStateInfo.allSelectedRows.map( r => r.rowKey);
        const columns = this.gtMasterGridViewService.getListGridColumns(this.lang());
        let additionalColumns = GridHelper.getAdditionalGridColumns(this.lang(), this.getGridInstance(),
            this.domain.getListGridCurrentPageResults(), columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        // if (!listNullOrEmpty(additionalColumns)) {
        //     setTimeout(()=> {
        //         this.getGridInstance().selectRows(allSelectedRowsKey, true);
        //     }, 5000);
        // }
        return additionalColumns;
    }

    openPivotGrid(): void {
        if(!this.domain.isPivotGridUpdated) {
            this.setPivotGridConfig();
            this.updatePivotDataSource();
        }
    }

    updatePivotDataSource(): void {
        const params: QueryBuilderQueryType = {...this.domain.lastQuery, isAllDataRequired: true, requireTotalCount: false};
        this.performGtMasterListQuery(params, true).then((response) => {
            this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(response.data, this.buildAdditionalGridColumns());
        });
    }

    checkBoxToggled(event: any) {
        triStateCheckBoxToggled(event);
    }

    checkRecordLockStatusForRefreshingList(toolNum: string) {
        let previouslock = (lodash.cloneDeep(this.domain.lockedByOther) || this.domain.wasRecordLockedbyOther) ? true : false;
        this.domain.wasRecordLockedbyOther = false;
        let params: RecordLockingRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "loginId":      this.userData.loginId,
            "lockValue":    toolNum,
            "moduleCode":   "GT"
        };
        return firstValueFrom(this.gtMasterService.recordLockStatusWithValue(params)).then( data => {
            if (data) {
                if (!(data.isLocked && data.lockedBy != this.userData.loginId) && !(data.isLocked && data.lockedBy == this.userData.loginId) && previouslock) {
                    this.refreshSelectedRecord();
                }
                return data;
            }
            return null;
        });
    }
}
