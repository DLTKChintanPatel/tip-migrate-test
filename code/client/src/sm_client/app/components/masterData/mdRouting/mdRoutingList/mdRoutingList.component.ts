// LINT_TAG 3E45256C9C4A03C3B93E2907415FA1907DC6D07C64DB22E9B13DE87AABA3E252
'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/core';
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
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { LoadResultObject } from 'devextreme/common/data';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';

@Component({
    selector: 'md-routing-list',
    templateUrl: './mdRoutingList.html',
})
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

    constructor(mdRoutingListService : MdRoutingListService, angularDataService: AngularDataService, mdRoutingDomain: MdRoutingDomain, uiRouter: UIRouter, tipSharedService: TipSharedService, mdRoutingComponent: MdRoutingComponent){
        super("mdRoutingList", angularDataService, uiRouter, mdRoutingDomain,  tipSharedService);
        this.domain = mdRoutingDomain;
        this.angularDataService = angularDataService;
        this.mdRoutingComponent = mdRoutingComponent;
        this.userData = this.angularDataService.getUser().getUserData();
        this.mdRoutingListService = mdRoutingListService;
        this.vari = this.angularDataService.returnLanguage();
        this.gridListContainer = 'opRoutingGridListContainer';
        this.routingListGenericName = 'opRoutingListGenericName';
       

        if ( !this.vari ) {
            this.initLanguage();
        }

        var self = this;

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CREATE', () => {
            self.mdRoutingComponent.navigateToRouteTab();
        });

        this.subscribeToEventQueueService(this.domain, "ROUTING_REFRESH", () => {  
            this.setupGrid();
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
          if(this.vari){
              this.gridConfig = this.getRoutingListGridConfig();
             // this.setupGrid();
          }else{
              this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                  this.vari = this.tipSharedService.angularDataService.returnLanguage();
                  this.gridConfig = this.getRoutingListGridConfig();
                 // this.setupGrid();
              });
          }
           this.setupGrid();
    }

  isNewFilterOrSortApplied(oldFilter: any, newFilter: any, oldSort: any, newSort: any): boolean {
      return JSON.stringify(oldFilter) !== JSON.stringify(newFilter) ||
             JSON.stringify(oldSort) !== JSON.stringify(newSort);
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

 

    getRoutingListGridConfig(): TipGridConfig<RoutingListRequestDTO> {
          let gridConfig = this.dataGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
          //this.firstLoad = true;
          gridConfig.columns = this.mdRoutingListService.getListGridColumns(this.vari[0]);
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

    listGridSelect(rowData: any, navigateToRecord: boolean): void {
        if (!isNullOrUndefined(rowData)) {
            GridHelper.scrollToSelectedListRowStandard(this.dataGrid.getGridInstance(), rowData.grouteCodePk);
            this.mdRoutingComponent.setRecord(rowData);
            if (navigateToRecord) {
                this.navigateToDetailPage();
            }
        }
    }


  navigateToDetailPage(): void {
      this.mdRoutingComponent.navigateToRouteTab();
  }


       setupCustomStoreForQuery(params: any) {
          this.customStore = this.dataGrid.setupCustomStoreForQuery("grouteCodePk", params, (params) => this.performRoutingListQuery(params));
      }

      
      performTaskAfterQuery() {
          let dataGrid = this.dataGrid.getGridInstance();
          let columns = this.mdRoutingListService.getListGridColumns(this.vari[0]);
          let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.getListGridCurrentPageResults(), columns, []);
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

    getListGridColumns(lang : Map<string, string>, isBUOracleERPIntegrated) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang["ROUTE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'routeDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'routeRev',
                "caption":   lang["ROUTING_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang["ROUTING_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang["MRP_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang["ROUTING_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang["ALTERNATE"]
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang['HOST_ORG']
            },
            {
                "alignment": 'center',
                "dataField": 'routingSequenceId',
                "caption":   lang["ROUTE_SEQ_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'origRouteCode',
                "caption":   lang["ORIGINAL_ROUTE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'supersedePrev',
                "caption":   lang["SUPERSEDE_PREVIOUS_REVISIONS"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "format":    'MM/dd/yyyy hh:mm',
                "caption":   lang["DATE_REVISED"]
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'workCenter',
            //     "caption":   lang.WORK_CENTER
            // },
            // {
            //     "alignment": 'center',
            //     "dataField": 'workCenterDesc',
            //     "caption":   lang.WORK_CENTER_DESCRIPTION
            // },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang["PLAN_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang["PLAN_REVISION"]
            }
        ];
        if (!isBUOracleERPIntegrated) {
            columns.push({
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang["ROUTING_RELEASED"]
            });
        }
        return columns;
    }

}


