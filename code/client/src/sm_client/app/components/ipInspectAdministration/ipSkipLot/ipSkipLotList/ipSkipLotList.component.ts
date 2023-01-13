// LINT_TAG 2C11CEC106A38B743EB1C1AFCBDD4591C467023A180902A29589D72EAB00EDE9
'use strict';
import $log from 'hlog';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from '../../../grid/grid.controller';
import { OnInit, OnDestroy, Inject, ViewChild, AfterViewInit, Component } from '@angular/core';
import angular from 'angular';
import BaseComponentController from '../../../baseComponent.controller';
import { IpSkipLotDomain } from '../ipSkipLot.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpSkipLotService } from '../ipSkipLot.service';
import { UIRouter, $q } from '@uirouter/core';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { IpSkipLotFormViewService } from '../ipSkipLotFormView/ipSkipLotFormView.service';
import { IpSkipLotListService } from './ipSkipLotList.service';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from '../../../tipBasicComponents/grid/gridDataSource.util';
import { IpSkipLotCommonController } from '../ipSkipLotCommon.controller';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../../common/enums-angular';
// import { IpSkipLot } from '../ipSkipLot.component';
import lodash from 'lodash';
import { IpSkipLot } from 'src/sm_client/app/common/dataservice/domain/ipSkipLot.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'ip-skip-lot-list',
    templateUrl: './ipSkipLotList.html'
})
export class IpSkipLotList extends IpSkipLotCommonController implements OnInit, OnDestroy, AfterViewInit {
    dataService: DataService;
    domain: IpSkipLotDomain;
    uiRouter: UIRouter;
    gridListContainer: string;
    gridListGenericName: string;
    gridListConfig: TipGridConfig<any>;
    ipSkipLotListGridHelper: GridHelper;
    ipSkipListGridDataSource: TipGridDataSource<IpSkipLot>;
    ipSkipLotListService: IpSkipLotListService;

    @ViewChild(GridComponent) dataGrid: GridComponent;
    ipSkipLotGridData: IpSkipLot[];


    constructor(ipSkipLotListService: IpSkipLotListService, dataService: DataService, ipSkipLotDomain: IpSkipLotDomain, uiRouter: UIRouter,
        private messageDialogBoxService: MessageDialogBoxService, tipSharedService: TipSharedService,
        private ipSkipLotService: IpSkipLotService, @Inject('$rootScope') rootScope: any) {
        super("ipSkipLotFormView", dataService, uiRouter, ipSkipLotDomain, tipSharedService);

        this.ipSkipLotListService = ipSkipLotListService;
        this.domain = ipSkipLotDomain;

        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_SKIP_LOT_LIST_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_SKIP_LOT_LIST_GENERIC_NAME;


    }
    ngOnInit(): void {
        super.onInit();
        // this.domain.createMapSource();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_DATA', () => {
            this.updateGridRow();
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_CHANGES', () => {
            this.updateGridRow();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
        // this.domain.clear();
    }
    
    ngAfterViewInit(): void { 
        this.domain.dataGrid = this.dataGrid;
        this.ipSkipLotListGridHelper = new GridHelper(this.dataService, this.gridListContainer, this.gridListGenericName, this.dataGrid.getGridInstance());
        this.ipSkipListGridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain)
        )
        this.loadData();
    }

    loadData() {
        // dummy code copied from workOrderTypeList.component.ts
        if( !this.domain.originalGridData ) {
            this.domain.originalGridData = [];
        }
        this.ipSkipLotGridData = lodash.cloneDeep(this.domain.originalGridData);
        this.gridListConfig = this.getListGridConfigs(this);
    }

    updateGridRow() {
        let dataGrid = this.domain.dataGrid.getGridInstance();
        dataGrid.selectRows(this.domain.currentSelectedRecord as any[], false);
    }

    getListGridConfigs(self: any) {
        let gridConfig = GridComponent.getGridDefaultConfig<any>(this.gridListContainer);
        gridConfig.columns = this.ipSkipLotListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true,
            "fileName": "DataFile",
            "allowExportSelectedData": true
        };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            /* start copy secion from workOrderTypeList.component.ts */
            e.component.beginUpdate();
            /* end copy section */
            superOnContentReady(e);
            let dataGrid = e.component;

            /* start copy section from workOrderTypeList.component.ts */
            this.ipSkipListGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.ipSkipListGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            
            this.domain.gridVisibleItems = lodash.cloneDeep(this.domain.originalGridData);

            e.component.endUpdate();
            this.ipSkipListGridDataSource.storeState(e.component, this.domain.setIpSkipLotTypeGridState.bind(this.domain));
            /* end copy section */
        };

        /* gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.getCurrentGridResults().indexOf(e.selectedRowsData[0]);
            }
        }; */

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    self.domain.currentSelectedRecord = e.data;
                    if(isNullOrEmpty(e.data.partGroup)) {
                        self.domain.currentRecordIndex = self.domain.gridVisibleItems.map(record => record.partNumber).indexOf(e.data.partNumber);
                    } else {
                        self.domain.currentRecordIndex = self.domain.gridVisibleItems.map(record => record.partGroup).indexOf(e.data.partGroup);
                    }
                    // self.domain.currentRecordIndex = self.domain.gridVisibleItems.indexOf(e.data);
                    this.updateGridRow();
                }
            }
        };

        gridConfig.stateStoring = this.ipSkipLotListGridHelper.initGridStateStoring(this.domain.getIpSkipLotTypeGridState());
        gridConfig.toolbar = this.ipSkipLotListGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }
}
