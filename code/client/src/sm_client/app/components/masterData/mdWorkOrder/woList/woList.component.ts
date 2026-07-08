import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, viewChild, ChangeDetectorRef, effect } from "@angular/core";
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import DataSource from "devextreme/data/data_source";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig,TipGridConfigPreparationParams } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { MdWorkOrderDomain, WorkOrderQueryResultMod } from "../mdWorkOrder.domain";
import { WOListService } from "./woList.service";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { isNullOrEmpty, isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { SfePriority } from "src/sm_client/app/common/dataservice/domain/sfePriority.model";
import * as lodash from 'lodash';
import { MassUpdateOrSaveSfePriorityRequsetDTO } from "src/sm_client/app/common/dataservice/dto/massUpdateOrSaveSfePriorityRequsetDTO.model";
import { MdWorkOrderCommonController } from "../mdWorkOrderCommon.controller";
import CustomStore from "devextreme/data/custom_store";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { QueryBuilderQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { WOQueryService } from "../woQuery/woQuery.service";
import { WorkOrderQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderQueryRequestDTO.model";
import { WorkOrderQueryResponseDTO } from "src/sm_client/app/common/dataservice/dto/workOrderQueryResponseDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';

@Component({
    selector: 'work-order-list',
    templateUrl: './woList.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,
        GridComponent,
        FormsModule,
        ValidateNumber
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WOListComponent extends MdWorkOrderCommonController implements OnInit, AfterViewInit, OnDestroy {

    // Signal properties (template-reactive properties)
    woListGridHelperSignal = signal<GridHelper>(null);
    woListGridConfigSignal = signal<TipGridConfig<WorkOrderQueryResultMod>>(null);
    customStoreSignal = signal<CustomStore>(null);
    sfeWoPrioritySignal = signal<string>(null);
    prioritySequenceSignal = signal<number>(null);
    clearExistingSignal = signal<boolean>(false);

    // Backward-compatible getters and setters
    get woListGridHelper(): GridHelper { return this.woListGridHelperSignal(); }
    set woListGridHelper(value: GridHelper) { this.woListGridHelperSignal.set(value); }

    get woListGridConfig(): TipGridConfig<WorkOrderQueryResultMod> { return this.woListGridConfigSignal(); }
    set woListGridConfig(value: TipGridConfig<WorkOrderQueryResultMod>) { this.woListGridConfigSignal.set(value); }

    get customStore(): CustomStore { return this.customStoreSignal(); }
    set customStore(value: CustomStore) { this.customStoreSignal.set(value); }

    get sfeWoPriority(): string { return this.sfeWoPrioritySignal(); }
    set sfeWoPriority(value: string) { this.sfeWoPrioritySignal.set(value); }

    get prioritySequence(): number { return this.prioritySequenceSignal(); }
    set prioritySequence(value: number) { this.prioritySequenceSignal.set(value); }

    get clearExisting(): boolean { return this.clearExistingSignal(); }
    set clearExisting(value: boolean) { this.clearExistingSignal.set(value); }

    // Non-signal properties
    woListGridContainer: string;
    woListGridGenericName: string;
    woListgridCanEdit: boolean;
    gridCanEdit: boolean;
    woListGridData: WorkOrderQueryResultMod[];
    mapSource: DataSource;
    priorityAndPrioritySeqMap: Map<string,string>;
    woRowData: WorkOrderQueryResultMod;
    firstLoad: boolean;

    // Signal-based ViewChild
    woListGridComponent = viewChild<GridComponent>("woListGrid");

    constructor(
        private readonly woQueryService: WOQueryService,
        private readonly woListService: WOListService,
        public readonly domain: MdWorkOrderDomain,
        readonly tipSharedService: TipSharedService,
        protected readonly router: Router,
        private readonly cdr: ChangeDetectorRef
    ) {
        super('workOrderList', domain, tipSharedService, router);
    }

    // Helper functions for signal updates
    updateSfeWoPriority(value: string): void {
        this.sfeWoPrioritySignal.set(value);
        this.updatePrioritySeq();
    }

    updatePrioritySequence(value: number): void {
        this.prioritySequenceSignal.set(value);
    }

    updateClearExisting(value: boolean): void {
        this.clearExistingSignal.set(value);
        this.clearExistingValues();
    }
    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.domain,"WO_RECORD_CHANGED", () => {
            this.changeSelectedRow(true);
        })

        this.subscribeToEventQueueService(this.domain,"WORK_ORDER_CHANGED", () => {
            this.changeSelectedRow();
        })
        this.subscribeToEventQueueService(this.domain,"RELOAD_WO_LIST", () => {
            this.loadData();
        })

        // REL20: when the navigation bar (next/prev) is used on the List tab, move the grid's
        // visual selection to the navigated record. selectGridPageRows highlights the row, updates
        // the header row state and triggers listGridSelect to set the record (single update, guarded
        // by isProgrammaticSelectionInProgress in the grid component).
        this.subscribeToEventQueueService(this.domain,"WO_LIST_NAVIGATE", () => {
            this.selectNavigatedListRow();
        })
    }

    selectNavigatedListRow(): void {
        const gridComp = this.woListGridComponent();
        const selectedHeaderRow = this.domain.gridStateInfo?.selectedHeaderRow;
        if (isNullOrUndefined(selectedHeaderRow) || isNullOrUndefined(gridComp)) {
            return;
        }
        // Preserve an existing multi-selection (navigating between selected rows); otherwise
        // replace the selection with the single navigated row.
        const keepPreviousSelections = this.domain.gridStateInfo.allSelectedRows?.length > 1;
        gridComp.selectGridPageRows([selectedHeaderRow], keepPreviousSelections, false, true);
    }
    ngAfterViewInit(): void {
       const gridComp = this.woListGridComponent();
       if (gridComp) {
           this.woListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.woListGridContainer, this.woListGridGenericName, gridComp.getGridInstance());
       }
       if (isObjectNullOrEmpty(this.lang())) {   
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.woListGridConfig = this.listGetGridConfig();
            })
        } else {
            this.woListGridConfig = this.listGetGridConfig();
        }
        if (!isNullOrEmpty(this.domain.query.businessUnit) || !isNullOrUndefined(this.domain.query.businessUnit) || this.domain.isGridUninitializedAfterRecordCreation) {
            this.setupGrid(); 
        }
    }
    setupGrid() {
      this.domain.recordEdited = false;
      this.loadData();
    }
    loadData() {
    let params: WorkOrderQueryRequestDTO = {};
	if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
			params = { RStatus: 'A', businessUnit: this.userData.businessUnit, workOrderStatus:[ "REL", "WIP"] };
			this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.woListGridComponent());
    }
    else {
			params = this.prepareParamsForQuery();
            if (!params.loadOptions) {
              params.loadOptions = {};
            }

			if(!this.domain.shouldPerformOpenQueryOnGridLoad() && this.domain.gridStateInfo.loadOptions && Object.keys(this.domain.gridStateInfo.loadOptions).length > 0) {
				params.loadOptions = {...params.loadOptions, ...this.domain.gridStateInfo.loadOptions};
			} 
            if (this.woListGridComponent() && this.woListGridComponent().getGridInstance() && !listNullOrEmpty(this.woListGridComponent().getGridInstance().getCombinedFilter())) {
                let loadoption = {filter: this.woListGridComponent().getGridInstance().getCombinedFilter()};
                params.loadOptions = this.woListGridComponent().extractValidLoadOptionsAsPlainObject(loadoption);
            }
		}
        this.woListGridData = [];
        this.domain.isPivotGridUpdated = false;
        if (params) {
            this.setupCustomStoreForQuery(params);
        } 
    }
    prepareParamsForQuery() {
        let params: WorkOrderQueryRequestDTO = {
            ...this.domain.query
        };
        return params;
    }
    ngOnDestroy(): void {
    if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
		this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
	}
        super.onDestroy();
    }

    onConstructor(): void {
        this.firstLoad = true;
        this.userData = this.angularDataService.getUser().getUserData();
        this.woListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.WO_LIST_GRID_CONTAINER;
        this.woListGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.WO_LIST_GRID_GENERIC_NAME;
        this.woListgridCanEdit = this.gridCanEdit;
      
    }

    updateGridRow(): void {
        let dataGrid = this.woListGridComponent().getGridInstance();
        dataGrid.selectRows([this.domain.selectedListRow], false );
    }
    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
		return {
			"isListGrid": true,
			"dataSource": this.customStore,
			"gridContainer": this.woListGridContainer,
			"gridHelper": this.woListGridHelper,
			"isMultiSelect": this.domain.fromSfeWoPriorty,
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
			"onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
		} as TipGridConfigPreparationParams;
	}
    setupCustomStoreForQuery(params: QueryBuilderQueryType) {
      this.customStore = this.woListGridComponent().setupCustomStoreForQuery("workOrder", params,
          (queryParams) => this.performQuery(queryParams));
    }
    listGetGridConfig ( ): TipGridConfig<WorkOrderQueryResultMod> {
        let gridConfig = this.woListGridComponent().getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams()); //Load default config from Grid Component
        gridConfig.columns = this.woListService.getListGridColumns( this.lang(), this.domain.isBUOracleERPIntegrated );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.height = 500;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
        };
        const superOnSelectionChanged = gridConfig.onSelectionChanged;
        gridConfig.onSelectionChanged = (e) => {
             superOnSelectionChanged(e);
           
        } 
        const superOnIninitialized = gridConfig.onInitialized;
        gridConfig.onInitialized = (e) => {
            superOnIninitialized(e);
               
        };
   
        gridConfig.onInitNewRow = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onInitNewRow', e );
        };
        gridConfig.toolbar = this.woListGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }
        performQuery(params?: QueryBuilderQueryType) {
            if (params) {
                this.domain.query = lodash.cloneDeep(params);
            }
        return firstValueFrom(this.woQueryService.getWOQueryResultWithPagination(params))
          .then((data) => {
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
              let warningMessage = this.getVariMessage(data.message);
              this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
              return Promise.resolve({
                  "data": [],
                  "totalCount": 0
              });
          } else if (!params.exportingData) {
                data.workOrderQueryResult.forEach( (elem) => {
                this.convertDates(elem);
                } ); 
                this.domain.setOriginalGridData(data.workOrderQueryResult);
                this.domain.setCurrentGridResults(lodash.cloneDeep(data.workOrderQueryResult));
                this.woListGridData = this.domain.getCurrentGridResults();
                this.domain.setIsWoUpdating(false);
                this.domain.setIsWoCreating(false);
                this.domain.currentWorkOrderData = {};
          }
            return Promise.resolve({
                "data": data.workOrderQueryResult || [],
                 "totalCount": data.totalCount || (data.workOrderQueryResult ? data.workOrderQueryResult.length : 0)
            });
          })
          .catch(err => {
              console.error(err);
              return Promise.resolve({
                  "data": [],
                  "totalCount": 0
              });
          });
        }
    listGridSelect(rowData: WorkOrderQueryResultMod, navigateToPage: boolean): void {
  
        this.domain.currentWoRecordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
          console.log("onSelectionChangedHandler Inside listGridSelect ", this.domain.selectedListRow);
          this.domain.setSelectedListRow({ ...rowData });
          console.log("onSelectionChangedHandler Inside listGridSelect ", this.domain.selectedListRow);
          this.changeSelectedRow(false, navigateToPage);
      }
    changeSelectedRow(shouldUpdateDatagrid: boolean = false, navigateToPage?): void {
        let dataGrid = this.woListGridComponent().getGridInstance();
		const allSelectedListRows = this.domain.getAllSelectedListRows();
        if (dataGrid && shouldUpdateDatagrid) {
            if (allSelectedListRows && allSelectedListRows.length > 1) {
                dataGrid.selectRows(allSelectedListRows, false);
            } else {
                dataGrid.selectRows([this.domain.getSelectedListRow()], false);
            }
            this.scrollToSelectedListRow(dataGrid, this.domain.gridStateInfo.currentPageIndex);
        }
        let woRecord = this.domain.getSelectedListRow();
        if (!isNullOrUndefined(woRecord)) {
            this.domain.setSelectedListRow(woRecord);
            if(!isNullOrUndefined(navigateToPage) && navigateToPage){
                this.navigateToDetailPage();
            }
        }

    }
    navigateToDetailPage() : void {
        this.navToTab('/app/masterdata/mdworkorder/workorder');
    }
    navToTab(url: string, reload?: boolean): void {
        if (reload) {
            this.navigateWithReload(url);
        } else {
            this.navigate([url]);
        }

    }

    isMassUpdateDisabled(): boolean {
        const gridComp = this.woListGridComponent();
        if (!gridComp) {
            return true; // Disabled if grid not initialized
        }

        let dataGrid;
        try {
            dataGrid = gridComp.getGridInstance();
        } catch (e) {
            // Grid not fully initialized yet
            return true;
        }

        let selectedWorkOrderList;
        if (dataGrid) {
            selectedWorkOrderList = dataGrid.getSelectedRowsData();
        }
        return (this.domain.isReadOnlyFromSfeWoPriority || objectIsEmpty(selectedWorkOrderList) || !this.domain.active);
    }

    openMassUpdateModal(): void {
        this.sfeWoPriority = null;
        this.prioritySequence = null;
        this.clearExisting = false;
        this.getPriorityAndPrioritySeqMap();
        showModal("#woPriorityMassUpdateModal");
    }

    massUpdateClickOk(): void {
        let dataGrid = this.woListGridComponent().getGridInstance();
        let selectedWorkOrderList = dataGrid.getSelectedRowsData();
        if (this.clearExisting == false && isNullOrEmpty(this.sfeWoPriority)) {
            let warnMessage = this.lang().PLEASE_MAKE_A_SELECTION_BEFORE_CONTINUING;
            this.tipSharedService.messageDialogBoxService.show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus('#sfeWoPriorityId');
            });
            return;
        }

        let workOrderList = selectedWorkOrderList.map(item => {
            return item.workOrder;
        });
        let params: MassUpdateOrSaveSfePriorityRequsetDTO = {
            "workOrderList": workOrderList,
            "priority":      this.sfeWoPriority,
            "isDelete":      this.clearExisting == null ? false : this.clearExisting,
            "businessUnit":  this.userData.businessUnit
        };
        this.woListService.massUpdateWorkOrderSfePriority(params).subscribe(data=> {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (this.clearExisting) {
                    this.updateViewForClearExisting(workOrderList);
                } else {
                    this.updateViewForNonClearExisting(data.sfePriorityList);
                }
            }
            hideModal("#woPriorityMassUpdateModal");
        });
    }

    updateViewForClearExisting(workOrderList: string[]): void {
        this.domain.currentGridResults.forEach(item => {
            let found = workOrderList.find(item2 => item.workOrder == item2);
            if (found) {
                item.priority = null;
                item.prioritySn = null;
            }
        });

        this.woListGridData.forEach(item => {
            let found = workOrderList.find(item2 => item.workOrder == item2);
            if (found) {
                item.priority = null;
                item.prioritySn = null;
            }
        });
        this.woListGridComponent().getGridInstance().refresh();
    }

    updateViewForNonClearExisting(sfePriorityList: SfePriority[]): void {
        this.domain.currentGridResults.forEach(item => {
            let found = sfePriorityList.find(item2 => item.workOrder == item2.workOrder);
            if (found) {
                item.priority = found.priority;
                item.prioritySn = found.prioritySn;
            }
        });

        this.woListGridData.forEach(item => {
            let found = sfePriorityList.find(item2 => item.workOrder == item2.workOrder);
            if (found) {
                item.priority = found.priority;
                item.prioritySn = found.prioritySn;
            }
        });

        this.woListGridComponent().getGridInstance().refresh();
    }

    clearExistingValues(): void {
        if (this.clearExisting) {
            this.sfeWoPriority = null;
            this.prioritySequence = null;
        }
    }

    getPriorityAndPrioritySeqMap(): void {
        this.priorityAndPrioritySeqMap = new Map();
        this.domain.sfeWoPriorities.forEach(item => {
            this.priorityAndPrioritySeqMap[item.priority] = item.prioritySequence;
        });
    }

    updatePrioritySeq(): void {
        this.prioritySequence = this.priorityAndPrioritySeqMap[this.sfeWoPriority];
    }
    buildAdditionalGridColumns() {
        let dataGrid = this.woListGridComponent().getGridInstance();
        let columns = this.woListService.getListGridColumns(this.lang(),this.domain.isBUOracleERPIntegrated);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.lang(), dataGrid, this.domain.getListGridCurrentPageResults(), columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

}
