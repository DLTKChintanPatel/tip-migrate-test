// LINT_TAG 2C11CEC106A38B743EB1C1AFCBDD4591C467023A180902A29589D72EAB00EDE9
'use strict';
import { OnInit, OnDestroy, ViewChild, AfterViewInit, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IpSkipLotDomain } from '../ipSkipLot.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { IpSkipLotListService } from './ipSkipLotList.service';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { IpSkipLotCommonController } from '../ipSkipLotCommon.controller';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
// TODO: Fix hlog import - import $log from "hlog";
import { IpSkipLot } from 'src/sm_client/app/common/dataservice/domain/ipSkipLot.model';

@Component({
    selector: 'ip-skip-lot-list',
    templateUrl: './ipSkipLotList.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],    
})
export class IpSkipLotList extends IpSkipLotCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: IpSkipLotDomain;
    gridListContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    gridListConfig: TipGridConfig<any>;
    ipSkipLotListGridHelper: GridHelper;
    ipSkipListGridDataSource: TipGridDataSource<IpSkipLot>;
    ipSkipLotListService: IpSkipLotListService;

    @ViewChild(GridComponent) ipSkipLotGridComponent: GridComponent;
    ipSkipLotGridData: IpSkipLot[];

    constructor(ipSkipLotListService: IpSkipLotListService, ipSkipLotDomain: IpSkipLotDomain, tipSharedService: TipSharedService) {
        super("ipSkipLotFormView", ipSkipLotDomain, tipSharedService);

        this.ipSkipLotListService = ipSkipLotListService;
        this.domain = ipSkipLotDomain;

        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.IP_SKIP_LOT_LIST_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.IP_SKIP_LOT_LIST_GENERIC_NAME;

    }
    ngOnInit(): void {
        super.onInit();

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
    }
    
    ngAfterViewInit(): void { 
        this.domain.ipSkipLotGridComponent = this.ipSkipLotGridComponent;
        this.ipSkipLotListGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridListContainer, this.gridListGenericName, this.ipSkipLotGridComponent.getGridInstance());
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
        if( !this.domain.originalGridData ) {
            this.domain.originalGridData = [];
        }
        this.ipSkipLotGridData = lodash.cloneDeep(this.domain.originalGridData);
        if(this.domain.firstLoad) {
            this.domain.gridVisibleItems = lodash.cloneDeep(this.domain.originalGridData);
        }
        this.gridListConfig = this.getListGridConfigs();
    }

    updateGridRow() {
        let ipSkipLotGridComponent = this.domain.ipSkipLotGridComponent.getGridInstance();
        ipSkipLotGridComponent.selectRows(this.domain.currentSelectedRecord as any[], false);
    }

    getListGridConfigs() {
        let gridConfig = GridComponent.getGridDefaultConfig<any>(this.gridListContainer);
        gridConfig.columns = this.ipSkipLotListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            this.domain.firstLoad = false;
            this.ipSkipListGridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.updateGridRow.bind(this)
            });
            this.ipSkipListGridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.updateGridRow.bind(this)
            });

            e.component.endUpdate();
            this.ipSkipListGridDataSource.storeState(e.component, this.domain.setIpSkipLotTypeGridState.bind(this.domain));
        };

        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                this.domain.currentSelectedRecord = e.selectedRowsData[0];
                this.domain.currentRecordIndex = this.domain.gridVisibleItems.findIndex(item => item.ipSkipLotPk == e.selectedRowsData[0].ipSkipLotPk);
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.gridVisibleItems.findIndex(item => item.ipSkipLotPk == e.data.ipSkipLotPk);
                    this.updateGridRow();
                }
            }
        };

        gridConfig.stateStoring = this.ipSkipLotListGridHelper.initGridStateStoring(this.domain.getIpSkipLotTypeGridState());
        gridConfig.toolbar = this.ipSkipLotListGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }
}
