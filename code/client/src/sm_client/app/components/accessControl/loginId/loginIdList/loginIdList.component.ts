import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DepartmentFindFormComponent, DepartmentFindFormEvent } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.component";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";
import { LoginIdDomain } from "../loginId.domain";
import { LoginIdCommonController } from "../loginIdCommon.controller";
import $log from 'hlog';
import { LoginIdListService } from "./loginIdList.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../../common/enums-angular";
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import { TipGridConfig, TipGridConfigPreparationParams } from "../../../tipBasicComponents/grid/grid.types";
import lodash from "lodash";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { TipPivotGridConfig } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.types";
import { TipPivotGridHelper } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid-helper";
import PivotGridDataSource from "devextreme/ui/pivot_grid/data_source";
import { TipPivotGridComponent } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.component";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { LoginIdService } from "../loginId.service";
import { triStateCheckBoxToggled } from "src/sm_client/app/utils/dxUtils/dxCheckboxUtils";
import { LoginIdDTO } from "src/sm_client/app/common/dataservice/dto/loginIdDTO.model";
import { LoginIdMassUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdMassUpdateRequestDTO.model";
import { isNullOrUndefined } from "src/sm_client/app/utils/objectUtils";
import { LoginIdQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdQueryRequestDTO.model";
import CustomStore from "devextreme/data/custom_store";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";
import { QueryBuilderQueryType } from "../../../tipBasicComponents/query-builder/query-builder.types";


@Component({
    selector: 'login-id-list',
    templateUrl: './loginIdList.html'
})
export class LoginIdListComponent extends LoginIdCommonController implements OnInit, AfterViewInit, OnDestroy  {
    loginIdListGridContainer: string;
    loginIdListGenericName: string;
    mapSource: DataSource;
    gridHelper: GridHelper;
    loginIdListGridConfig: TipGridConfig<LoginIdDTO>;
    loginIdGridData: LoginIdDTO[];
    loginIdRowData: LoginIdDTO;
    selectedLoginids: LoginIdDTO[];
    doubleClickDelay: boolean;
    massUpdateDepartmentNumber: string;
    massUpdateSupervisor: string;
    massUpdateWhenViewingScreen: boolean;
    massUpdateWhenPrintingReport: boolean;
    loginIdListGridCanEdit: boolean;

    customStore: CustomStore;
    pivotGridContainer: string;
    pivotGridGenericName: string;
    pivotGridConfig: TipPivotGridConfig = {};
    pivotGridHelper: TipPivotGridHelper;
    pivotDataSource: PivotGridDataSource;
    @ViewChild(TipPivotGridComponent) pivotGridComponent: TipPivotGridComponent;



    @ViewChild(GridComponent) dataGrid: GridComponent;

    departmentFindForm = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    @ViewChild(DepartmentFindFormComponent) set departmentFindFormInit(element: DepartmentFindFormComponent) {
    this.departmentFindForm.componentSetter(element);
    }

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
    this.loginIdFindForm.componentSetter(element);
    }

    constructor(public loginIdListService: LoginIdListService, public domain: LoginIdDomain, tipSharedService: TipSharedService, loginIdService: LoginIdService) {
        super("loginIdList", loginIdService, domain, tipSharedService);
        this.initiate();
    }
   

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, 'LOGIN_ID_RECORD_CHANGED', () => {
            this.changeSelectedRow(true);
        });
        this.subscribeToEventQueueService(this.domain, 'RELOAD_LOGIN_ID_LIST', () => {
           this.refreshList();
        });
    
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.loginIdListGridContainer, this.loginIdListGenericName, this.dataGrid.getGridInstance());
        this.loginIdListGridConfig = this.listGetGridConfig();

        this.pivotGridHelper = new TipPivotGridHelper(this.tipSharedService.angularDataService, this.pivotGridContainer, this.pivotGridGenericName, this.pivotGridComponent.getPivotInstance());
        this.setupGrid();

    
    }
    setupGrid() {
        this.domain.dataGrid = this.dataGrid;
        
        // Ensure grid has access to domain's composite key configuration
        this.dataGrid.currentGridState = this.domain.gridStateInfo;
        console.log('LOGIN ID: setupGrid - assigned currentGridState:', this.dataGrid.currentGridState);
        console.log('LOGIN ID: setupGrid - compositeKeyProperty:', this.dataGrid.currentGridState?.compositeKeyProperty);
        
        this.loadData();
    }

    setPivotGridConfig() {
        let columns = this.loginIdListService.getListGridColumns(this.vari[0]);
        let pivotGridConfig = TipPivotGridComponent.defaultPivotGridConfig();
        pivotGridConfig.stateStoring = this.pivotGridHelper.initGridStateStoring();
        this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(this.loginIdGridData, columns);

        return pivotGridConfig;
    }


  ngOnDestroy(): void {
    if (this.domain.gridStateInfo.selectedHeaderRowIndex != null) {
		this.domain.gridStateInfo.shouldUpdateSelectionOnNextLoad = true;
	}
      super.onDestroy();
  }

    initiate() {

        this.loginIdListGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ACCESS_CONTROL_LOGIN_ID_LIST_GRID_CONTAINER;
        this.loginIdListGenericName = GRID_CONTAINERS_GENERIC_NAMES.ACCESS_CONTROL_LOGIN_ID_LIST_GENERIC_NAME;
        this.loginIdListGridCanEdit = false; //This grid cannot be edited now since there is no save code.
        this.pivotGridContainer = GRID_CONTAINERS_GENERIC_NAMES.ACCESS_CONTROL_LOGIN_ID_LIST_PIVOT_CONTAINER;
        this.pivotGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.ACCESS_CONTROL_LOGIN_ID_LIST_PIVOT_GENERIC_NAME;
        this.domain.isPivotGridUpdated = false;

        this.setMenuItemAccess("ACfrmLoginIdSetup318");


        this.mapSource = new DataSource({
            "store":    this.domain.loginIdGridData.slice(),
            "paginate": false
        });
    }

    loadData() {
        let params: LoginIdQueryRequestDTO = {};
        
            params = this.prepareParamsForQuery();
            if (!params.loadOptions) {
                params.loadOptions = {};
            }

            if (!this.domain.shouldPerformOpenQueryOnGridLoad() && this.domain.gridStateInfo.loadOptions && Object.keys(this.domain.gridStateInfo.loadOptions).length > 0) {
                params.loadOptions = { ...params.loadOptions, ...this.domain.gridStateInfo.loadOptions };
            }
            if (this.dataGrid && this.dataGrid.getGridInstance() && !listNullOrEmpty(this.dataGrid.getGridInstance().getCombinedFilter())) {
                let loadoption = { filter: this.dataGrid.getGridInstance().getCombinedFilter() };
                params.loadOptions = this.dataGrid.extractValidLoadOptionsAsPlainObject(loadoption);
            }
        
        this.loginIdGridData = [];
        if (params) {
            // Use composite key CustomStore setup for proper first row selection
            this.customStore = this.setupCustomStoreWithCompositeKey(params);
            
            // Refresh grid configuration after CustomStore creation
            this.loginIdListGridConfig = this.listGetGridConfig();
            console.log('LOGIN ID: loadData - updated grid config with composite keyExpr:', this.loginIdListGridConfig.keyExpr);
            
            // Ensure grid component has the updated state
            if (this.dataGrid) {
                this.dataGrid.currentGridState = this.domain.gridStateInfo;
                console.log('LOGIN ID: loadData - ensured grid has composite key state');
                console.log('LOGIN ID: loadData - grid currentGridState.compositeKeyProperty:', this.dataGrid.currentGridState?.compositeKeyProperty);
            }
        }
        setTimeout(() => {
            this.setPivotGridConfig();
        }, 100);
    }
    prepareParamsForQuery() {
        let params: LoginIdQueryRequestDTO = {
            ...this.domain.savedQuery
        };
        return params;
    }
  setupCustomStoreForQuery(params: QueryBuilderQueryType) {
      // DEPRECATED: Framework method only supports single keys - kept for reference
      this.customStore = this.dataGrid.setupCustomStoreForQuery("loginid", params,
          (queryParams) => this.performQuery(queryParams));
  }
  
  /**
   * Creates a CustomStore with composite key configuration supporting loginid + businessUnit
   * Required for proper first row selection and navigation with composite keys
   * Framework's setupCustomStoreForQuery only supports single keys
   * @param params Query parameters for the data load
   * @returns CustomStore configured with composite key
   */
  setupCustomStoreWithCompositeKey(params: QueryBuilderQueryType): CustomStore {
      // Clear session storage like the framework's setupCustomStoreForQuery method
      const gridComponent = this.dataGrid;
      if (gridComponent?.gridHelper && (!gridComponent.currentGridState || 
          (gridComponent.currentGridState.listQueryInitiated && !gridComponent.currentGridState.shouldUpdateSelectionOnNextLoad))) {
          sessionStorage.removeItem(gridComponent.gridHelper.genericConfigName);
      }
      
      // Use composite key for Login ID (loginid + businessUnit)
      const compositeKey = ["loginid", "businessUnit"];
      
      console.log('LOGIN ID: Setting up CustomStore with composite key configuration:', compositeKey);
      
      let useParamsFilter = true;
      const customStore = new CustomStore({
          "key": compositeKey,  // Composite key array for DevExtreme
          "load": (loadOptions) => {
              // Use framework's standard validation and processing
              if (this.dataGrid.isValidLoadOptions(loadOptions)) {
                  const plainObject = this.dataGrid.extractValidLoadOptionsAsPlainObject(loadOptions);
                  
                  // Handle filter with useParamsFilter flag (framework pattern)
                  if (useParamsFilter) {
                      plainObject.filter = params.loadOptions?.filter;
                      useParamsFilter = false;
                  }
                  
                  if (plainObject) {
                      params.loadOptions = plainObject;
                  }
                  
                  // Set standard export and pagination flags (following framework pattern)
                  params.exportingData = !!this.dataGrid.isExporting;
                  params.requireTotalCount = true;
                  
                  console.log('LOGIN ID: CustomStore load with composite key - params:', params);
                  return this.performQuery(params).then((response => {
                      // CRITICAL: Call framework's post-query processing to populate pageData
                      const shouldUpdateGridState = !params.exportingData && !!params.loadOptions?.take && true;
                      this.dataGrid.doCommonTasksAfterQuery(response, shouldUpdateGridState);
                      return response;
                  }));
              } else {
                  console.warn('LOGIN ID: Invalid load options for composite key CustomStore');
                  return Promise.resolve({ data: [], totalCount: 0 });
              }
          }
      });
      
      console.log('LOGIN ID: CustomStore created with composite key support');
      return customStore;
  }
      listGridSelect(rowData: LoginIdDTO, navigateToPage: boolean): void {
  
        this.domain.currentRecordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
          console.log("onSelectionChangedHandler Inside listGridSelect ", this.domain.currentSelectedLoginIdRecord);
          this.domain.setCurrentSelectedRecord({ ...rowData });
          console.log("onSelectionChangedHandler Inside listGridSelect ", this.domain.currentSelectedLoginIdRecord);
          this.loadLoginIdDetails();
          this.changeSelectedRow(false, navigateToPage);
      }
    prepareGetGridConfigParams(): TipGridConfigPreparationParams {
		return {
			"isListGrid": true,
			"dataSource": this.customStore,
			"gridContainer": this.loginIdListGridContainer,
			"gridHelper": this.gridHelper,
			"isMultiSelect": true,
            "performTaskAfterQueryFunc": () => this.buildAdditionalGridColumns(),
			"onHeaderSelectionChangedFunc": (data, navigateToRecord) => this.listGridSelect(data, navigateToRecord),
		} as TipGridConfigPreparationParams;
	}
    listGetGridConfig() : TipGridConfig<LoginIdDTO> {
    let gridConfig = this.dataGrid.getDefaultGridConfigWithPagination(this.prepareGetGridConfigParams());
        gridConfig.columns = this.loginIdListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        
        // ADD: Composite key configuration for loginid + businessUnit
        gridConfig.keyExpr = ["loginid", "businessUnit"];
        console.log('LOGIN ID: Grid configuration set with composite keyExpr:', gridConfig.keyExpr);

        const superOnIninitialized = gridConfig.onInitialized;
        gridConfig.onInitialized = (e) => {
            superOnIninitialized(e);
               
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
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.toolbar.items.push(GridHelper.activatePivotGrid(this.vari[0], this.pivotGridComponent,(() => this.openPivotGrid())));
        gridConfig.toolbar.items.push(GridHelper.getRefreshConfig(this.vari[0], this.refreshList.bind(this)));

        

        return gridConfig;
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
          grouping: grid.option('grouping'),
          sorting: grid.option('sorting')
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
  }
    openPivotGrid() {
		if(!this.domain.isPivotGridUpdated) {
			this.setPivotGridConfig();
			this.updatePivotDataSource();
		}
	}
    updatePivotDataSource() {
        const params = this.prepareParamsForQuery();
        params.loadOptions.requireTotalCount = true;
		this.performQuery(params, true).then((data) => {
			this.pivotDataSource = TipPivotGridComponent.makePivotGridDataSource(data.data, this.buildAdditionalGridColumns());
		});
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
        let loginIdRecord = this.domain.getCurrentSelectedRecord();
        if (!isNullOrUndefined(loginIdRecord)) {
            this.setRecord(loginIdRecord);
            if(!isNullOrUndefined(navigateToPage) && navigateToPage){
                this.navigateToDetailPage();
            }
        }

    }
    navigateToDetailPage() : void {
        this.navToTab('app.accesscontrol.loginid.loginiddetails');
    }
    navToTab(url: string, reload?: boolean): void {
        if (reload) {
            this.uiRouter.stateService.go(url, {}, {reload:url});
        } else {
            this.uiRouter.stateService.go(url);
        }

    }
        showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }
  openMassUpdateModal(): void {
      const dataGrid = this.dataGrid.getGridInstance();
      const keys = dataGrid.getSelectedRowKeys();

      if (keys && keys.length > 1) {
          this.initializeMassUpdatePrompt();
          this.selectedLoginids = dataGrid.getSelectedRowsData();
          showModal("#loginIdMassUpdateModal");
      } else {
          this.warningMessage = this.vari[0].SELECT_MORE_THAN_ONE_RECORDS;
          this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
      }
  }
  initializeMassUpdatePrompt(): void {
      this.massUpdateSupervisor = null;
      this.massUpdateDepartmentNumber = null;
      this.massUpdateWhenViewingScreen = null;
      this.massUpdateWhenPrintingReport = null;
  }
    openDepartmentFindFormModal() {

        this.departmentFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }


    openLoginIdFindFormModal() {
        this.loginIdFindForm.loadComponent().then((element) => {
            element.showFindForm();
        })
    }

    departmentFindFormGridClickOK(departments: DepartmentFindFormEvent) {
        
        let department = departments[0];
        if (department) {
            this.massUpdateDepartmentNumber = department.deptNumber;
        }
    }


    loginIdFindFormGridClickOK(logins: LoginIdFindFormEvent) {
        let login = logins[0];
        if (login) {
            this.massUpdateSupervisor = login.loginId;
        }
    }

 
    clearMassUpdate() {
        
        this.massUpdateSupervisor = null;
        this.massUpdateDepartmentNumber = null;
        this.massUpdateWhenViewingScreen = null;
        this.massUpdateWhenPrintingReport = null;
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            dataGrid.deselectRows(this.selectedLoginids);
        }
        this.selectedLoginids = [];
    }

    massUpdateClickOk() {
          let dataGrid = this.dataGrid.getGridInstance();
      let keys = dataGrid.getSelectedRowKeys();
      if (!keys || keys.length < 1) {
          this.warningMessage = this.vari[0].SELECT_MORE_THAN_ONE_RECORDS;
          this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
          return;
      }
        let params: LoginIdMassUpdateRequestDTO = {
            "selectedLoginids": this.selectedLoginids ? this.selectedLoginids.map(logins => {
                return {
                    "loginid":      logins.loginid,
                    "businessUnit": logins.businessUnit
                };
            }) : [],
    
            "supervisor":         this.massUpdateSupervisor,
            "departmentNumber":   this.massUpdateDepartmentNumber,
            "whenViewingScreen":  this.massUpdateWhenViewingScreen ? 'T' : 'F',
            "whenPrintingReport": this.massUpdateWhenPrintingReport ? 'T' : 'F'
        };

        firstValueFrom(this.loginIdListService.massUpdateAcIdBum(params)).then(data => {
            let message = !isNullOrUndefined(data)? data.message : null;
            if (message) {
                this.tipSharedService.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let mapByLoginBU = {};
                for (let login of this.loginIdGridData) {
                    mapByLoginBU[login.loginid] = {};
                    mapByLoginBU[login.loginid][login.businessUnit] = login;
                }
                  const updatedRecords = this.selectedLoginids.map(login => {
              const updated = {...login};
              if (!lodash.isEmpty(this.massUpdateSupervisor)) {
                  updated.supervisor = this.massUpdateSupervisor;
              }
              if (!lodash.isEmpty(this.massUpdateDepartmentNumber)) {
                  updated.departmentNum = this.massUpdateDepartmentNumber;
              }
              if (!isNullOrUndefined(this.massUpdateWhenViewingScreen)) {
                  updated.showPartCost = params.whenViewingScreen;
              }
              if (!isNullOrUndefined(this.massUpdateWhenPrintingReport)) {
                  updated.printPartCost = params.whenPrintingReport;
              }
              return updated;
          });
                // for (let login of this.selectedLoginids) {
                //     if (mapByLoginBU[login.loginid] && mapByLoginBU[login.loginid][login.businessUnit]) {
                //         let updatedLogin = mapByLoginBU[login.loginid][login.businessUnit];
                //         updatedLogin.supervisor = lodash.isEmpty(this.massUpdateSupervisor) ? updatedLogin.supervisor
                //             : this.massUpdateSupervisor;

                //         updatedLogin.departmentNum = lodash.isEmpty(this.massUpdateDepartmentNumber) ? updatedLogin.departmentNum
                //             : this.massUpdateDepartmentNumber;
                        
                //             updatedLogin.showPartCost = isNullOrUndefined(this.massUpdateWhenViewingScreen) ? updatedLogin.showPartCost
                //                 : params.whenViewingScreen
                            
                //             updatedLogin.printPartCost = isNullOrUndefined(this.massUpdateWhenPrintingReport) ? updatedLogin.printPartCost
                //                 : params.whenPrintingReport
                //     }
                // }
                this.refreshGridWithStateAndUpdates(updatedRecords);
                this.clearMassUpdate();
            }
        }).catch(err => {
            this.clearMassUpdate();
        });
    }

   
    refreshList() {
        if (this.domain.savedQuery) {
            if (this.dataGrid && this.dataGrid.getGridInstance()) {
                this.dataGrid.getGridInstance().clearSelection();
                //this.domain.currentSelectedLoginIdRecord = {};
            }           
            this.loadData();
            this.domain.gridRefreshClicked = false;
        }
    }


    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
    buildAdditionalGridColumns() {
        let dataGrid = this.dataGrid.getGridInstance();
        let columns = this.loginIdListService.getListGridColumns(this.vari[0]);

        let additionalColumns = GridHelper.getAdditionalGridColumns(this.vari[0], dataGrid, this.domain.getListGridCurrentPageResults(), columns, []);
        additionalColumns = !listNullOrEmpty(additionalColumns) ? additionalColumns : columns;
        return additionalColumns;
    }
}