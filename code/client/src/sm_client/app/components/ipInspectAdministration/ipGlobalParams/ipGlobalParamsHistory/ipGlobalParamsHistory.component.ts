

import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import lodash from "lodash";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "../../../common/enums-angular";
import { getAllSortOptions, GridComponent, gridDoubleClick } from "../../../tipBasicComponents/grid/grid.component";
import { IpGlobalParamsController } from "../ipGlobalParams.controller";
import { IpGlobalParamsDomain } from "../ipGlobalParams.domain";
import { IpGlobalParamsHistoryService } from "./ipGlobalParamsHistory.service";
import $log from 'hlog';
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import { TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import DataSource from "devextreme/data/data_source";
import { IpGlobalParamsService } from "../ipGlobalParams.service";
import { IpSetup } from "src/sm_client/app/common/dataservice/domain/ipSetup.model";

@Component({
    selector: 'ip-global-params-history',
    templateUrl: './ipGlobalParamsHistory.html'
})
export class IpGlobalParamsHistory extends IpGlobalParamsController implements OnInit, AfterViewInit, OnDestroy {

   ipGlobalParamsHistoryService: IpGlobalParamsHistoryService;
   domain: IpGlobalParamsDomain;
   ipGlobalParamsHistoryGridContainer: string;
   ipGlobalParamsHistoryGenericName: string;
   ipGlobalParamsHistory: IpSetup[];
   firstLoad: boolean;
   ipGlobalParamsHistGridHelper: GridHelper;
   ipGlobalParamsHistGridConfig: TipGridConfig<IpSetup>;
   sortOptions: any[];
   filter: any;
   mapSource: DataSource;
   repaintGrid: boolean;

   @ViewChild(GridComponent) ipGlobalParamsHistDataGrid: GridComponent;



  constructor(ipGlobalParamsCriteriaService: IpGlobalParamsHistoryService, domain: IpGlobalParamsDomain, tipSharedService: TipSharedService, ipGlobalParamsService: IpGlobalParamsService) {
    super("ipGlobalParamsHistory", domain, tipSharedService, ipGlobalParamsService);

    domain = domain;
    this.ipGlobalParamsHistoryService = ipGlobalParamsCriteriaService;
 }


    ngOnInit(): void {
      super.onInit();
      this.initiate();
      this.subscribeToEventQueueService(this.domain,'RECORD_CHANGED_OR_SAVED_OR_CANCELED', () => {
        this.changeSelectedRow();
      })

    this.subscribeToEventQueueService(this.domain,'NAV_TO_ACTIVATION', () => {
        this.navigateToActivationPage();      
      })

   }

    ngAfterViewInit() {

        this.ipGlobalParamsHistGridHelper = new GridHelper(this.dataService, this.ipGlobalParamsHistoryGridContainer, this.ipGlobalParamsHistoryGenericName, this.ipGlobalParamsHistDataGrid.getGridInstance());
        this.ipGlobalParamsHistGridConfig = this.listGetGridConfig();
        this.loadListData();

    }

    ngOnDestroy(): void {
      super.onDestroy();
    }

    initiate(): void {
        this.ipGlobalParamsHistoryGridContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_SETUP_HISTORY_LIST_GRID_CONTAINER;
        this.ipGlobalParamsHistoryGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_SETUP_HISTORY_LIST_GRID_GENERIC_NAME;
    }

    createMapSource() {
        let self_ = this;
        this.domain.mapSource = new DataSource( {
            "store":    self_.ipGlobalParamsHistory.slice(),
            "paginate": false
        } );
        if (this.domain.newQueryExecuted) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false;
            this.domain.currentRecordIndex = 0;
        }
        this.domain.currentGridResults = lodash.cloneDeep(this.ipGlobalParamsHistory);
        this.sortOptions = null;
        this.filter = null;
    }


    loadListData() {
        this.firstLoad = true;
        this.tipSharedService.stateInfoService.getPreviousState()
        if (this.domain.globalParamsGridData && this.domain.globalParamsGridData.length > 0 && this.tipSharedService.stateInfoService.getPreviousState().includes("ipglobalparams")) {
            this.ipGlobalParamsHistory = this.domain.globalParamsGridData ? lodash.cloneDeep(this.domain.globalParamsGridData) : [];
            this.createMapSource();
        } else {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.ipGlobalParamsHistoryService.getIpGlobalParamsHistoryList(params).subscribe(data =>{
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    // for (let item of data.ipSetupList) {
                    //     item.aqlDflt = `${item.aqlDflt}`;  // to do
                    // }
                    this.domain.globalParamsGridData = data.ipSetupList;
                    this.ipGlobalParamsHistory = lodash.cloneDeep(this.domain.globalParamsGridData);
                    this.createMapSource();
                }
            });
        }
    }

    listGetGridConfig () {

        let self = this;

        let gridConfig = GridComponent.getGridDefaultConfig(this.ipGlobalParamsHistoryGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.ipGlobalParamsHistoryService.getIpSetupHistoryListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 8
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );

            if ( self.domain.globalParamsGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!lodash.isEqual(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length === 0 && (self.domain.selectedListRow == null) || lodash.isEqual(self.domain.selectedListRow, {})) {
                        self.domain.selectedListRow = self.domain.currentGridResults[0];
                    }
                    self.domain.currentIpGlobalParamsRecordIndex = self.domain.currentGridResults.findIndex(row => row.ipSetupPk == self.domain.selectedListRow.ipSetupPk);
                    self.domain.selectedListRow = self.domain.currentGridResults[self.domain.currentIpGlobalParamsRecordIndex]; 
                    if (self.domain.currentIpGlobalParamsRecordIndex >= 0) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.mapSource.load().then((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.currentGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.domain.dataChanged) {
                    if (gridDoubleClick(e)) {
                        this.navigateToActivationPage();
                    } else {
                        this.domain.currentIpGlobalParamsRecordIndex = self.domain.currentGridResults.findIndex(row => row.ipSetupPk == e.data.ipSetupPk);
                        this.domain.selectedListRow = e.data;
                        this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
                        this.changeSelectedRow();
                        this.setSelectedRow();
                    }
                } else {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        };

     
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
      
        gridConfig.stateStoring = this.ipGlobalParamsHistGridHelper.initGridStateStoring()
        gridConfig.toolbar = this.ipGlobalParamsHistGridHelper.getToolBarConfig(gridConfig.columns);
    
        return gridConfig;

    }


    clearGridSelection() {
        this.domain.currentIpGlobalParamsRecordIndex = -1;
        this.domain.selectedListRow = {};
        let dataGrid = this.ipGlobalParamsHistDataGrid.getGridInstance();
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentIpGlobalParamsRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentIpGlobalParamsRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentIpGlobalParamsRecordIndex = 0;
                this.domain.selectedListRow = this.domain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    changeSelectedRow () {
        let dataGrid = this.ipGlobalParamsHistDataGrid.getGridInstance();
        dataGrid.selectRows( [this.domain.selectedListRow], false );
        setTimeout(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentIpGlobalParamsRecordIndex);
        }, 100);
    }

    setSelectedRow() {
        // this.domain.selectedListRow.aqlDflt = parseFloat(this.domain.selectedListRow.aqlDflt.toString());
        this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
        this.getAqlSampleListByPlanCode();
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    navigateToActivationPage() {
        this.tipSharedService.uiRouter.stateService.go( 'app.ipglobalparams.ipglobalparamsactivation' );
    }




}


