import { TcmHostInventoryCommonController } from '../tcmHostInventoryCommon.controller';
import { TcmHostInventoryDomain } from '../tcmHostInventory.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TcmHostInventoryListService } from './tcmHostInventoryList.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GLotTransactions } from 'src/sm_client/app/common/dataservice/domain/gLotTransactions.model';
import { QueryBuilderConfig, QueryBuilderQueryType, QueryParamsType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { QueryBuilderComponent } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.component';

@Component({
    selector: 'tcm-host-inventory-list',
    templateUrl: './tcmHostInventoryList.html',
    standalone: true,
    imports: [QueryBuilderComponent, GridComponent],
    
})
export class TcmHostInventoryList extends TcmHostInventoryCommonController implements OnInit, OnDestroy, AfterViewInit {
    gridListContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    mapSource: any;
    sortOptions: any;
    filter: any;
    firstLoad: boolean;
    @ViewChild('tcmHostInvListGrid') tcmHostInvListDataGrid: GridComponent;
    gridDataSource: TipGridDataSource<GLotTransactions>;
    gridHelper: GridHelper;
    gridListConfig: TipGridConfig<GLotTransactions>;
    queryArg: QueryBuilderConfig;

    constructor(domain: TcmHostInventoryDomain, tipSharedService: TipSharedService, private tcmHostInventoryListService: TcmHostInventoryListService, protected router: Router) {
        super('tcmHostInventoryList', domain, tipSharedService, router);

    }

    ngOnInit(): void {
        super.onInit();
        this.gridListContainer = GRID_CONTAINERS_GENERIC_NAMES.TCM_HOST_INVENTORY_LIST_GRID_CONTAINER;
        this.gridListGenericName = GRID_CONTAINERS_GENERIC_NAMES.TCM_HOST_INVENTORY_LIST_GRID_GENERIC_NAME;
        this.domain.clear();

        this.queryArg = {
            "queryType":    'TCM_HOST_INV',
            "accessName":   '',
            "useDefault":   true,
            "autoLoad":     false,
        };

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridListContainer,this.gridListGenericName,
            this.tcmHostInvListDataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getCurrentSelectedRecord.bind(this.domain),
            this.domain.getCurrentRecordIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setCurrentSelectedRecord.bind(this.domain),
            this.domain.setCurrentRecordIndex.bind(this.domain),
        );
        this.gridListConfig = this.getGridListConfigs();
    }

    queryData(queryParams: QueryParamsType): void {
        this.loadTcmHostInvList(queryParams.params);
    }

    loadTcmHostInvList(params: QueryBuilderQueryType): void {
        this.tcmHostInventoryListService.getHostInventoryList(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.tcmHostInventoryGridData = data.tcmHostInventoryList;
                this.clearGridSelection();
                this.gridDataSource.refreshMapSource();
            }
        });
    }

    clearGridSelection(): void {
        let dataGrid = this.tcmHostInvListDataGrid.getGridInstance();
        let selectedKeys = dataGrid.getSelectedRowKeys();
        dataGrid.deselectRows(selectedKeys);
        this.domain.currentSelectedRecord = {};
        this.domain.currentSelectedIndex = -1;
    }

    getGridListConfigs(): TipGridConfig<GLotTransactions> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer);
        gridConfig.columns = this.tcmHostInventoryListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        let superContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superContentReady(e);
            this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true,
                changeRecordSelection: this.changeSelectedRow.bind(this),
            })
            this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this),
            });
            e.component.endUpdate();
            this.gridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentSelectedIndex = this.domain.currentTcmHostInventoryGridData.indexOf(e.data);
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    changeSelectedRow(): void {
        let dataGrid = this.tcmHostInvListDataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedRecord], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.currentSelectedIndex, this.domain.currentSelectedRecord);
    }

}// Missing CommonModule export
