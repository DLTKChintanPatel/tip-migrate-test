'use strict';

import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild} from "@angular/core";
import {CodeMaintenanceGridInfo} from "../../genericCodeMaintenance/genericCodeMaintenance.types";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "../../../common/enums-angular";
import {ItemMasterDomain} from "../itemMaster.domain";
import {ItemMasterListService} from "./itemMasterList.service";
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "../../../tipBasicComponents/grid/gridDataSource.util";
import {GridComponent, gridDoubleClick} from "../../../tipBasicComponents/grid/grid.component";
import $log from "hlog";
import {TipGridConfig} from "../../../tipBasicComponents/grid/grid.types";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import {TipPivotGridHelper} from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import {TipPivotGridConfig} from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types";
import {TipPivotGridComponent} from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {
    PartNumberFindFormComponent
} from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {
    CountryCodeFindFormComponent
} from "../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.component";
import {
    PartFamilyFindFormComponent
} from "../../../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component";
import {
    PartGroupFindFormComponent
} from "../../../common/findFormAngular/partGroupFindForm/partGroupFindForm.component";
import {
    RouteCodeFindFormComponent
} from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component";
import {
    SaveItemMasterMassUpdateRequestDTO
} from "../../../../common/dataservice/dto/saveItemMasterMassUpdateRequestDTO.model";
import {dateToFrmtDate} from "../../../../utils/dateUtils";
import {showModal} from "../../../../utils/htmlComponentUtils";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {getBUObjectRequestDTO} from "../../../../common/dataservice/dto/getBUObjectRequestDTO.model";
import {BusinessUnitDTO} from "../../../../common/dataservice/dto/businessUnitDTO.model";
import {
    GetItemMasterQueryResponseObject
} from "../../../../common/dataservice/dto/getItemMasterQueryResponseObject.model";
import {listNullOrEmpty} from "../../../../utils/listUtils";
import lodash from 'lodash';
import { GetItemMasterQueryRequestDTO } from "../../../../common/dataservice/dto/getItemMasterQueryRequestDTO.model";
import CustomStore from "devextreme/data/custom_store";
import { LoadOptions } from "devextreme/data";
import { isNullOrEmpty, isNullOrUndefined } from "../../../../utils/objectUtils";
import { firstValueFrom } from '../../../../utils/observableUtils';
import { GetItemMasterQueryResponseDTO } from "../../../../common/dataservice/dto/getItemMasterQueryResponseDTO.model";
import {frmtDateToDate} from "../../../../utils/dateUtils";
import { Grouping, Sorting } from "devextreme/ui/data_grid";
import { ItemMasterDTO } from "../../../../common/dataservice/dto/itemMasterDTO.model";

@Component({
    selector: 'item-master-list',
    templateUrl: './itemMasterList.html'
})
export class ItemMasterList extends ItemMasterCommonController implements OnInit, OnDestroy, AfterViewInit {
    itemMasterListService: ItemMasterListService;
    messageDialogBoxService: MessageDialogBoxService;
    domain: ItemMasterDomain;

    countryCode: string;
    clearCountryCode: string;
    clearRouteCode: string;
    routeNumber: number;
    routeCode: string;
    partGroup: string;
    clearPartGroup: string;
    serialPattern: string;
    partFamily: string;
    clearPartFamily: string;
    cotsItem: string;
    firstLoad: boolean;

    gridInfo: CodeMaintenanceGridInfo<GetItemMasterQueryResponseObject> = {};
    gridContainer: string;
    gridGenericName: string;
    pivotContainer: string;
    pivotGenericName: string;
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<GetItemMasterQueryResponseObject>;
    gridDataSource: TipGridDataSource<GetItemMasterQueryResponseObject>;

    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    @ViewChild('itemMasterGrid', { static: false }) dataGrid: GridComponent;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;

    clickTimer: any;
    lastRowCLickedId: number;
    cotsItemArray: string[] = ["", "T", "F"];

    @ViewChild('massUpdateModal', {static: false}) massUpdateModal: ElementRef;
    @ViewChild('routeNumberModal', {static: false}) routeNumberModal: ElementRef;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    vari: any;

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    countryCodeFindForm = new LazyLoadedChildHelper<CountryCodeFindFormComponent>();

    @ViewChild(CountryCodeFindFormComponent) set countryCodeFindFormInit(e: CountryCodeFindFormComponent) {
        this.countryCodeFindForm.componentSetter(e);
    }

    partFamilyFindForm = new LazyLoadedChildHelper<PartFamilyFindFormComponent>();

    @ViewChild(PartFamilyFindFormComponent) set partFamilyFindFormInit(e: PartFamilyFindFormComponent) {
        this.partFamilyFindForm.componentSetter(e);
    }

    partGroupFindForm = new LazyLoadedChildHelper<PartGroupFindFormComponent>();

    @ViewChild(PartGroupFindFormComponent) set partGroupFindFormInit(e: PartGroupFindFormComponent) {
        this.partGroupFindForm.componentSetter(e);
    }

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();

    @ViewChild(RouteCodeFindFormComponent) set routeCodeFindFormInit(e: RouteCodeFindFormComponent) {
        this.routeCodeFindForm.componentSetter(e);
    }

    itemMasterdata: GetItemMasterQueryResponseDTO;
    isExporting: boolean = false;
    customStore: CustomStore;

    constructor(itemMasterListService: ItemMasterListService,
                itemMasterDomain: ItemMasterDomain, public tipSharedService: TipSharedService) {
        super("itemMasterList", itemMasterDomain, tipSharedService);

        this.itemMasterListService = itemMasterListService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = itemMasterDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = true;
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_LIST_GENERIC_NAME;
        this.pivotContainer = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_PIVOT_CONTAINER;
        this.pivotGenericName = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_PIVOT_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, "RELOAD_ITEM_MASTER_LIST", () => {
            this.refreshData();
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
        if(this.vari){
            this.activate();
        }else{
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.angularDataService.returnLanguage();
                this.activate();
            });
        }
        this.setupGrid();
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotContainer, this.pivotGenericName, this.pivotGridComponent.getPivotInstance());
        this.pivotGridConfig = this.getPivotGridConfig();
    }
    activate() {
        this.gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer, false);
        this.firstLoad = true;
        this.gridConfig.columns = this.itemMasterListService.getListGridColumns(this.vari[0]);
        this.gridConfig.columnAutoWidth = true;
        this.gridConfig.wordWrapEnabled = true;
        this.gridConfig.dataSource = this.customStore as any;
        this.gridConfig.export = {
            "enabled": true,
            "allowExportSelectedData": false
        };
        this.gridConfig.grouping = {
            "autoExpandAll": true,
            "expandMode": "rowClick"
        };
        
        this.gridConfig.groupPanel = {
            "visible": true
        };
        this.gridConfig.remoteOperations = {
            "paging": true,
            "filtering": true,
            "sorting": true
        };
        this.gridConfig.paging = {
            "enabled" : true,
            "pageSize": 20
        };
        this.gridConfig.pager = {
            "visible": true,
            "showInfo": true,
            "showNavigationButtons": true,
            "allowedPageSizes":     [ 20, 50, 100 ],
            "displayMode": 'compact'
        };
        this.gridConfig.selection = {"mode": this.isViewingActiveRecordsList() ? 'multiple' : 'single', 
            "allowSelectAll": true,
            "showCheckBoxesMode": 'always'
        };
        let superOnContentReady = this.gridConfig.onContentReady;

        this.gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always',
            "useNative": false,
            "scrollByContent": true,
            "scrollByThumb": true
        };
        
        this.gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            
            e.component.beginUpdate();
            superOnContentReady(e);
           
            var dataGrid = e.component;
            this.domain.currentPageIndex = dataGrid.pageIndex();
            this.domain.pageSize = dataGrid.pageSize();
            this.domain.pageCount = dataGrid.pageCount();
            this.domain.totalCount =  dataGrid.totalCount();
            if (this.domain.originalGridData && this.domain.originalGridData.length > 0 ) {
                var lastSelectedRow = this.domain.getCurrentSelectedRecord();
                var keys = e.component.getSelectedRowKeys();
                   if(lastSelectedRow && keys.length == 0){
                       const rowIndex = e.component.getRowIndexByKey(lastSelectedRow.partNumber);
                       if (rowIndex !== -1) {
                           e.component.selectRowsByIndexes([rowIndex]);
                            this.setRecord(lastSelectedRow);
                           this.domain.currentRecordIndex = rowIndex;
                           this.domain.setCurrentSelectedRecord(lastSelectedRow);
                       } else {
                           e.component.selectRowsByIndexes([0]);
                           if (e.component.getSelectedRowsData()[0]) {
                               this.domain.currentRecordIndex = 0;
                                this.setRecord(e.component.getSelectedRowsData()[0]);
                                this.domain.setCurrentSelectedRecord(e.component.getSelectedRowsData()[0]);
                           }
                       }
                   } else if(keys.length > 1){
                       dataGrid.selectRows(this.domain.selectedRowKeys, false);
                   }else{
                       e.component.selectRowsByIndexes([0]);
                       if (e.component.getSelectedRowsData()[0]) {
                           this.domain.currentRecordIndex = 0;
                           this.setRecord(e.component.getSelectedRowsData()[0]);
                           this.domain.setCurrentSelectedRecord(e.component.getSelectedRowsData()[0]);
                       }
                   }     
            }

            e.component.endUpdate();
        };
        
        this.gridConfig.onSelectionChanged = (e) => {
           
            const dataGrid = this.dataGrid.getGridInstance();
            const addedKeys = e.selectedRowKeys.filter((key: any) => !this.domain.selectedRowKeys.includes(key));
            const removedKeys = this.domain.selectedRowKeys.filter((key: any) => !e.selectedRowKeys.includes(key));

            this.domain.selectedRowKeys = [
                ...this.domain.selectedRowKeys.filter(key => !removedKeys.includes(key)),
                ...addedKeys
            ];

            this.domain.allSelectedListRows = e.selectedRowsData;

            const currentPageRowKeys = dataGrid.getDataSource().items().map((row: any) => row.id);
            const selectedRowOnCurrentPage = addedKeys.find(key => 
                currentPageRowKeys.includes(key)
            );
            
            if (selectedRowOnCurrentPage) {
                GridHelper.scrollToSelectedListRowStandard(dataGrid);
            }
           
            if (e.selectedRowsData.length > 0) {
                const selectedRowData = e.selectedRowsData[0];
                if (selectedRowData) {
                    const visibleRows = dataGrid.getVisibleRows();
                    const rowIndex = visibleRows.findIndex(
                        row => row.data.partNumber === selectedRowData.partNumber
                    );
                    
                    if (rowIndex >= 0) {
                        this.domain.currentRecordIndex = rowIndex;
                        this.setRecord(selectedRowData);
                        this.domain.setCurrentSelectedRecord(selectedRowData);
                        
                    }
                }
            }

        };

        this.gridConfig.onRowClick = (e) => {
           
            if (e.data && e.rowType !== 'group' && e.rowType !== 'groupFooter') {
                const self = this;
                
                // Handle double click
                if (self.clickTimer && self.lastRowCLickedId === e.rowIndex) {
                    clearTimeout(self.clickTimer);
                    self.clickTimer = null;
                    self.lastRowCLickedId = e.rowIndex;
                    self.navigateToDetailPage();
                    return;
                }
        
                // Handle single click
                self.lastRowCLickedId = e.rowIndex;
                self.clickTimer = setTimeout(() => {
                    if (e.data) {
                       
                        if (!e.event.target.classList.contains('dx-select-checkbox')) {
                            if (!e.event.ctrlKey && !e.event.metaKey) {
                                self.dataGrid.getGridInstance().clearSelection();
                            }
                            self.dataGrid.getGridInstance().selectRows([e.key], true);
                        }

                        self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.data);
                        self.domain.currentSelectedRecord = e.data;
                        self.setRecord(e.data);
                        self.domain.setCurrentSelectedRecord(self.domain.currentSelectedRecord);
                        
                    }
                }, 400);
            }
        };

        this.gridConfig.onInitialized = (e) => {
            this.angularDataService.getGridLayout(this.angularDataService.getUser(),  this.gridGenericName, null).then((state)=> {
                if(!isNullOrUndefined(state)){
                    e.component?.state(state);
                }
            });
            const state = e.component?.state();
            if (!state.pageSize) {
                e.component?.pageSize(20); // Set default page size if none is set
            }
        };

        this.gridConfig.onExporting = (e) => { 
            GridHelper.handleExporting(e, (value) => this.isExporting = value)
        };
        this.gridConfig.stateStoring = this.gridHelper.initGridStateStoringForPagination(this.domain.getGridSetting());
        this.gridConfig.toolbar = this.gridHelper.getToolBarConfig(this.gridConfig.columns);
        this.gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        this.gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));
        
    }

    refreshData() {
        if ( this.domain.queryData ) {
           this.loadGridData();
        }
    }

    getPivotGridConfig() : TipPivotGridConfig {
        let pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
        return pivotGridConfig;
    }

    setupGrid(): void {
        this.domain.dataGrid = this.dataGrid;
        this.loadGridData();
    }

    loadGridData(): void {
        let params: GetItemMasterQueryRequestDTO = {
            ...this.domain.queryData
        };
        params.dateModifiedFrom = this.domain.queryData.dateModifiedFrom ? dateToFrmtDate(this.domain.queryData.dateModifiedFrom) : this.domain.queryData.dateModifiedFrom;
        params.dateModifiedTo = this.domain.queryData.dateModifiedTo ? dateToFrmtDate(this.domain.queryData.dateModifiedTo) : this.domain.queryData.dateModifiedTo;
        params.maxRecordCount = this.userData.setupObj.maxRecordCount;
        this.convertCheckBoxToValues(params);
        this.itemMasterdata = {};

        if (params) {
            this.customStore = new CustomStore({
                "key": "partNumber",
                "load": (loadOptions) => {
                     let map = new Map<string, string>();
                        [
                            'filter',
                            'group',
                            'groupSummary',
                            'parentIds',
                            'requireGroupCount',
                            'requireTotalCount',
                            'searchExpr',
                            'searchOperation',
                            'searchValue',
                            'select',
                            'sort',
                            'skip',
                            'take',
                            'totalSummary',
                            'userData',
                            'isExport',
                        ].forEach(function (i) {
                            const optionValue = loadOptions[i as keyof LoadOptions];
                            if (i in loadOptions && !isNullOrEmpty(optionValue)) {
                                 map.set(i, JSON.stringify(optionValue));
                            }
                        });

                        const plainObject: { [key: string]: string } = {};
                        map.forEach((value, key) => {
                            plainObject[key] = value;
                        });
                        if(plainObject){
                            params.loadOptions = plainObject;
                            this.domain.loadOptions = plainObject; 
                        }                  
                        if(this.isExporting ){
                            params.exportingData = true;
                        }else{
                            params.exportingData = false;
                        }
                      params.requireTotalCount = true;
                      return firstValueFrom(this.itemMasterListService.getItemMasterList(params))
                        .then((data) => {
                            if (data.message && data.messageType != "INFO") {
                                this.warningMessage = this.getVariMessage(data.message);
                                this.showWarningMessage(this.warningMessage).then(() =>
                                    this.closeWarning()
                                );
                                return Promise.resolve({
                                    "data":       [],
                                    "totalCount": 0
                                });
                            }else{
                                if (data.message) {
                                    this.itemMasterdata = data;
                                    this.warningMessage = this.getVariMessage(data.message);
                                    this.showWarningMessage(this.warningMessage).then(() =>
                                        this.closeWarning()
                                    );
                                } else {
                                    this.domain.activeRecordsGrid = this.domain.queryData.activeDeactive;
                                    this.domain.originalGridData = data.itemMasterList;
                                    this.domain.currentGridResults =  this.domain.originalGridData;
                                    for (let item of this.domain.originalGridData) {
                                        item.dateModified = item.dateModified ? frmtDateToDate(item.dateModified) as unknown as string : "";
                                    }
                                    this.domain.newQueryExecuted = true;
                                    this.domain.modifiedItemMasterRecord = null; 
                                    return Promise.resolve( {
                                        "data":       data.itemMasterList,
                                        "totalCount": data.totalCount
                                    });
                                }
                                
                            }  
                        }) .catch(err => {
                            console.log(err);
                            return Promise.resolve({
                                "data":       [],
                                "totalCount": 0
                            });
                        });
                }
                
            });
        
        }
        
    }


    loadListData() : void {
        if (this.domain.newQueryExecuted) {
            this.domain.newQueryExecuted = false;
            this.domain.currentRecordIndex = 0;
            if (this.domain.accessType != 'E') {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            } else if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
            }
        } else {
            if (this.domain.accessType != 'E') {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            } else if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
            }
        }
    }

    navigateToDetailPage() : void {
        this.navToTab('app.itemmaster.itemmasterpartnumber');
    }

    loadParentBuObject(record: BusinessUnitDTO): void {
        if (!record.parentBu || record.parentBu == record.businessUnit || record.parentBu == "") {
            this.domain.parentBuObject = record;
            return;
        }
        let params: getBUObjectRequestDTO = {
            "businessUnit": record.parentBu
        };
        this.itemMasterListService.getBUObject(params).subscribe(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.parentBuObject = data;
            }
        });
    }

    storeCurrentBuDataInDomain(record): void {
        if (record && record.businessUnit) {
            let params: getBUObjectRequestDTO = {
                "businessUnit": record.businessUnit
            };
            this.itemMasterListService.getBUObject(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.buObject = data;
                    this.loadParentBuObject(data);
                }
            });
        }
    }

    //Mass Update Code
    massUpdateButtonClicked(): void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.RStatus == 'A') {
            let dataGrid = this.domain.dataGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 1) {
                this.initializeMassUpdatePrompt();
                showModal(this.massUpdateModal.nativeElement);
            } else {
                this.warningMessage = this.vari[0].SELECT_MORE_THAN_ONE_RECORDS;
                this.showWarningMessage(this.warningMessage);
            }
        }
    }

    initializeMassUpdatePrompt(): void {
        this.partFamily = "";
        this.serialPattern = "";
        this.partGroup = "";
        this.routeCode = "";
        this.routeNumber = null;
        this.countryCode = "";
        this.cotsItem = "";
        this.clearPartFamily = "F";
        this.clearRouteCode = "F";
        this.clearPartGroup = "F";
        this.clearCountryCode = "F";
    }

    massUpdateClickOk() {
        if (this.routeCode && (this.routeNumber == null || !(this.routeNumber > 0))) {
            showModal(this.routeNumberModal.nativeElement);
        } else {
            this.performMassUpdate();
        }
    }

    routeNumberClickOk() : void {
        if (this.routeNumber > 0) {
            showModal(this.massUpdateModal.nativeElement);
        } else {
            this.messageDialogBoxService.show(this.vari[0].ROUTE_CODE_MUST_BE_GREATER_THAN_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                showModal(this.routeNumberModal.nativeElement);
            });
        }
    }

    convertToDataToSaveForMassUpdate(itemMaster) {
        for (let index in itemMaster) {
            itemMaster[index].dateModified = dateToFrmtDate(itemMaster[index].dateModified);
        }
        return itemMaster;
    }

    performMassUpdate() : void {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        let keys: ItemMasterDTO[] = dataGrid.getSelectedRowsData();

        if (keys && keys.length > 0) {
            keys = this.convertToDataToSaveForMassUpdate(keys);
            let params: SaveItemMasterMassUpdateRequestDTO = {
                "partFamily": this.partFamily,
                "serialPattern": this.serialPattern,
                "partGroup": this.partGroup,
                "routeCode": this.routeCode,
                "routeNumber": this.routeNumber,
                "countryCode": this.countryCode,
                "cotsItem": this.cotsItem,
                "clearPartFamily": this.clearPartFamily,
                "clearRouteCode": this.clearRouteCode,
                "clearPartGroup": this.clearPartGroup,
                "clearCountryCode": this.clearCountryCode,
                "itemMasterList": keys

            };
            this.itemMasterListService.massUpdateItemMaster(params).subscribe(data => {
                if (data.message) {
                    if (data.message.includes("_")) {
                        this.warningMessage = this.vari[0][data.message];
                    } else {
                        this.warningMessage = data.message;
                    }
                    this.showWarningMessage(this.warningMessage);
                } else {
                    if (data.itemMasterList && data.itemMasterList.length > 0) {
                         this.refreshGridWithStateAndUpdates(data.itemMasterList);
                         this.updatePivotDataSource();
                    }
                }
            });
        }
    }

    async refreshGridWithStateAndUpdates(updatedRecords: any[]) {
        const grid = this.dataGrid.getGridInstance();
        const dataSource = grid.getDataSource();
        const store = dataSource.store() as CustomStore;
        
        // Store current state
        const state = {
            pageIndex: dataSource.pageIndex(),
            pageSize: dataSource.pageSize(),
            selectedRowKeys: grid.getSelectedRowKeys(),
            filterValue: grid.option('filterValue'),
            filterPanel: grid.option('filterPanel'),
            searchPanel: grid.option('searchPanel'),
            grouping: (grid.option('grouping') || []) as Grouping,
            sorting: (grid.option('sorting') || []) as Sorting
        };

        // Update the store with new values
        for (const record of updatedRecords) {
            await store.push([
                { type: 'update', key: record.id, data: record }
            ]);
        }  
        // Clear any cached data
        if (store.clearRawDataCache) {
            store.clearRawDataCache();
        }
        
        // Restore state
        dataSource.pageIndex(state.pageIndex);
        grid.option('filterValue', state.filterValue);
        grid.option('filterPanel', state.filterPanel);
        grid.option('searchPanel', state.searchPanel);
        
        // Restore grouping if any
        if (state.grouping && Array.isArray(state.grouping) && state.grouping.length > 0) {
            grid.option('grouping', state.grouping);
        }
        
        // Restore sorting if any
        if (state.sorting && Array.isArray(state.sorting) && state.sorting.length > 0) {
            grid.option('sorting', state.sorting);
        }

        
        const currentPageItems = dataSource.items();
        const firstUpdatedRecordOnPage = currentPageItems.find(
            item => updatedRecords.some(updated => updated.partNumber === item.partNumber)
        );
        if (firstUpdatedRecordOnPage) {
            grid.navigateToRow(firstUpdatedRecordOnPage.partNumber);
        }
    }

    buildAdditionalGridColumns() {
        let dataGrid = this.dataGrid.getGridInstance();
        let columns = this.itemMasterListService.getListGridColumns(this.vari[0]);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.currentGridResults, columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

    updatePivotDataSource() : void {
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.domain.currentGridResults,
            this.buildAdditionalGridColumns());
    }

    //Find Forms
    openPartFind() : void {
        if (this.userData.consolidatedSecurityGroup.itarAllowFindPartForm == "T" || this.clearPartFamily == "F") {
            this.partNumberFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    partNumberFindFormGridClickOK(rowData) : void {
        if (rowData && rowData[0].partNumber) {
            this.partFamily = rowData[0].partNumber;
            this.serialPattern = rowData[0].patternNumber;
        }
    }

    openPartFamilyFind() : void {
        $('#partFamilyQuery').attr('style', 'z-index: 1070');
        if (this.userData.consolidatedSecurityGroup.itarAllowFindPartForm == "T" || this.clearPartFamily == "F") {
            this.partFamilyFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    partFamilyFindFormGridClickOK(rowData) : void {
        if (rowData && rowData[0].partNumber) {
            this.partFamily = rowData[0].partNumber;
            this.serialPattern = rowData[0].patternNumber;
        }
    }

    openPartGroupForm() : void {
        if (this.clearPartGroup == "F") {
            this.partGroupFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    partGroupFindFormGridClickOK(selectedRow) : void {
        if (selectedRow && selectedRow[0].partGroup) {
            this.partGroup = selectedRow[0].partGroup;
        }
    }

    openRouteFindForm() : void {
        if (this.clearRouteCode == "F") {
            this.routeCodeFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    routeCodeFindFormGridClickOK(selectedRow) : void {
        if (selectedRow && selectedRow[0].routeCode && selectedRow[0].routeNumber) {
            this.routeCode = selectedRow[0].routeCode;
            this.routeNumber = selectedRow[0].routeNumber;
        }
    }

    openCountryCodeFind() : void {
        if (this.clearCountryCode == "F") {
            this.countryCodeFindForm.loadComponent().then(component => {
                component.showFindForm();
            });
        }
    }

    countryCodeFindFormGridClickOK(selectedRow) : void {
        if (selectedRow && selectedRow[0].countryCode) {
            this.countryCode = selectedRow[0].countryCode;
        }
    }

    isViewingActiveRecordsList(): any {
        return this.domain.queryData.activeDeactive;
    }

    closeWarning() : void {
        this.domain.clear();
        this.domain.originalGridData = this.itemMasterdata.itemMasterList;
        this.domain.newQueryExecuted = true;
        this.domain.modifiedItemMasterRecord = null;
        this.itemMasterdata = {};
    }
}
