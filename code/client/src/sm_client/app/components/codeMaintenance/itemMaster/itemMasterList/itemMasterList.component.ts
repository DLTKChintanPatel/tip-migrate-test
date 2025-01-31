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
import {TipGridConfig, TipGridConfigPreparationParams, TipPaginatedGridRowMetaData} from "../../../tipBasicComponents/grid/grid.types";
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
import dxDataGrid, { Grouping, Sorting } from "devextreme/ui/data_grid";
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
    optionsApplied: boolean;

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
    isActive: boolean = true;

    constructor(itemMasterListService: ItemMasterListService,
                itemMasterDomain: ItemMasterDomain, public tipSharedService: TipSharedService) {
        super("itemMasterList", itemMasterDomain, tipSharedService);

        this.itemMasterListService = itemMasterListService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.domain = itemMasterDomain;
    }

    ngOnInit(): void {
        super.onInit();
        const fromState = lodash.get(this.tipSharedService, 'stateInfoService.stateInfo.previousState');
		this.domain.previousState = fromState;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = true;
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_LIST_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_LIST_GENERIC_NAME;
        this.pivotContainer = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_PIVOT_CONTAINER;
        this.pivotGenericName = GRID_CONTAINERS_GENERIC_NAMES.ITEM_MASTER_PIVOT_GENERIC_NAME;
        this.isActive = this.domain.queryData.activeDeactive;
        this.domain.gridStateInfo.listQueryInitiated  = false;

        this.subscribeToEventQueueService(this.domain, "RELOAD_ITEM_MASTER_LIST", () => {
            this.refreshData();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {   
            this.changeSelectedRow(true);       
        });

    }

    ngOnDestroy(): void {
        if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
		}
        this.optionsApplied = false;
        super.setupNavigationParameters();
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
        if(this.vari){
           // this.activate();
            this.gridConfig =  this.getItemListGridConfig();
        }else{
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.tipSharedService.angularDataService.returnLanguage();
              //  this.activate();
                this.gridConfig =  this.getItemListGridConfig();
            });
        }
        this.setupGrid();
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotContainer, this.pivotGenericName, this.pivotGridComponent.getPivotInstance());
        this.pivotGridConfig = this.getPivotGridConfig();
    }
    getItemListGridConfig(): TipGridConfig<GetItemMasterQueryResponseObject> {
        let gridConfig = this.dataGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        this.firstLoad = true;
        gridConfig.columns = this.itemMasterListService.getListGridColumns(this.vari[0]);
        gridConfig.export = {
            "enabled": true,
            "allowExportSelectedData": false
        };
        gridConfig.grouping = {
            "autoExpandAll": true,
            "expandMode": "rowClick"
        };
        
        gridConfig.groupPanel = {
            "visible": true
        };
       
        gridConfig.selection = {"mode": this.isActive ? 'multiple' : 'single', 
            "allowSelectAll": true,
            "showCheckBoxesMode": 'always'
        };

        // this.gridConfig.pager = {
        //     "visible": true,
        //     "showInfo": true,
        //     "showNavigationButtons": true,
        //     "allowedPageSizes":     [ 20, 50, 100 ],
        //     "displayMode": 'compact',
        //     "infoText": 'Currently Selected Rows: '+ this.domain.getSelectedRowDataAcrossPages().length + '   ||   Page {0} of {1} ({2})'
        // };

        // this.gridConfig.pager = {
        //     ...this.gridConfig.pager,
        //     "infoText": 'Currently Selected Rows: '+ this.domain.getSelectedRowDataAcrossPages().length + '   ||   Page {0} of {1} ({2})'
        // }

        const superOnContentReady = gridConfig.onContentReady;

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');   
            e.component.beginUpdate();
           // this.onLoadData(e);
            superOnContentReady(e);
            
            //this.itemMasterListGridContentReadyHandler(e);
            e.component.endUpdate();
           
        };

        const superOnSelectionChanged = gridConfig.onSelectionChanged;
        gridConfig.onSelectionChanged = (e) => {
             superOnSelectionChanged(e);
           // this.onSelectionChangedHandler(e);
          //  e.component.option('pager.infoText', 'Currently Selected Rows: '+ this.domain.getSelectedRowDataAcrossPages().length + '   ||   Page {0} of {1} ({2})');
        } 
    //    gridConfig.onOptionChanged = (e) => {
    //         if (e.fullName === 'paging.pageSize') {
    //             const newPageSize = e.value;
    //             const oldPageSize = e.previousValue;
    //             if(!isNullOrUndefined(newPageSize) && !isNullOrUndefined(oldPageSize) && !isNullOrUndefined(this.domain.gridStateInfo?.selectedRowDataAcrossPagesList)
    //             && this.domain.gridStateInfo.selectedRowDataAcrossPagesList.length > 0){
    //                 console.log("onOptionChanged oldPageSize ",oldPageSize, " newPagesize ", newPageSize);
    //                 this.updateSelectedRowsForNewPageSize(oldPageSize, newPageSize);
    //             }
    //         }

    //         if (e.fullName.includes('sortOrder') || e.fullName.includes('filterValue')) {
    //             const currentSort = e.component?.getDataSource()?.sort() || [];
    //             const currentFilter = e.component?.getCombinedFilter(true) || [];
        
    //             // Update based on whether loadOptions is a Map or object
    //             if (this.domain.loadOptions instanceof Map) {
    //                 this.domain.loadOptions.set('sort', JSON.stringify(currentSort));
    //                 this.domain.loadOptions.set('filter', JSON.stringify(currentFilter));
    //             } else {
    //                 this.domain.loadOptions = {
    //                     ...this.domain.loadOptions,
    //                     sort: JSON.stringify(currentSort),
    //                     filter: JSON.stringify(currentFilter)
    //                 };
    //             }
    //         }
            
    //     }
       gridConfig.onRowClick = (e) => {
           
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
                                if(self.domain.gridStateInfo.selectedRowDataAcrossPagesList.length > 0){
                                    self.domain.gridStateInfo.selectedRowDataAcrossPagesList = [];
                                }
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

        const superOnIninitialized = gridConfig.onInitialized;
        gridConfig.onInitialized = (e) => {
            superOnIninitialized(e);
            // this.tipSharedService.angularDataService.getGridLayout(this.tipSharedService.angularDataService.getUser(),  this.gridGenericName, null).then((state)=> {
            //     if(!isNullOrUndefined(state)){
            //         e.component?.state(state);
            //     }
            // });
            // const state = e.component?.state();
            // if (!state.pageSize) {
            //     e.component?.pageSize(20); // Set default page size if none is set
            // }
            
        };

        gridConfig.onExporting = (e) => { 
            GridHelper.handleExporting(e, (value) => this.isExporting = value)
        };
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));

        return gridConfig;
    }
    activate() {
        this.gridConfig = this.dataGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        this.firstLoad = true;
        this.gridConfig.columns = this.itemMasterListService.getListGridColumns(this.vari[0]);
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
       
        this.gridConfig.selection = {"mode": this.isActive ? 'multiple' : 'single', 
            "allowSelectAll": true,
            "showCheckBoxesMode": 'always'
        };

        // this.gridConfig.pager = {
        //     "visible": true,
        //     "showInfo": true,
        //     "showNavigationButtons": true,
        //     "allowedPageSizes":     [ 20, 50, 100 ],
        //     "displayMode": 'compact',
        //     "infoText": 'Currently Selected Rows: '+ this.domain.getSelectedRowDataAcrossPages().length + '   ||   Page {0} of {1} ({2})'
        // };

        // this.gridConfig.pager = {
        //     ...this.gridConfig.pager,
        //     "infoText": 'Currently Selected Rows: '+ this.domain.getSelectedRowDataAcrossPages().length + '   ||   Page {0} of {1} ({2})'
        // }

        const superOnContentReady = this.gridConfig.onContentReady;

        this.gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');   
            e.component.beginUpdate();
            this.onLoadData(e);
            superOnContentReady(e);
            
            //this.itemMasterListGridContentReadyHandler(e);
            e.component.endUpdate();
           
        };

        const superOnSelectionChanged = this.gridConfig.onSelectionChanged;
        this.gridConfig.onSelectionChanged = (e) => {
             superOnSelectionChanged(e);
           // this.onSelectionChangedHandler(e);
          //  e.component.option('pager.infoText', 'Currently Selected Rows: '+ this.domain.getSelectedRowDataAcrossPages().length + '   ||   Page {0} of {1} ({2})');
        } 
        this.gridConfig.onOptionChanged = (e) => {
            if (e.fullName === 'paging.pageSize') {
                const newPageSize = e.value;
                const oldPageSize = e.previousValue;
                if(!isNullOrUndefined(newPageSize) && !isNullOrUndefined(oldPageSize) && !isNullOrUndefined(this.domain.gridStateInfo?.selectedRowDataAcrossPagesList)
                && this.domain.gridStateInfo.selectedRowDataAcrossPagesList.length > 0){
                    console.log("onOptionChanged oldPageSize ",oldPageSize, " newPagesize ", newPageSize);
                    this.updateSelectedRowsForNewPageSize(oldPageSize, newPageSize);
                }
            }

            if (e.fullName.includes('sortOrder') || e.fullName.includes('filterValue')) {
                const currentSort = e.component?.getDataSource()?.sort() || [];
                const currentFilter = e.component?.getCombinedFilter(true) || [];
        
                // Update based on whether loadOptions is a Map or object
                if (this.domain.loadOptions instanceof Map) {
                    this.domain.loadOptions.set('sort', JSON.stringify(currentSort));
                    this.domain.loadOptions.set('filter', JSON.stringify(currentFilter));
                } else {
                    this.domain.loadOptions = {
                        ...this.domain.loadOptions,
                        sort: JSON.stringify(currentSort),
                        filter: JSON.stringify(currentFilter)
                    };
                }
            }
            
        }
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
                                if(self.domain.gridStateInfo.selectedRowDataAcrossPagesList.length > 0){
                                    self.domain.gridStateInfo.selectedRowDataAcrossPagesList = [];
                                }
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

        const superOnIninitialized = this.gridConfig.onInitialized;
        this.gridConfig.onInitialized = (e) => {
            superOnIninitialized(e);
            // this.tipSharedService.angularDataService.getGridLayout(this.tipSharedService.angularDataService.getUser(),  this.gridGenericName, null).then((state)=> {
            //     if(!isNullOrUndefined(state)){
            //         e.component?.state(state);
            //     }
            // });
            // const state = e.component?.state();
            // if (!state.pageSize) {
            //     e.component?.pageSize(20); // Set default page size if none is set
            // }
            
        };

        this.gridConfig.onExporting = (e) => { 
            GridHelper.handleExporting(e, (value) => this.isExporting = value)
        };
        this.gridConfig.toolbar = this.gridHelper.getToolBarConfig(this.gridConfig.columns);
        this.gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        this.gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent));
        
    }
    onLoadData(e) {
        if (this.domain.loadOptions && !this.optionsApplied) {
            // Handle both Map and object types
            const sortParams = this.domain.loadOptions instanceof Map 
                ? this.domain.loadOptions.get('sort')
                : this.domain.loadOptions['sort'];
    
            const filterParams = this.domain.loadOptions instanceof Map
                ? this.domain.loadOptions.get('filter')
                : this.domain.loadOptions['filter'];
    
            // Parse sort params if they exist
            if (sortParams) {
                const parsedSortParams = typeof sortParams === 'string' 
                    ? JSON.parse(sortParams)
                    : sortParams;
    
                parsedSortParams.forEach(sortItem => {
                    e.component?.columnOption(
                        sortItem.selector,
                        'sortOrder',
                        sortItem.desc ? 'desc' : 'asc'
                    );
                });
            }
    
            // Parse filter params if they exist
            if (filterParams) {
                const parsedFilterParams = typeof filterParams === 'string'
                    ? JSON.parse(filterParams)
                    : filterParams;
                    
                e.component?.filter(parsedFilterParams);
            }
    
            this.optionsApplied = true;
        }
    }
    updateSelectedRowsForNewPageSize(oldPageSize: any, newPageSize: any) {
        const updatedSelectedRows: TipPaginatedGridRowMetaData[] = [];

        this.domain.gridStateInfo?.selectedRowDataAcrossPagesList.forEach(selectedRow => {
          // Calculate the absolute position of the row across all pages
          const absoluteRowPosition = 
            (selectedRow.pageIndex * oldPageSize) + selectedRow.rowIndex;
    
          // Calculate new page index and row index based on new page size
          const newPageIndex = Math.floor(absoluteRowPosition / newPageSize);
          const newRowIndex = absoluteRowPosition % newPageSize;
    
          // Create updated row entry
          updatedSelectedRows.push({
            ...selectedRow,
            pageIndex: newPageIndex,
            rowIndex: newRowIndex
          });
        });

        console.log("onOptionChanged updateSelectedRowsForNewPageSize updatedSelectedRows", updatedSelectedRows);
    
        // Update the selected rows list
        this.domain.gridStateInfo.selectedRowDataAcrossPagesList = [];
        this.domain.gridStateInfo.selectedRowDataAcrossPagesList.push(...updatedSelectedRows);
    }
    

    // itemMasterListGridContentReadyHandler(e) {
	// 	this.domain.updateHeaderRowSelectedIndex();
    //     console.log("Inside itemMasterListGridContentReadyHandler gridStateInfo.selectedRowDataAcrossPages ", this.domain.gridStateInfo.selectedRowDataAcrossPages);
	// 	if (this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad) {
	// 		if (this.domain.gridStateInfo.currentPageIndex !== this.domain.gridStateInfo.selectedHeaderRowPageIndex) {
	// 			e.component.pageIndex(this.domain.gridStateInfo.selectedHeaderRowPageIndex);
	// 		} else {
	// 			this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = false;
	// 			//this.listQueryInitiated = false;
    //             const currentPageData = e.component.getVisibleRows();

    //             const selectedPartNums = this.domain.gridStateInfo.selectedRowDataAcrossPagesList
    //             .map((entry) => entry.rowData.partNumber.toString());

    //             const rowsToSelectKeys = currentPageData
    //             .filter(row => selectedPartNums.includes(row.data.partNumber.toString())) 
    //             .map(row => row.data.partNumber); 

	// 			setTimeout(() => { 
    //                 if(rowsToSelectKeys.length > 0 && selectedPartNums.length > 1){
    //                     this.dataGrid.selectGridCurrentPageRowsByKey(rowsToSelectKeys, true, false);
    //                 }else{	
	// 					const selectedHeaderRowKey = this.domain.gridStateInfo.pageData.get(this.domain.gridStateInfo.selectedHeaderRowPageIndex)[this.domain.gridStateInfo.selectedHeaderRowIndex].partNumber;
	// 				    this.dataGrid.selectGridCurrentPageRowsByKey([selectedHeaderRowKey], false, false);
    //                 }    	
	// 			}, 1000);
	// 		}
	// 	} else if (this.listQueryInitiated) {
	// 		if (this.domain.gridStateInfo.currentPageIndex === 0) {
	// 			this.listQueryInitiated = false;
    //             const currentPageData = e.component.getVisibleRows();
               
    //             const selectedPartNums = this.domain.gridStateInfo.selectedRowDataAcrossPagesList
    //            .map((entry) => entry.rowData.partNumber.toString());

    //             const rowsToSelectKeys = currentPageData
    //             .filter(row => selectedPartNums.includes(row.data.partNumber.toString())) 
    //             .map(row => row.data.partNumber);
	// 			setTimeout(() => {
    //                 if(rowsToSelectKeys.length > 0 && selectedPartNums.length > 1){
    //                     this.dataGrid.selectGridCurrentPageRowsByKey(rowsToSelectKeys, true, false);
    //                 }else{
	// 					const key = this.domain.gridStateInfo.pageData.has(0) && !listNullOrEmpty(this.domain.gridStateInfo.pageData.get(0)) 
	// 						? this.domain.gridStateInfo.pageData.get(0)[0].partNumber : 0;
    //                     this.dataGrid.selectGridCurrentPageRowsByKey([key], false, false);
    //                     this.buildAdditionalGridColumns();
    //                 }	
	// 			}, 20);
	// 		} else {				
	// 			e.component.pageIndex(0);
	// 		}
	// 	}else{
    //         const currentPageData = e.component.getVisibleRows();
            
    //         const selectedPartNums = this.domain.gridStateInfo.selectedRowDataAcrossPagesList
    //         .map((entry) => entry.rowData.partNumber.toString());

    //         const rowsToSelectKeys = currentPageData
    //             .filter(row => selectedPartNums.includes(row.data.partNumber.toString())) 
    //             .map(row => row.data.partNumber); 
    //         if(rowsToSelectKeys.length > 0 && selectedPartNums.length > 1){
    //             this.dataGrid.selectGridCurrentPageRowsByKey(rowsToSelectKeys, true, false);
    //         }
            
    //     }
       
	// }

    onSelectionChangedHandler(e){
        const dataGrid = this.dataGrid.getGridInstance();
        const currentPageRowKeys = dataGrid.getDataSource().items().map((row: any) => row.id);
        const addedKeys = e.selectedRowKeys.filter((key: any) => !this.domain.selectedRowKeys.includes(key));
        const selectedRowOnCurrentPage = addedKeys.find(key => 
            currentPageRowKeys.includes(key)
        );

        const currentPage = dataGrid.pageIndex(); // Get the current page index
       
        this.domain.allSelectedListRows = e.selectedRowsData;
        if (selectedRowOnCurrentPage) {
            GridHelper.scrollToSelectedListRowStandard(dataGrid);
        }
        
        const currentPageKeys = this.domain.gridStateInfo.selectedRowDataAcrossPagesList
        .filter((entry) => entry.pageIndex === currentPage) // Check if pageIndex matches
        .map((entry) => entry.rowData?.partNumber?.toString() ?? "");  
        
        const removedKeys = currentPageKeys.filter((key: any) => !e.selectedRowKeys.includes(k => k.toString().includes(key))); 
        this.deselectRecordAndUpdateSelectionMapAccrossPages(removedKeys);
        this.selectCurrentRecordAndSetInHeader(e.selectedRowsData, dataGrid);
    
    }
    deselectRecordAndUpdateSelectionMapAccrossPages(removedKeys: any[]) {
    if (removedKeys.length > 0) {
        removedKeys.forEach((key: any) => {
            const indexToRemove = this.domain.gridStateInfo.selectedRowDataAcrossPagesList.findIndex(
                (entry) => entry.rowData?.partNumber === key
              );
           
            if (indexToRemove !== -1) {
                const listLengthBeforeRemoval = this.domain.gridStateInfo.selectedRowDataAcrossPagesList.length;
                this.domain.gridStateInfo.selectedRowDataAcrossPagesList.splice(indexToRemove, 1);
                if(this.domain.gridStateInfo.selectedRowDataAcrossPagesList.length > 0 && indexToRemove == listLengthBeforeRemoval-1 ){
                    this.domain.allSelectedRecordIndex = this.domain.gridStateInfo.selectedRowDataAcrossPagesList.length-1;
                }
            }
            
            setTimeout(() => { 
            if(key.toString().trim() === this.domain.currentSelectedRecord?.partNumber?.toString().trim() && this.domain.getSelectedRowDataAcrossPages().length > 0 && !isNullOrUndefined(this.domain.allSelectedRecordIndex) && Number(this.domain.allSelectedRecordIndex) > -1){
                let updateSelectedRowData = this.domain.getSelectedRowDataAcrossPages()[this.domain.allSelectedRecordIndex];
                this.setRecord(updateSelectedRowData);
                this.domain.setCurrentSelectedRecord(updateSelectedRowData);    
            }
            }, 1000);
        });
    }
    }
    selectCurrentRecordAndSetInHeader(selectedRowsData: any, dataGrid: dxDataGrid<any, any>) {
        console.log("onSelectionChangedHandler currentSelectedRecord", this.domain.currentSelectedRecord);
        if (selectedRowsData.length > 0 ){
            let selectedRowData = selectedRowsData[selectedRowsData.length-1]; 
           
            if (selectedRowData) {
                const visibleRows = dataGrid.getVisibleRows();
                const rowIndex = visibleRows.findIndex(
                    row => row.data.partNumber === selectedRowData.partNumber
                );
                
                if (rowIndex >= 0) {
                    this.domain.currentRecordIndex = rowIndex;
                    this.domain.currentPageIndex = dataGrid.pageIndex();
                    
                    const entryToAdd = this.domain.gridStateInfo.selectedRowDataAcrossPagesList.find(
                        (entry) => entry.rowData.partNumber === selectedRowData.partNumber
                      );

                    if(!entryToAdd){
                        this.setRecord(selectedRowData);
                        this.domain.setCurrentSelectedRecord(selectedRowData);
                        let objectRowMetaData: TipPaginatedGridRowMetaData = {rowIndex: rowIndex, pageIndex: dataGrid.pageIndex(), rowData: selectedRowData};
                        this.domain.gridStateInfo?.selectedRowDataAcrossPagesList?.push(objectRowMetaData);
                        this.domain.allSelectedRecordIndex = this.domain.gridStateInfo.selectedRowDataAcrossPagesList.length-1;
                    }
                }
        }    
        }
        
    }
    

    refreshData() {
        if ( this.domain.queryData ) {
           this.domain.gridStateInfo.listQueryInitiated = true;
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
        this.domain.gridStateInfo.listQueryInitiated = true;
        this.domain.initGridStateInfo();
        this.loadGridData();
    }

    loadGridData(): void {
        let params: GetItemMasterQueryRequestDTO = {
            ...this.domain.queryData
        };
        params.dateModifiedFrom = this.domain.queryData.dateModifiedFrom ? dateToFrmtDate(this.domain.queryData.dateModifiedFrom) : this.domain.queryData.dateModifiedFrom;
        params.dateModifiedTo = this.domain.queryData.dateModifiedTo ? dateToFrmtDate(this.domain.queryData.dateModifiedTo) : this.domain.queryData.dateModifiedTo;
        params.maxRecordCount = this.userData.setupObj.maxRecordCount;
        // if(this.domain.loadOptions && Object.keys(this.domain.loadOptions).length > 0)
        // {
        //     params.loadOptions = this.domain.loadOptions;
        // } 
        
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
                        // if(plainObject && params.loadOptions && Object.keys(params.loadOptions).length > 0) {
                        //    const previousOptions = params.loadOptions;
                        //    params.loadOptions = {
                        //        ...plainObject,
                        //        sort: plainObject.sort !== undefined ? plainObject.sort : previousOptions['sort'],
                        //        filter: plainObject.filter !== undefined ? plainObject.filter : previousOptions['filter']
                        //    };
                        // }else 
                        if(plainObject){
                            params.loadOptions = plainObject;
                        } 
                        // if (loadOptions.skip !== undefined) {
                        //     params.loadOptions['skip'] = JSON.stringify(loadOptions.skip);
                        // }
                        // if (loadOptions.take !== undefined) {
                        //     params.loadOptions['take'] = JSON.stringify(loadOptions.take);
                        // }
                        this.domain.loadOptions = params.loadOptions; 
                       // this.domain.gridStateInfo.loadOptions = params.loadOptions;               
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

                                    const datagrid = this.dataGrid.getGridInstance();
                                    this.domain.gridStateInfo.pageData.set(datagrid.pageIndex(), data.itemMasterList ? data.itemMasterList : []);
                                    this.domain.gridStateInfo.rowKey = "partNumber";
									//this.dataGrid.updateGridCurrentStateMetaData(datagrid);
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

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.getListGridCurrentPageResults(), columns, []);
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

    closeWarning() : void {
        this.domain.clear();
        this.domain.originalGridData = this.itemMasterdata.itemMasterList;
        this.domain.newQueryExecuted = true;
        this.domain.modifiedItemMasterRecord = null;
        this.itemMasterdata = {};
    }

    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
		return {
			"isListGrid": true,
			"dataSource": this.customStore,
			"gridContainer": this.gridContainer,
			"gridHelper": this.gridHelper,
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
			"onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
		} as TipGridConfigPreparationParams;
	}

    //commenting out this as this being handled in onSelectionChanged 
    listGridSelect(rowData: GetItemMasterQueryResponseObject, navigateToPage: boolean): void {

		this.domain.currentRecordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
        console.log("onSelectionChangedHandler Inside listGridSelect ", this.domain.currentSelectedRecord);
		this.domain.setCurrentSelectedRecord({ ...rowData });
        console.log("onSelectionChangedHandler Inside listGridSelect ", this.domain.currentSelectedRecord);
		this.changeSelectedRow();
    }
   
    loadSelectedListRow(selectedListRow: GetItemMasterQueryResponseObject, navigateToPage?: boolean): void {
        console.log("loadSeletedListRow ===>",selectedListRow);
        if (selectedListRow) {
            let request = {
                "partNumber": selectedListRow.partNumber,
                "businessUnit": selectedListRow.businessUnit,
                //"fetchFlowableCustomElements": selectedListRow.cus
            };
            this.tipSharedService.angularDataService.getItemMaster(request)
                .subscribe(data => {
                    console.log("loadSelectedListRow ===>", data);
                    if (!data.message || data.messageType === 'INFO') {
                        this.setRecord(data.itemMaster);
                    }
                });
        }
    }
    changeSelectedRow(shouldUpdateDatagrid: boolean = false): void {
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid && shouldUpdateDatagrid) {
            if (this.domain.allSelectedListRows && this.domain.allSelectedListRows.length > 1) {
                dataGrid.selectRows(this.domain.allSelectedListRows, false);
            } else {
                dataGrid.selectRows([this.domain.getCurrentSelectedRecord()], false);
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.gridStateInfo.currentPageIndex);
        }
        let itemMasterRecord = this.domain.getCurrentSelectedRecord();
        if (!isNullOrUndefined(itemMasterRecord)) {
            this.setRecord(itemMasterRecord);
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

}
