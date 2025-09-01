'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GtMasterCommonController } from "../gtMasterCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";
import { GtMasterService } from "../gtMaster.service";
import { ExtendedGtMaster, GtMasterDomain } from "../gtMaster.domain";
import { GtMasterGridViewService } from "./gtMasterGridview.service";
import DataSource from 'devextreme/data/data_source';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipPivotGridComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { QueryBuilderQueryType, QueryParamsType, QuerySourceType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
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
import { TipPivotGridHelper } from 'src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AcGtAccess } from 'src/sm_client/app/common/dataservice/domain/acGtAccess.model';
import { GtTypeDomain } from '../../gtType/gtType.domain';
import { isNullOrEmpty, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { storeState } from 'src/sm_client/app/utils/tipUtils';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';

@Component({
    selector: 'gt-master-grid-view',
    templateUrl: './gtMasterGridView.html',
    standalone: true,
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

    @ViewChild(GridComponent) gtMasterListGridComponent: GridComponent;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;
    
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    @ViewChild(ContractFindFormComponent) set contractFindFormInit(element: ContractFindFormComponent) {
        this.contractFindForm.componentSetter(element);
    }

    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    @ViewChild(CustomerFindFormComponent) set customerFindFormInit(element: CustomerFindFormComponent) {
        this.customerFindForm.componentSetter(element);
    }

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }
    
    assetFamilyFindForm = new LazyLoadedChildHelper<AssetFamilyFindFormComponent>();
    @ViewChild(AssetFamilyFindFormComponent) set assetFamilyFindFormInit(element: AssetFamilyFindFormComponent) {
        this.assetFamilyFindForm.componentSetter(element);
    }

    constructor(private gtMasterGridViewService: GtMasterGridViewService, public gtMasterService: GtMasterService, public domain: GtMasterDomain, public notificationService: NotificationService, public tipSharedService: TipSharedService, public gtTypeDomain: GtTypeDomain, private router: Router) {
        super("gtMasterGridView", gtMasterService, domain, tipSharedService, notificationService, gtTypeDomain);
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
            "val":     true
        };

        this.domain.queryArg = {
            "queryType":    'GT_MS',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     !listNullOrEmpty(this.domain.currentGridResults) ? false : true,
            "addCol":       this.domain.addCol
        };

        this.partNumberMRUValues = this.tipSharedService.angularDataService.getMRUList("partNumberMRU");
        this.routingListGridData = [];
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }

        this.domain.mapSource = new DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });

        let shouldReloadData = this.domain.lastQuery && !this.tipSharedService.stateInfoService.getPreviousState().includes("app.gtmaster");
        let stateParams = this.tipSharedService.navigationService.getCurrentParams();
        if (stateParams.refreshData || shouldReloadData) {
            this.domain.queryArg.autoLoad = false;
            this.loadGTMasterData(this.domain.lastQuery);
        }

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
    }

    ngAfterViewInit(): void {
        this.gtMasterListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridListContainer, this.gridListGenericName, this.gtMasterListGridComponent.getGridInstance());
        this.gridListConfig = this.getListGridConfigs();
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        setTimeout(() => {
            this.setPivotGridConfig();
        }, 100);
        this.checkRecordLockStatusForRefreshingList(this.domain.currentGridResults[this.domain.currentRecordIndex].toolNum);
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
                    this.router.navigate(['error'], { queryParams: { "data": data.message } });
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
        return firstValueFrom(this.gtMasterGridViewService.queryGtMaster( params )).then( result => result );
    }

    updateGridRow() {
        let dataGrid = this.gtMasterListGridComponent.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false).then(() => {
            GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentRecordIndex, this.domain.currentSelectedRecord);
        });
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer, true); //Load default config from Grid Component
        gridConfig.columns = this.gtMasterGridViewService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.scrolling.rowRenderingMode = 'virtual';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady( e );
            let keys = e.component.getSelectedRowKeys();
            this.domain.multipleSelectedRecords = null;
            if (this.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                // TODO: Fix hlog usage - $log.info( 'filter', filter );
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                let isCurrentValueNotInGrid = (!isObjectNullOrEmpty(this.domain.currentSelectedRecord) && this.domain.originalGridData.findIndex((data)=>
                    data.businessUnit == this.domain.currentSelectedRecord.businessUnit && data.toolNum == this.domain.currentSelectedRecord.toolNum) == -1);
                if ((keys.length == 0 && isObjectNullOrEmpty(this.domain.currentSelectedRecord)) || isCurrentValueNotInGrid) {
                    e.component.selectRowsByIndexes([0]);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                    this.domain.headerToolNum = this.domain.currentSelectedRecord?.toolNum;
                    this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                } else if(!isObjectNullOrEmpty(this.domain.currentSelectedRecord)){
                    setTimeout(( )=> {
                        e.component.selectRows([this.domain.currentSelectedRecord], false);
                    },250);
                    
                }

                this.domain.mapSource.filter(filter ? filter : null);
                this.domain.mapSource.sort(sortOptions ? sortOptions : null);

                this.domain.currentGridResults = (this.domain.mapSource.store() as any)._array.slice();

                if (filter || sortOptions) {
                    this.domain.mapSource.load().then((items) => {
                        this.domain.currentGridResults = items;
                        this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(this.domain.currentSelectedRecord);
                    });
                } else {
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(this.domain.currentSelectedRecord);
                }
            }
            storeState(e.component, this.domain.setGridSettings.bind(this.domain));
        };
        gridConfig.onSelectionChanged = (e) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
            this.domain.multipleSelectedRecords = e.selectedRowsData;
            this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            this.domain.currentSelectedRecord = this.domain.currentGridResults[this.domain.currentGridResults.indexOf(e.selectedRowsData[0])];
            this.domain.headerToolNum = this.domain.currentSelectedRecord?.toolNum;
            this.selectedGtMasters = e.selectedRowsData;
        };
        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.checkIfSelectedGtMasterHasReadOnlyToolStatus();
                    this.navToListTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.headerToolNum = this.domain.currentSelectedRecord?.toolNum;
                    this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                    this.updateGridRow();
                }
            }
        };
        gridConfig.stateStoring = this.gtMasterListGridHelper.initGridStateStoring(this.domain.getGridSettings());
        gridConfig.toolbar = this.gtMasterListGridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshList.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));

        return gridConfig;
    }

    getgtMasterRevisiomHistory(req: GtMasterHistRequestDTO) {
        return firstValueFrom(this.gtMasterGridViewService.getgtMasterRevisiomHistory(req)).then(result => result);
    }

    navToListTab() {
        this.router.navigate([this.navigationService.getRouteForState('app.gtmaster.gtmasteridentification')]));
    }

    queryData(queryParams: QueryParamsType) {
        this.loadGTMasterData(queryParams.params, queryParams.querySource);
    }

    loadGTMasterData(params: QueryBuilderQueryType, qsource?: QuerySourceType) {
        if (qsource == 'QF') {
            this.domain.qfQuery = lodash.cloneDeep(params);
        }
        if (params && this.userData && this.userData.gtData) {
            if (qsource == 'QB') {
                params.stockRoom = this.userData.gtData.stockRoom;
                params.toolType = this.userData.gtData.gtype;
            }
            this.domain.lastQuery = params;
            this.queryGtMaster(params).then(data => {
                // TODO: Fix hlog usage - $log.info("results: ", data);
                if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    showModal('#warningMessGTMasterQuery');
                } else {
                    this.pivotGridConfig = {};
                    this.loadPivotGrid = false;
                    this.loadGTAssetTransData(params);
                    this.domain.originalGridData = data.gtMasterResponseList;
                    for (let item of this.domain.originalGridData) {
                        item.dateModified = dateToFrmtDate(item.dateModified);
                        item.lastActivityDate = dateToFrmtDate(item.lastActivityDate);
                        item.lastCalDate = dateToFrmtDate(item.lastCalDate);
                        item.calDueDate = dateToFrmtDate(item.calDueDate);
                        item.purchaseDate  = dateToFrmtDate(item.purchaseDate);
                        item.contractAuthDate = dateToFrmtDate(item.contractAuthDate);
                        item.contractPostDate = dateToFrmtDate(item.contractPostDate);
                        item.invDate = frmtDateToDate(item.invDate);
                        item.invRefDocDate = frmtDateToDate(item.invRefDocDate);
                        item.invPostDate = dateToFrmtDate(item.invPostDate);
                        item.dateService = dateToFrmtDate(item.dateService);
                        item.dueDate = dateToFrmtDate(item.dueDate);
                        item.freqChangeDate = dateToFrmtDate(item.freqChangeDate);
                        item.recalcCalStatusDate = dateToFrmtDate(item.recalcCalStatusDate);
                        item.pmDueDate = dateToFrmtDate(item.pmDueDate);
                    }
                    this.updatePivotDataSource();
                    this.routingListGridData = this.domain.originalGridData;
                    this.domain.mapSource = new DataSource({
                        "store":    this.domain.originalGridData,
                        "paginate": false
                    });
                    let dataGrid = this.gtMasterListGridComponent.getGridInstance();
                    dataGrid.refresh();
                    this.populateGtMasterDescList();
                    setTimeout(() => {
                        this.loadPivotGrid = true;
                        this.setPivotGridConfig();
                    }, 100);
                }
            });
        }
    }

    loadGTAssetTransData(params) {
        params.type = params.gtType;
        params.skippable = params.stockroom;
        this.gtMasterGridViewService.queryGtAssetTrans(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("queryGtAssetTrans result: ", data);
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                showModal('#warningMessGTMasterQuery');
            } else {
                this.domain.viewTransactionListGridData = data.records;
            }
        });
    }

    openGtMassUpdateModal() {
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

    buildAdditionalGridColumns() {
        let dataGrid = this.gtMasterListGridComponent.getGridInstance();
        let columns = this.gtMasterGridViewService.getListGridColumns(this.vari[0]);
        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.originalGridData, columns, []);
        additionalColumns = additionalColumns && additionalColumns.length > 0 ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource() {
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.domain.originalGridData, this.buildAdditionalGridColumns());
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
