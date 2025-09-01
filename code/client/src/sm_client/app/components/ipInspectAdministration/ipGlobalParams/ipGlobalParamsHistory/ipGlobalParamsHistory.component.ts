

import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { getAllSortOptions, GridComponent, gridDoubleClick } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { IpGlobalParamsController } from "../ipGlobalParams.controller";
import { IpGlobalParamsDomain } from "../ipGlobalParams.domain";
import { IpGlobalParamsHistoryService } from "./ipGlobalParamsHistory.service";
// TODO: Fix hlog import - import $log from "hlog";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import DataSource from "devextreme/data/data_source";
import { IpGlobalParamsService } from "../ipGlobalParams.service";
import { IpSetup } from "src/sm_client/app/common/dataservice/domain/ipSetup.model";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";

@Component({
    selector: 'ip-global-params-history',
    templateUrl: './ipGlobalParamsHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],    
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

   @ViewChild(GridComponent) ipGlobalParamsHistDataGrid: GridComponent;

  constructor(ipGlobalParamsCriteriaService: IpGlobalParamsHistoryService, domain: IpGlobalParamsDomain, tipSharedService: TipSharedService, ipGlobalParamsService: IpGlobalParamsService, private router: Router) {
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

        this.ipGlobalParamsHistGridHelper = new GridHelper(this.angularDataService, this.ipGlobalParamsHistoryGridContainer, this.ipGlobalParamsHistoryGenericName, this.ipGlobalParamsHistDataGrid.getGridInstance());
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
            this.domain.newQueryExecuted = false;
            this.domain.currentRecordIndex = 0;
        }
        this.domain.currentGridResults = lodash.cloneDeep(this.ipGlobalParamsHistory);
        let latestIpsetup = this.domain.currentGridResults.reduce(this.getMax, null);
        this.domain.latestIpSetupSn = latestIpsetup && latestIpsetup.ipsetupSn ? latestIpsetup.ipsetupSn : -1;
        this.sortOptions = null;
        this.filter = null;
    }

    getMax(prev: IpSetup, cur: IpSetup): IpSetup {
        if(!prev && !cur && !prev.ipsetupSn && !cur.ipsetupSn) {
            return null;
        } else if(!prev || !prev.ipsetupSn) {
            return cur;
        } else if(!cur || !cur.ipsetupSn) {
            return prev;
        } else {
            return prev.ipsetupSn > cur.ipsetupSn ? prev : cur;
        }
    }

    loadListData() {
        this.firstLoad = true;
        if (this.domain.globalParamsGridData && this.domain.globalParamsGridData.length > 0 && this.tipSharedService.stateInfoService.getPreviousState().includes("ipglobalparams")) {
            this.ipGlobalParamsHistory = this.domain.globalParamsGridData ? lodash.cloneDeep(this.domain.globalParamsGridData) : [];
            this.createMapSource();
        } else {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.ipGlobalParamsHistoryService.getIpGlobalParamsHistoryList(params).subscribe(data =>{
                if (data.message) {
                    let warningMessage = data.message;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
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
        gridConfig.height = 650;
        gridConfig.paging = {
            "enabled":  true,
            "pageSize": 8
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady( e );
            e.component.beginUpdate();

            if ( self.domain.globalParamsGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!lodash.isEqual(self.domain.gridSettings,{})) {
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
                        // TODO: Fix hlog usage - $log.info('My filtered datasource', items);
                        self.domain.currentGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };

        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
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
            // TODO: Fix hlog usage - $log.info( 'onInitNewRow', e );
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
        let record = this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex]
        dataGrid.selectRows( [record], false );
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentIpGlobalParamsRecordIndex, 
           record);
    }

    setSelectedRow() {
        this.domain.originalRecord = lodash.cloneDeep(this.domain.selectedListRow);
        this.getAqlSampleListByPlanCode();
    }

    navigateToActivationPage() {
        this.router.navigate([this.navigationService.getRouteForState('app.ipglobalparams.ipglobalparamsactivation')]));
    }
}

