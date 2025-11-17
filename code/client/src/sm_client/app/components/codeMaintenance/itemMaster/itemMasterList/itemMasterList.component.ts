'use strict';

import {AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { Router } from '@angular/router';
import {CodeMaintenanceGridInfo} from "../../genericCodeMaintenance/genericCodeMaintenance.types";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {ItemMasterDomain} from "../itemMaster.domain";
import {ItemMasterListService} from "./itemMasterList.service";
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import {GridHelper} from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util";
import {GridComponent} from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import {TipGridConfig, TipGridConfigPreparationParams} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import {TipPivotGridHelper} from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import {TipPivotGridConfig} from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types";
import {TipPivotGridComponent} from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
import {LazyLoadedChildHelper} from "../../../../sharedTools/LazyLoadedChildHelper";
import {
    PartNumberFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {
    CountryCodeFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/countryCodeFindForm/countryCodeFindForm.component";
import {
    PartFamilyFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component";
import {
    PartGroupFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component";
import {
    RouteCodeFindFormComponent
} from "src/sm_client/app/components/common/findFormAngular/routeCodeFindForm/routeCodeFindForm.component";
import {
    SaveItemMasterMassUpdateRequestDTO
} from "src/sm_client/app/common/dataservice/dto/saveItemMasterMassUpdateRequestDTO.model";
import {dateToFrmtDate} from "../../../../utils/dateUtils";
import {showModal} from "../../../../utils/htmlComponentUtils";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {getBUObjectRequestDTO} from "src/sm_client/app/common/dataservice/dto/getBUObjectRequestDTO.model";
import {BusinessUnitDTO} from "src/sm_client/app/common/dataservice/dto/businessUnitDTO.model";
import {
    GetItemMasterQueryResponseObject
} from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryResponseObject.model";
import {listNullOrEmpty} from "../../../../utils/listUtils";
import * as lodash from 'lodash';
import { GetItemMasterQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryRequestDTO.model";
import CustomStore from "devextreme/data/custom_store";
import { isNullOrUndefined } from "src/sm_client/app/utils/objectUtils";
import { firstValueFrom } from '../../../../utils/observableUtils';
import { GetItemMasterQueryResponseDTO } from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryResponseDTO.model";
import {frmtDateToDate} from "../../../../utils/dateUtils";
import dxDataGrid, { Grouping, Sorting } from "devextreme/ui/data_grid";
import { ItemMasterDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterDTO.model";
import { QueryBuilderQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@Component({
    selector: 'item-master-list',
    templateUrl: './itemMasterList.html',
    standalone: true,
    imports: [
        TipPivotGridComponent,
        FormsModule,
        CommonModule,
        GridComponent,
        CountryCodeFindFormComponent,
        PartNumberFindFormComponent,
        RouteCodeFindFormComponent,
        PartFamilyFindFormComponent,
        PartGroupFindFormComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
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
    isPivotGridUpdated: boolean = false;

    constructor(itemMasterListService: ItemMasterListService,
                itemMasterDomain: ItemMasterDomain, public tipSharedService: TipSharedService, router: Router) {
        super("itemMasterList", itemMasterDomain, tipSharedService, router);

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
        this.isPivotGridUpdated = false;
		this.domain.isPivotGridUpdated = false;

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

        const superOnContentReady = gridConfig.onContentReady;

        gridConfig.onContentReady = (e) => { 
            e.component.beginUpdate();
           // this.onLoadData(e);
            superOnContentReady(e);
            
            e.component.endUpdate();
           
        };

        const superOnSelectionChanged = gridConfig.onSelectionChanged;
        gridConfig.onSelectionChanged = (e) => {
             superOnSelectionChanged(e);
           
        } 

        const superOnIninitialized = gridConfig.onInitialized;
        gridConfig.onInitialized = (e) => {
            superOnIninitialized(e);
               
        };
		
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent, (() => this.openPivotGrid())));

        return gridConfig;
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

    updatePivotDataSource() {
        const params = this.prepareParamsForQuery();
        params.requireTotalCount = true;
		this.performItemMasterListQuery(params, true).then((data) => {
			this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(data.data, this.buildAdditionalGridColumns());
		});
    }

    refreshData() {
        if ( this.domain.queryData ) {
            if (this.dataGrid && this.dataGrid.getGridInstance()) {
                this.dataGrid.getGridInstance().clearSelection();
            }           
            this.loadGridData();
            this.domain.isPivotGridUpdated = false;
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
        let params: GetItemMasterQueryRequestDTO = {};

		if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
			params = { RStatus: 'A', rStatus: 'A', businessUnit: this.userData.businessUnit };
			this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.dataGrid);
		} else {
			params = this.prepareParamsForQuery();
            params.loadOptions = {};
			if(!this.domain.shouldPerformOpenQueryOnGridLoad() && this.domain.gridStateInfo.loadOptions && Object.keys(this.domain.gridStateInfo.loadOptions).length > 0) {
				params.loadOptions = this.domain.gridStateInfo.loadOptions;
			} 
            if (this.dataGrid && this.dataGrid.getGridInstance() && !listNullOrEmpty(this.dataGrid.getGridInstance().getCombinedFilter())) {
                let loadoption = {filter: this.dataGrid.getGridInstance().getCombinedFilter()};
                params.loadOptions = this.dataGrid.extractValidLoadOptionsAsPlainObject(loadoption);
            }
		}
        
        this.itemMasterdata = {};
        this.domain.isPivotGridUpdated = false;

        if (params) {
            this.setupCustomStoreForQuery(params);        
        }
        
    }

    prepareParamsForQuery() {
        let params: GetItemMasterQueryRequestDTO = {
            ...this.domain.queryData
        };
        params.dateModifiedFrom = this.domain.queryData.dateModifiedFrom ? dateToFrmtDate(this.domain.queryData.dateModifiedFrom) : this.domain.queryData.dateModifiedFrom;
        params.dateModifiedTo = this.domain.queryData.dateModifiedTo ? dateToFrmtDate(this.domain.queryData.dateModifiedTo) : this.domain.queryData.dateModifiedTo;
        this.convertCheckBoxToValues(params);
        return params;
    }

	setupCustomStoreForQuery(params: QueryBuilderQueryType) {
		this.customStore = this.dataGrid.setupCustomStoreForQuery("partNumber", params, (params) => this.performItemMasterListQuery(params));
	}

	performItemMasterListQuery(params: GetItemMasterQueryRequestDTO, isPivotGridQuery: boolean = false) {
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
					} else if (!isPivotGridQuery) {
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
                            this.dataGrid.updateSelectedRowIndex(datagrid.pageIndex());
							this.domain.originalGridData = data.itemMasterList;
							this.domain.currentGridResults =  this.domain.originalGridData;
							for (let item of this.domain.originalGridData) {
								item.dateModified = item.dateModified ? frmtDateToDate(item.dateModified) as unknown as string : "";
							}
							this.domain.newQueryExecuted = true;
							this.domain.modifiedItemMasterRecord = null; 
						}
					}
                    return Promise.resolve( {
                        "data":       data.itemMasterList,
                        "totalCount": data.totalCount
                    });
				}) .catch(err => {
					console.log(err);
					return Promise.resolve({
						"data":       [],
						"totalCount": 0
					});
				});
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
        this.navToTab('/app/itemmaster/itemmasterpartnumber');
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
			"isMultiSelect": this.isActive,
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
			"onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
		} as TipGridConfigPreparationParams;
	}

    listGridSelect(rowData: GetItemMasterQueryResponseObject, navigateToPage: boolean): void {

		this.domain.currentRecordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
        console.log("onSelectionChangedHandler Inside listGridSelect ", this.domain.currentSelectedRecord);
		this.domain.setCurrentSelectedRecord({ ...rowData });
        console.log("onSelectionChangedHandler Inside listGridSelect ", this.domain.currentSelectedRecord);
        this.changeSelectedRow(false, navigateToPage);
    }
   
    changeSelectedRow(shouldUpdateDatagrid: boolean = false, navigateToPage?): void {
        let dataGrid = this.dataGrid.getGridInstance();
		const allSelectedListRows = this.domain.getAllSelectedListRows();
        if (dataGrid && shouldUpdateDatagrid) {
            if (allSelectedListRows && allSelectedListRows.length > 1) {
                dataGrid.selectRows(allSelectedListRows, false);
            } else {
                dataGrid.selectRows([this.domain.getCurrentSelectedRecord()], false);
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.gridStateInfo.currentPageIndex);
        }
        let itemMasterRecord = this.domain.getCurrentSelectedRecord();
        if (!isNullOrUndefined(itemMasterRecord)) {
            this.setRecord(itemMasterRecord);
            if(!isNullOrUndefined(navigateToPage) && navigateToPage){
                this.navigateToDetailPage();
            }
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
