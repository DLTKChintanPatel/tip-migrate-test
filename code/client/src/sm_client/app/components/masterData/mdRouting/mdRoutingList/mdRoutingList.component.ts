// LINT_TAG 3E45256C9C4A03C3B93E2907415FA1907DC6D07C64DB22E9B13DE87AABA3E252
'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import DataSource from 'devextreme/data/data_source';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig, TipGridConfigPreparationParams } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { MdRoutingComponent } from '../mdRouting.component';
import { MdRoutingDomain } from '../mdRouting.domain';
import { MdRoutingListService } from './mdRoutingList.service';
import { MdRoutingCommonController } from '../mdRoutingCommon.controller';
import CustomStore from 'devextreme/data/custom_store';
import { firstValueFrom } from '../../../../utils/observableUtils';
import { listNullOrEmpty } from '../../../../utils/listUtils';
  import { dateToFrmtDate } from '../../../../utils/dateUtils';
import { RoutingListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/routingListRequestDTO.model';
import dxDataGrid from 'devextreme/ui/data_grid';
import { isNullOrUndefined, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { LoadResultObject } from 'devextreme/common/data';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';

@Component({
    selector: 'md-routing-list',
    templateUrl: './mdRoutingList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],})
export class MdRoutingListComponent extends MdRoutingCommonController implements OnInit, OnDestroy{
    domain: MdRoutingDomain;
    angularDataService: AngularDataService;
    mdRoutingListService: MdRoutingListService;
    gridListContainer: string;
    routingListGenericName: string;
    gridListConfig: TipGridConfig<any>;
    mdRoutingComponent: MdRoutingComponent;
    gridConfig: TipGridConfig<any>;
    gridListHelper: GridHelper;
    customStore: CustomStore;
    @ViewChild('gridListComponent', { static: false }) gridListComponent: GridComponent;

    constructor(mdRoutingListService : MdRoutingListService, angularDataService: AngularDataService, mdRoutingDomain: MdRoutingDomain, navigationService: NavigationService, tipSharedService: TipSharedService, mdRoutingComponent: MdRoutingComponent, router: Router){
        super("mdRoutingList", angularDataService, navigationService, mdRoutingDomain,  tipSharedService, router);
        this.domain = mdRoutingDomain;
        this.angularDataService = angularDataService;
        this.mdRoutingComponent = mdRoutingComponent;
        this.userData = this.angularDataService.getUser().getUserData();
        this.mdRoutingListService = mdRoutingListService;
        this.gridListContainer = 'opRoutingGridListContainer';
        this.routingListGenericName = 'opRoutingListGenericName';

        var self = this;

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CREATE', () => {
            self.mdRoutingComponent.navigateToRouteTab();
        });

        this.subscribeToEventQueueService(this.domain, "ROUTING_REFRESH", () => {
            this.setupGrid();
        });

        // REL20: when the navigation bar (next/prev) is used on the List tab, move the grid's
        // visual selection to the navigated record. selectGridPageRows highlights the row, updates
        // the header row state and triggers listGridSelect to load the record (single load, guarded
        // by isProgrammaticSelectionInProgress in the grid component).
        this.subscribeToEventQueueService(this.domain, "ROUTING_LIST_NAVIGATE", () => {
            self.selectNavigatedListRow();
        });

        this.activate();


    }
      get dataGrid(): GridComponent {
          return this.gridListComponent;
      }

      ngOnDestroy(): void {
         if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
		    this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
	    }
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit(): void{
         this.gridListHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridListContainer, this.routingListGenericName,
  this.dataGrid.getGridInstance());

          // Wait for ERP integration flag to be resolved before setting up grid
          this.mdRoutingComponent.isBUOracleERPIntegrated.then(() => {
              if (isObjectNullOrEmpty(this.lang())) {
                  this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                      this.gridConfig = this.getRoutingListGridConfig();
                  });
              } else {
                  this.gridConfig = this.getRoutingListGridConfig();
              }
              this.setupGrid();
          });
    }

    getRoutingListGridConfig(): TipGridConfig<RoutingListRequestDTO> {
          let gridConfig = this.dataGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
          //this.firstLoad = true;
          gridConfig.columns = this.mdRoutingListService.getListGridColumns(this.lang(), this.mdRoutingComponent.isBUOracleERPIntegratedValue);
          gridConfig.columnAutoWidth = true;
          gridConfig.wordWrapEnabled = true;

          const superOnContentReady = gridConfig.onContentReady;
          gridConfig.onContentReady = (e) => {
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
        //   gridConfig.onInitNewRow = ( e ) => {
        //     $log.info( 'onInitNewRow', e );
        // };

          gridConfig.toolbar = this.gridListHelper.getToolBarConfig(gridConfig.columns);
         return gridConfig;
      }

       setupGrid(): void {
          this.domain.recordEdited = false;
          this.loadGridData();
      }

      loadGridData(): void {
              let params: RoutingListRequestDTO = {};

            if (this.domain.shouldPerformOpenQueryOnGridLoad()) {
                params = { rStatus: 'A', businessUnit: this.userData.businessUnit };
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

              if (params) {
                  this.setupCustomStoreForQuery(params);
              }

          }



       prepareParamsForQuery() {
          let params = {
              ...this.domain.queryData
          };
          params.dateModifiedFrom = this.domain.queryData.dateModifiedFrom ? dateToFrmtDate(this.domain.queryData.dateModifiedFrom) :
  this.domain.queryData.dateModifiedFrom;
          params.dateModifiedTo = this.domain.queryData.dateModifiedTo ? dateToFrmtDate(this.domain.queryData.dateModifiedTo) :
  this.domain.queryData.dateModifiedTo;
          return params;
      }

      prepareGetGridConfigParams(): TipGridConfigPreparationParams {
          return {
                "isListGrid": true,
                "dataSource": this.customStore,
                "gridContainer": this.gridListContainer,
                "gridHelper": this.gridListHelper,
                "isMultiSelect": true,
                "performTaskAfterQueryFunc": () => this.performTaskAfterQuery(),
                "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
          } as TipGridConfigPreparationParams;
      }

    selectNavigatedListRow(): void {
        const selectedHeaderRow = this.domain.gridStateInfo?.selectedHeaderRow;
        if (isNullOrUndefined(selectedHeaderRow) || isNullOrUndefined(this.dataGrid)) {
            return;
        }
        // Preserve an existing multi-selection (navigating between selected rows); otherwise
        // replace the selection with the single navigated row.
        const keepPreviousSelections = this.domain.gridStateInfo.allSelectedRows?.length > 1;
        this.dataGrid.selectGridPageRows([selectedHeaderRow], keepPreviousSelections, false, true);
    }

    listGridSelect(rowData: any, navigateToRecord: boolean): void {
        if (!isNullOrUndefined(rowData)) {
            GridHelper.scrollToSelectedListRowStandard(this.dataGrid.getGridInstance(), rowData.grouteCodePk);
            this.mdRoutingComponent.setRecord(rowData, navigateToRecord);
        }
    }

       setupCustomStoreForQuery(params: any) {
          this.customStore = this.dataGrid.setupCustomStoreForQuery("grouteCodePk", params, (params) => this.performRoutingListQuery(params));
      }


      performTaskAfterQuery() {
          let dataGrid = this.dataGrid.getGridInstance();
          let columns = this.mdRoutingListService.getListGridColumns(this.lang(), this.mdRoutingComponent.isBUOracleERPIntegratedValue);
          let additionalColumns = GridHelper.getAdditionalGridColumns(this.lang(), dataGrid, this.domain.getListGridCurrentPageResults(), columns, []);
          additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
          return additionalColumns;
      }


    performRoutingListQuery(params: RoutingListRequestDTO): Promise<LoadResultObject> {
        return firstValueFrom(this.mdRoutingListService.getRoutingListWithPagination(params)).then((data) => {
            const routeList = data.routeList ?? [];
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType)) {
                this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
            }
            return Promise.resolve({
                "data": routeList,
                "totalCount": data.totalCount ?? 0
            });
        }).catch(err => {
            this.showMessageBox(err, MESSAGE_DIALOG_BOX.OK);
            return Promise.resolve({
                "data":       [],
                "totalCount": 0
            });
        });
    }

}

