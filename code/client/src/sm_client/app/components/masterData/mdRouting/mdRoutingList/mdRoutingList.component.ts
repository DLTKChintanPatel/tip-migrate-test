// LINT_TAG 3E45256C9C4A03C3B93E2907415FA1907DC6D07C64DB22E9B13DE87AABA3E252
'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import DataSource from 'devextreme/data/data_source';
import $log from 'hlog';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import BaseComponentController from '../../../baseComponent.controller';
import { getAllSortOptions, GridComponent, gridDoubleClick } from '../../../tipBasicComponents/grid/grid.component';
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
import { RoutingListDTO } from 'src/sm_client/app/common/dataservice/dto/routingListDTO.model';
import lodash from "lodash";
import dxDataGrid from 'devextreme/ui/data_grid';
import { isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';


 

@Component({
    selector: 'md-routing-list',
    templateUrl: './mdRoutingList.html',
})
export class MdRoutingListComponent extends MdRoutingCommonController implements OnInit, OnDestroy{
    domain: MdRoutingDomain;
    angularDataService: AngularDataService;
    mdRoutingListService: MdRoutingListService;
    routingListGridData: any[];
    gridListContainer: string;
    routingListGenericName: string;
    gridListConfig: TipGridConfig<any>;
    mdRoutingComponent: MdRoutingComponent;
    doubleClicked: boolean;
    firstLoad: boolean;
    sortOptions: any;
    filter: any;
    gridConfig: TipGridConfig<any>;
    gridListHelper: GridHelper;
    customStore: CustomStore;
    isBUOracleERPIntegrated: boolean = false;
    routingdata: any = {}; 
      warningMessage: string = '';
       isActive: boolean = true;
    @ViewChild('gridListComponent', { static: false }) gridListComponent: GridComponent;

    constructor(mdRoutingListService : MdRoutingListService, angularDataService: AngularDataService, mdRoutingDomain: MdRoutingDomain, uiRouter: UIRouter, tipSharedService: TipSharedService, mdRoutingComponent: MdRoutingComponent){
        super("mdRoutingList", angularDataService, uiRouter, mdRoutingDomain,  tipSharedService);
        this.domain = mdRoutingDomain;
        this.angularDataService = angularDataService;
        this.mdRoutingComponent = mdRoutingComponent;
        this.userData = this.angularDataService.getUser().getUserData();
        this.mdRoutingListService = mdRoutingListService;
        this.vari = this.angularDataService.returnLanguage();

        this.routingListGridData = [];
        this.gridListContainer = 'opRoutingGridListContainer';
        this.routingListGenericName = 'opRoutingListGenericName';
       

        if ( !this.vari ) {
            this.initLanguage();
        }

        var self = this;

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CREATE', () => {
            self.mdRoutingComponent.navigateToRouteTab();
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CHANGED', () => {
            self.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CHANGED_AND_GRID_UPDATED', () => {
           // self.createMapSource();
            self.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED_OR_SAVED_OR_CANCELED", () => {   
            self.changeSelectedRow(true);       
        });

        this.subscribeToEventQueueService(this.domain, "ROUTING_REFRESH", () => {  
            this.setupGrid();  
             //self.updateGridRow();
            this.refreshData();
                 
        });

        this.doubleClicked = false;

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
        //this.isActive = this.domain.queryData.activeDeactive;
        this.isActive=true;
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

  getVariMessage(messageKey: string): string {
      return this.vari && this.vari[0] && this.vari[0][messageKey] ? this.vari[0][messageKey] : messageKey;
  }

  showWarningMessage(message: string): Promise<any> {
      return Promise.resolve(); 
  }

  closeWarning(): void {
      this.warningMessage = '';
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
          this.domain.dataGrid = this.dataGrid;
          this.domain.recordEdited = false;
          this.loadGridData();
          //this.updateGridRow();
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
              
              this.routingdata = {};
              this.domain.isPivotGridUpdated = false;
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
                "isMultiSelect": this.isActive,
                "performTaskAfterQueryFunc": () => this.performTaskAfterQuery(),
                "onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
          } as TipGridConfigPreparationParams;
      }

       //  Main row selection handler (similar to ItemMaster's listGridSelect)
  listGridSelect(rowData: any, navigateToRecord: boolean): void {
      this.domain.currentRecordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
      this.domain.selectedRoutingIndex = this.domain.currentRecordIndex;
      console.log("onSelectionChangedHandler Inside listGridSelect ", this.domain.selectedRouting);
      this.domain.setCurrentSelectedRecord({ ...rowData });
      this.changeSelectedRow(false, navigateToRecord);
  }

  // Change selected row handler (similar to ItemMaster's changeSelectedRow)
  changeSelectedRow(shouldUpdateDatagrid: boolean = false, navigateToPage?: boolean): void {
      let dataGrid = this.dataGrid.getGridInstance();
      const allSelectedListRows = this.domain.getAllSelectedListRows();
      if (dataGrid && shouldUpdateDatagrid) {
          if (allSelectedListRows && allSelectedListRows.length > 1) {
              dataGrid.selectRows(allSelectedListRows, false);
          } else {
              dataGrid.selectRows([this.domain.getCurrentSelectedRecord()], false);
          }
          console.log("CURRENT PAGE INDEX GOING INSIDE SCROLL METHOD : ",this.domain.gridStateInfo.currentPageIndex);
          this.scrollToSelectedListRow(dataGrid, this.domain.gridStateInfo.currentPageIndex);
      }

      let routingRecord = this.domain.selectedRouting;
      //let routingRecord = this.domain.getCurrentSelectedRecord();
      console.log("CURRENT SELECTED RECORD : ",routingRecord);
      if (!isNullOrUndefined(routingRecord)) {
          this.mdRoutingComponent.setRecord(routingRecord);
          if (!isNullOrUndefined(navigateToPage) && navigateToPage) {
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


      performRoutingListQuery(params: RoutingListRequestDTO, isPivotGridQuery: boolean = false) {
        console.log("performRoutingListQuery called with params:", params);
        console.log("loadOptions:", params.loadOptions);
          return firstValueFrom(this.mdRoutingListService.getRoutingListWithPagination(params))
                  .then((data) => {
                    console.log("RESPONSE COMING:", data);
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
                              this.routingdata = data.routeList;
                              this.warningMessage = this.getVariMessage(data.message);
                              this.showWarningMessage(this.warningMessage).then(() =>
                                  this.closeWarning()
                              );
                          } else {
                              this.domain.activeRecordsGrid = this.domain.queryData.activeDeactive;

                              const datagrid = this.dataGrid.getGridInstance();
                              this.domain.gridStateInfo.pageData.set(datagrid.pageIndex(), data.routeList ? data.routeList : []);
                              this.dataGrid.updateSelectedRowIndex(datagrid.pageIndex());
                              this.domain.originalGridData = data.routeList;
                              this.domain.currentGridResults = this.domain.originalGridData;
                              this.domain.gridDataResults = this.domain.originalGridData;
                          }
                        return Promise.resolve({
                              "data": data.routeList,
                              "totalCount": data.totalCount 
                          });
                      }
                  }).catch(err => {
					console.log(err);
					return Promise.resolve({
						"data":       [],
						"totalCount": 0
					});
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

      onHeaderSelectionChanged(selectedAll: boolean) {
          console.log("Header selection changed:", selectedAll);
          const gridInstance = this.dataGrid.getGridInstance();
          
          if (selectedAll) {
              gridInstance.selectAll();
          } else {
              gridInstance.clearSelection();
          }
      }

   
      activate() {
          this.firstLoad = true;
          if (!this.domain.routingList) {
              this.domain.routingList = [];
          }
    
    }

    createMapSource() {
        this.domain.mapSource = new DataSource({
            "store":    this.domain.routingList.slice(),
            "paginate": false
        });
        this.domain.gridDataResults = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    getListGridConfigs (self) {
       return this.getRoutingListGridConfig();
    }

    getRouteCodeDataIfNotDoubleClicked() {}

    clearGridSelection() {
        this.domain.selectedRoutingIndex = -1;
        this.domain.selectedRouting = null;
        this.domain.emptyHeader();
        let dataGrid = this.gridListComponent.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.selectedRoutingIndex = this.domain.gridDataResults.indexOf(this.domain.selectedRouting);
        if (this.domain.selectedRoutingIndex == -1) {
            if (this.domain.gridDataResults.length > 0) {
                this.domain.selectedRoutingIndex = 0;
                this.domain.selectedRouting = this.domain.gridDataResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    updateGridRow() {
        let dataGrid = this.gridListComponent.getGridInstance();
        setTimeout(( )=> {
            // dataGrid.selectRows(this.domain.selectedRouting, false).then(() => {
            dataGrid.selectRows([this.domain.selectedRouting.grouteCodePk], false).then(() => {
                this.scrollToSelectedListRow(dataGrid, this.domain.selectedRoutingIndex);
        })},250);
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


