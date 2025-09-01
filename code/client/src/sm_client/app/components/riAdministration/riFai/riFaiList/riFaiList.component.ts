import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ExtdRiFirstArticle, RiFaiDomain } from '../riFai.domain';
import { RiFaiService } from '../riFai.service';
import { RiFaiCommonController } from '../riFaiCommon.controller';
import { RiFaiListService } from './riFaiList.service';

@Component({
	selector: 'ri-fai-list',
	templateUrl: './riFaiList.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ]
})
export class RiFaiList extends RiFaiCommonController implements OnInit, OnDestroy, AfterViewInit {
    gridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    riFaiListGridName: GRID_CONTAINERS_GENERIC_NAMES;
    riFaiListGridConfig: TipGridConfig<ExtdRiFirstArticle>;
    gridDataSource: TipGridDataSource<ExtdRiFirstArticle>;
    @ViewChild('riFaiListGrid') riFaiListDataGrid: GridComponent;
    gridHelper: GridHelper;

    constructor (private riFaiListService: RiFaiListService, domain: RiFaiDomain, tipSharedService: TipSharedService, riFaiService: RiFaiService ) {
        super( 'riFaiList', domain, tipSharedService, riFaiService);
    }

    ngOnInit(): void {
        super.onInit();

        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.FAI_LIST_GRID_CONTAINER;
        this.riFaiListGridName = GRID_CONTAINERS_GENERIC_NAMES.FAI_LIST_GRID_GENERIC_NAME;

        this.subscribeToEventQueueService(this.domain, 'FAI_RECORD_CHANGED',  () => {
            this.changeSelectedRow();
        } );
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.riFaiListGridName, this.riFaiListDataGrid.getGridInstance());
        this.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalGridData.bind(this.domain),
            this.domain.getCurrentGridResults.bind(this.domain),
            this.domain.getSelectedListRow.bind(this.domain),
            this.domain.getSelectedRowIndex.bind(this.domain),
            this.domain.setCurrentGridResults.bind(this.domain),
            this.domain.setSelectedListRow.bind(this.domain),
            this.domain.setSelectedRowIndex.bind(this.domain),
        );
        this.gridDataSource.refreshMapSource();
        this.activate();
    }

    activate(): void {
        super.activate();
        this.riFaiListGridConfig = this.getListGridConfig();
    }

    getListGridConfig(): TipGridConfig<ExtdRiFirstArticle> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer) //Load default config from Grid Component
        gridConfig.columns = this.riFaiListService.getFaiListColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell'
        };

        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
			this.gridDataSource.initializeSelectionOnContentReady(e.component, {
                forceSelection: true, // to enforce at least one record is selected in the grid
                changeRecordSelection: this.changeSelectedRow.bind(this) // the method which is called to select record programmatically
            });
			this.gridDataSource.applyFilterAndSortingChanges(e.component, {
                changeRecordSelection: this.changeSelectedRow.bind(this)
            });
            e.component.endUpdate();
            this.gridDataSource.storeState(e.component, this.domain.setGridSetting.bind(this.domain));
        };

        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if(e.key) {
                    this.domain.selectedRow = e.key;
                    this.domain.riFaiListIdx = e.component.getRowIndexByKey(e.key);
                    this.setCurrentRecordFromSelected();
                }
                if (gridDoubleClick(e)) {
                    this.router.navigate([this.navigationService.getRouteForState('app.rifai.rifaiinspect')]));
                }
            }
        };
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring(this.domain.getGridSetting());
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    changeSelectedRow(): void {
        let dataGrid = this.riFaiListDataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.selectedRow], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid,  this.domain.riFaiListIdx, this.domain.selectedRow);
        this.setCurrentRecordFromSelected();
    }
}

