'use strict';

import {AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, OnDestroy, OnInit, viewChild, effect, signal} from "@angular/core";
import { Router } from '@angular/router';
import {CodeMaintenanceGridInfo} from "../../genericCodeMaintenance/genericCodeMaintenance.types";
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import {GRID_CONTAINERS_GENERIC_NAMES} from "src/sm_client/app/components/common/enums-angular";
import {ItemMasterDomain} from "../itemMaster.domain";
import {ItemMasterListService} from "./itemMasterList.service";
import {ItemMasterCommonController} from "../itemMasterCommon.controller";
import {GridHelper} from "../../../tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "../../../tipBasicComponents/grid/gridDataSource.util";
import {GridComponent, gridDoubleClick} from "../../../tipBasicComponents/grid/grid.component";
import $log from "hlog";
import {TipGridConfig, TipGridConfigPreparationParams, TipPaginatedGridRowMetaData} from "../../../tipBasicComponents/grid/grid.types";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import {TipPivotGridHelper} from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import {TipPivotGridConfig} from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types";
import {TipPivotGridComponent} from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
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
import {dateToFrmtDate, frmtDateToDate} from "../../../../utils/dateUtils";
import {showModal} from "../../../../utils/htmlComponentUtils";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {getBUObjectRequestDTO} from "src/sm_client/app/common/dataservice/dto/getBUObjectRequestDTO.model";
import {BusinessUnitDTO} from "src/sm_client/app/common/dataservice/dto/businessUnitDTO.model";
import {
    GetItemMasterQueryResponseObject
} from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryResponseObject.model";
import {listNullOrEmpty} from "../../../../utils/listUtils";
import lodash from 'lodash';
import { GetItemMasterQueryRequestDTO } from "../../../../common/dataservice/dto/getItemMasterQueryRequestDTO.model";
import CustomStore from "devextreme/data/custom_store";
import { isNullOrUndefined, isObjectNullOrEmpty } from "../../../../utils/objectUtils";
import { firstValueFrom } from '../../../../utils/observableUtils';
import { GetItemMasterQueryResponseDTO } from "../../../../common/dataservice/dto/getItemMasterQueryResponseDTO.model";
import dxDataGrid, { Grouping, Sorting } from "devextreme/ui/data_grid";
import { ItemMasterDTO } from "../../../../common/dataservice/dto/itemMasterDTO.model";
import { QueryBuilderQueryType } from "../../../tipBasicComponents/query-builder/query-builder.types";
import { LoadResultObject } from "devextreme/common/data";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipTrimSpaceModule } from "src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@Component({
    changeDetection: ChangeDetectionStrategy.OnPush,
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
    gridConfig = signal<TipGridConfig<GetItemMasterQueryResponseObject> | null>(null);
    gridDataSource: TipGridDataSource<GetItemMasterQueryResponseObject>;

    pivotGridConfig = signal<TipPivotGridConfig>({});
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource = signal<PivotGridDataSource | null>(null);

    dataGrid = viewChild.required<GridComponent>('itemMasterGrid');
    pivotGridComponent = viewChild.required<TipPivotGridComponent>(TipPivotGridComponent);

    clickTimer: any;
    lastRowCLickedId: number;
    cotsItemArray: string[] = ["", "T", "F"];

    massUpdateModal = viewChild.required<ElementRef>('massUpdateModal');
    routeNumberModal = viewChild.required<ElementRef>('routeNumberModal');

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    partNumberFindFormRef = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);
    optionsApplied: boolean;

    countryCodeFindForm = new LazyLoadedChildHelper<CountryCodeFindFormComponent>();
    countryCodeFindFormRef = viewChild<CountryCodeFindFormComponent>(CountryCodeFindFormComponent);

    partFamilyFindForm = new LazyLoadedChildHelper<PartFamilyFindFormComponent>();
    partFamilyFindFormRef = viewChild<PartFamilyFindFormComponent>(PartFamilyFindFormComponent);

    partGroupFindForm = new LazyLoadedChildHelper<PartGroupFindFormComponent>();
    partGroupFindFormRef = viewChild<PartGroupFindFormComponent>(PartGroupFindFormComponent);

    routeCodeFindForm = new LazyLoadedChildHelper<RouteCodeFindFormComponent>();
    routeCodeFindFormRef = viewChild<RouteCodeFindFormComponent>(RouteCodeFindFormComponent);

    itemMasterdata: GetItemMasterQueryResponseDTO;
    isExporting: boolean = false;
    customStore: CustomStore;
    isActive: boolean = true;

    constructor(
        readonly itemMasterListService: ItemMasterListService,
        readonly domain: ItemMasterDomain,
        public tipSharedService: TipSharedService,
        router: Router
    ) {
        super("itemMasterList", domain, tipSharedService, router);

        // Reactively initialize lazy loaded components when they appear in DOM
        effect(() => {
            this.initializeLazyLoadedComponents();
        });
    }

    /**
     * Initialize lazy loaded component references.
     * Called reactively by effect() when components appear in DOM.
     */
    private initializeLazyLoadedComponents(): void {
        const partNumberForm = this.partNumberFindFormRef();
        if (partNumberForm) {
            this.partNumberFindForm.componentSetter(partNumberForm);
        }

        const countryCodeForm = this.countryCodeFindFormRef();
        if (countryCodeForm) {
            this.countryCodeFindForm.componentSetter(countryCodeForm);
        }

        const partFamilyForm = this.partFamilyFindFormRef();
        if (partFamilyForm) {
            this.partFamilyFindForm.componentSetter(partFamilyForm);
        }

        const partGroupForm = this.partGroupFindFormRef();
        if (partGroupForm) {
            this.partGroupFindForm.componentSetter(partGroupForm);
        }

        const routeCodeForm = this.routeCodeFindFormRef();
        if (routeCodeForm) {
            this.routeCodeFindForm.componentSetter(routeCodeForm);
        }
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
        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridContainer, this.gridGenericName, this.dataGrid().getGridInstance());
        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.gridConfig.set(this.getItemListGridConfig());
            });
        }else{
            this.gridConfig.set(this.getItemListGridConfig());
        }
        this.setupGrid();
        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotContainer, this.pivotGenericName, this.pivotGridComponent().getPivotInstance());
    }

    getItemListGridConfig(): TipGridConfig<GetItemMasterQueryResponseObject> {
        let gridConfig = this.dataGrid().getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        this.firstLoad = true;
        gridConfig.columns = this.itemMasterListService.getListGridColumns(this.lang());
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
            $log.info('onContentReady');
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
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.lang(), this.refreshData.bind(this)));
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.lang(), this.pivotGridComponent(), (() => this.openPivotGrid())));

        return gridConfig;
    }

    openPivotGrid() {
		if(!this.domain.isPivotGridUpdated) {
			this.setPivotGridConfig();
			this.updatePivotDataSource();
		}
	}

    setPivotGridConfig(): void {
        const config = TipPivotGridComponent.defaultPivotGridConfig();
        config.stateStoring = this.pivotGridHelper.initGridStateStoring();
        this.pivotGridConfig.set(config);
    }

    updatePivotDataSource() {
        const params = this.prepareParamsForQuery();
        params.requireTotalCount = true;
		this.performItemMasterListQuery(params, true).then((data) => {
			this.pivotDataSource.set(TipPivotGridComponent.makePivotGridDataSource(data.data, this.buildAdditionalGridColumns()));
		});
    }

    refreshData() {
        if ( this.domain.queryData ) {
            if (this.dataGrid()?.getGridInstance()) {
                this.dataGrid().getGridInstance().clearSelection();
            }
            this.loadGridData();
        }
    }

    getPivotGridConfig() : TipPivotGridConfig {
        let pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
        return pivotGridConfig;
    }

    setupGrid(): void {
        this.domain.setDataGrid(this.dataGrid());
        this.loadGridData();
    }

    loadGridData(): void {
        let params: GetItemMasterQueryRequestDTO = {};

		if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
			params = { RStatus: 'A', rStatus: 'A', businessUnit: this.userData.businessUnit };
			this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.dataGrid());
		} else {
			params = this.prepareParamsForQuery();
            params.loadOptions = {};
			if(!this.domain.shouldPerformOpenQueryOnGridLoad() && this.domain.gridStateInfo.loadOptions && Object.keys(this.domain.gridStateInfo.loadOptions).length > 0) {
				params.loadOptions = this.domain.gridStateInfo.loadOptions;
			}
            if (this.dataGrid()?.getGridInstance() && !listNullOrEmpty(this.dataGrid().getGridInstance().getCombinedFilter())) {
                let loadoption = {filter: this.dataGrid().getGridInstance().getCombinedFilter()};
                params.loadOptions = this.dataGrid().extractValidLoadOptionsAsPlainObject(loadoption);
            }
		}

        this.itemMasterdata = {};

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
		this.customStore = this.dataGrid().setupCustomStoreForQuery("partNumber", params, (params) => this.performItemMasterListQuery(params));
	}

	performItemMasterListQuery(params: GetItemMasterQueryRequestDTO, isPivotGridQuery = false): Promise<LoadResultObject> {
		return firstValueFrom(this.itemMasterListService.getItemMasterList(params))
				.then((data) => {
                    this.domain.isPivotGridUpdated = isPivotGridQuery;
					if (data.message && data.messageType != "INFO") {
						this.warningMessage = this.getVariMessage(data.message);
						this.showWarningMessage(this.warningMessage).then(() =>
							this.closeWarning()
						);
						return Promise.resolve({
							"data":       [],
							"totalCount": 0
						});
					} else if (!isPivotGridQuery && !params.exportingData) {
						if (data.message) {
							this.itemMasterdata = data;
							this.warningMessage = this.getVariMessage(data.message);
							this.showWarningMessage(this.warningMessage).then(() =>
								this.closeWarning()
							);
						} else {
							this.domain.activeRecordsGrid = this.domain.queryData.activeDeactive;
							this.domain.originalGridData = data.itemMasterList;
							this.domain.setCurrentGridResults(this.domain.originalGridData);
							for (let item of this.domain.originalGridData) {
								item.dateModified = item.dateModified ? frmtDateToDate(item.dateModified) as unknown as string : "";
							}
							this.domain.newQueryExecuted = true;
							this.domain.modifiedItemMasterRecord = null;
							// Bug 2690710 secondary: clear stale header when query returns no rows
							if (!data.itemMasterList || data.itemMasterList.length === 0) {
								this.domain.headerData = {};
								this.domain.setCurrentRecordIndex(-1);
							}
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
            this.domain.setCurrentRecordIndex(0);
            if (this.domain.accessType != 'E') {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            } else if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0) {
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
            }
        } else {
            if (this.domain.accessType != 'E') {
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
            } else if (this.domain.getCurrentGridResults() && this.domain.getCurrentGridResults().length > 0) {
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
        const currentRecord = this.domain.getCurrentSelectedRecord();
        if (currentRecord && currentRecord.RStatus == 'A') {
            let dataGrid = this.domain.getDataGrid().getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 1) {
                this.initializeMassUpdatePrompt();
                showModal(this.massUpdateModal().nativeElement);
            } else {
                this.warningMessage = this.lang().SELECT_MORE_THAN_ONE_RECORDS;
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
            showModal(this.routeNumberModal().nativeElement);
        } else {
            this.performMassUpdate();
        }
    }

    routeNumberClickOk() : void {
        if (this.routeNumber > 0) {
            showModal(this.massUpdateModal().nativeElement);
        } else {
            this.showMessageBox(this.lang().ROUTE_CODE_MUST_BE_GREATER_THAN_ZERO, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                showModal(this.routeNumberModal().nativeElement);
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
        let dataGrid = this.domain.getDataGrid().getGridInstance();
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
                        this.warningMessage = this.lang()[data.message];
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
        const grid = this.dataGrid().getGridInstance();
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
        let dataGrid = this.dataGrid().getGridInstance();
        let columns = this.itemMasterListService.getListGridColumns(this.lang());

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.lang(), dataGrid, this.domain.getListGridCurrentPageResults(), columns, []);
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

		this.domain.setCurrentRecordIndex(this.domain.gridStateInfo.selectedHeaderRowIndex);
        console.log("onSelectionChangedHandler Inside listGridSelect ", this.domain.getCurrentSelectedRecord());
		this.domain.setCurrentSelectedRecord({ ...rowData });
        console.log("onSelectionChangedHandler Inside listGridSelect ", this.domain.getCurrentSelectedRecord());
        this.changeSelectedRow(false, navigateToPage);
    }

    changeSelectedRow(shouldUpdateDatagrid: boolean = false, navigateToPage?): void {
        const gridComponent = this.dataGrid();
        const dataGrid = gridComponent?.getGridInstance();
        if (dataGrid && shouldUpdateDatagrid) {
            const selectedRows = this.domain.gridStateInfo.allSelectedRows || [];
            if (selectedRows.length > 0) {
                // Use selectGridPageRows to avoid re-entrant selectionChanged cascade.
                gridComponent.selectGridPageRows(selectedRows, false, false, false);
                const focusKey = this.domain.gridStateInfo.selectedHeaderRow?.rowKey ?? selectedRows[selectedRows.length - 1].rowKey;
                dataGrid.navigateToRow(focusKey);
            }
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
