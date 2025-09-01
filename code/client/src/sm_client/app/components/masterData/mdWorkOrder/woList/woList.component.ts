import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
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
// TODO: Fix hlog import - import $log from "hlog";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { isNullOrEmpty, isNullOrUndefined, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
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

@Component({
    selector: 'work-order-list',
    templateUrl: './woList.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        GridComponent,        FormsModule
    ],})
export class WOListComponent extends MdWorkOrderCommonController implements OnInit, AfterViewInit, OnDestroy {
   
    woListGridContainer: string;
    woListGridGenericName: string;
    woListgridCanEdit: boolean;
    woListGridHelper: GridHelper;
    woListGridConfig: TipGridConfig<WorkOrderQueryResultMod>;
    gridCanEdit: boolean;
    woListGridData: WorkOrderQueryResultMod[];
    mapSource: DataSource;
    sfeWoPriority: string;
    prioritySequence: number;
    clearExisting: boolean;
    priorityAndPrioritySeqMap: Map<string,string>;
    woRowData: WorkOrderQueryResultMod;
    firstLoad: boolean;
    customStore: CustomStore;

    @ViewChild("woListGrid") woListGridComponent: GridComponent;
   
    constructor(private woQueryService: WOQueryService, private woListService: WOListService, public domain: MdWorkOrderDomain, tipSharedService: TipSharedService, private router: Router) {
        super('workOrderList', domain, tipSharedService);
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
    }
    ngAfterViewInit(): void {

       this.woListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.woListGridContainer, this.woListGridGenericName,this.woListGridComponent.getGridInstance());
       if ( this.vari ) { 
        this.woListGridConfig = this.listGetGridConfig();
        } else {   
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                this.woListGridConfig = this.listGetGridConfig();
            })
        }
        if (!isNullOrEmpty(this.domain.query.businessUnit) || !isNullOrUndefined(this.domain.query.businessUnit)) {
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
			params = { RStatus: 'A', businessUnit: this.userData.businessUnit };
			this.domain.resetGridStateAfterRecordCreationForOpenQuery(this.woListGridComponent);
    }
    else {
			params = this.prepareParamsForQuery();
            if (!params.loadOptions) {
              params.loadOptions = {};
            }

			if(!this.domain.shouldPerformOpenQueryOnGridLoad() && this.domain.gridStateInfo.loadOptions && Object.keys(this.domain.gridStateInfo.loadOptions).length > 0) {
				params.loadOptions = {...params.loadOptions, ...this.domain.gridStateInfo.loadOptions};
			} 
            if (this.woListGridComponent && this.woListGridComponent.getGridInstance() && !listNullOrEmpty(this.woListGridComponent.getGridInstance().getCombinedFilter())) {
                let loadoption = {filter: this.woListGridComponent.getGridInstance().getCombinedFilter()};
                params.loadOptions = this.woListGridComponent.extractValidLoadOptionsAsPlainObject(loadoption);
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
        let dataGrid = this.woListGridComponent.getGridInstance();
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
      this.customStore = this.woListGridComponent.setupCustomStoreForQuery("workOrder", params,
          (queryParams) => this.performQuery(queryParams));
    }
    listGetGridConfig ( ): TipGridConfig<WorkOrderQueryResultMod> {
        let gridConfig = this.woListGridComponent.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams()); //Load default config from Grid Component
        gridConfig.columns = this.woListService.getListGridColumns( this.vari[0], this.domain.isBUOracleERPIntegrated );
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
          } else {
                const datagrid = this.woListGridComponent.getGridInstance();
                this.domain.gridStateInfo.pageData.set(datagrid.pageIndex(), data.workOrderQueryResult ? data.workOrderQueryResult : []);
                this.woListGridComponent.updateSelectedRowIndex(datagrid.pageIndex());
                data.workOrderQueryResult.forEach( (elem) => {
                this.convertDates(elem);
                } ); 
                this.domain.setOriginalGridData(data.workOrderQueryResult);
                this.domain.setCurrentGridResults(lodash.cloneDeep(data.workOrderQueryResult));
                this.woListGridData = this.domain.getCurrentGridResults();
                this.domain.setIsWoUpdating(false);
                this.domain.setIsWoCreating(false);
                this.domain.active = true;            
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
        let dataGrid = this.woListGridComponent.getGridInstance();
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
        this.navToTab('app.masterdata.mdworkorder.workorder');
    }
    navToTab(url: string, reload?: boolean): void {
        if (reload) {
            this.router.navigate([this.navigationService.getRouteForState(url)], { queryParams: {}, {reload:url} });
        } else {
            this.router.navigate([this.navigationService.getRouteForState(url)]);
        }

    }

    isMassUpdateDisabled(): boolean {
        let dataGrid = this.woListGridComponent?.getGridInstance();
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
        let dataGrid = this.woListGridComponent.getGridInstance();
        let selectedWorkOrderList = dataGrid.getSelectedRowsData();
        if (this.clearExisting == false && isNullOrEmpty(this.sfeWoPriority)) {
            let warnMessage = this.vari[0].PLEASE_MAKE_A_SELECTION_BEFORE_CONTINUING;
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
        this.woListGridComponent.getGridInstance().refresh();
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

        this.woListGridComponent.getGridInstance().refresh();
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
        let dataGrid = this.woListGridComponent.getGridInstance();
        let columns = this.woListService.getListGridColumns(this.vari[0],this.domain.isBUOracleERPIntegrated);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.getListGridCurrentPageResults(), columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }

}
